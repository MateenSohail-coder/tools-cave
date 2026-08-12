"use client"

import { useRef, useState } from "react"
import { Download, FileText, Trash2, UploadCloud } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"
import { toast } from "@/lib/toast-manager"
import { downloadBlob } from "@/lib/download"
import {
  validatePdfFile,
  mergePdfs,
  splitPdfByRanges,
  parsePageRanges,
  formatPageRanges,
  countPagesInRanges,
  getPdfPageCount,
  pdfFileBaseName,
  type PageRange,
} from "./logic"

function fileSizeLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function PdfMergeSplitWidget() {
  return (
    <Tabs defaultValue="merge" className="w-full">
      <TabsList>
        <TabsTrigger value="merge">Merge PDFs</TabsTrigger>
        <TabsTrigger value="split">Split PDF</TabsTrigger>
      </TabsList>
      <TabsContent value="merge" className="pt-6">
        <MergePanel />
      </TabsContent>
      <TabsContent value="split" className="pt-6">
        <SplitPanel />
      </TabsContent>
    </Tabs>
  )
}

function MergePanel() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null)

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return
    const incoming: File[] = []
    for (const file of Array.from(list)) {
      const error = validatePdfFile(file)
      if (error) {
        toast.create({ title: "Invalid file", description: error.message, type: "error" })
        continue
      }
      incoming.push(file)
    }
    if (incoming.length > 0) {
      setFiles((prev) => [...prev, ...incoming])
      setResult(null)
    }
  }

  async function handleMerge() {
    if (files.length < 2) {
      toast.create({
        title: "Need at least two PDFs",
        description: "Select two or more PDF files to merge.",
        type: "info",
      })
      return
    }
    setBusy(true)
    try {
      const blob = await mergePdfs(files)
      setResult((prev) => {
        if (prev) URL.revokeObjectURL(prev.url)
        return { blob, url: URL.createObjectURL(blob) }
      })
    } catch (err) {
      toast.create({
        title: "Merge failed",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Add PDF files to merge"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#d5ddea] bg-[#fafbfe] px-6 py-10 text-center transition-colors hover:border-[#a3b3c9] hover:bg-[#f6f8fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f7dfc]"
      >
        <span className="flex size-11 items-center justify-center rounded-xl bg-[#f0f0ff] text-[#533afd]">
          <UploadCloud data-icon className="size-5" />
        </span>
        <p className="text-sm font-medium text-[#273951]">Add PDF files (select multiple)</p>
        <p className="text-xs text-[#64748d]">Up to 10 MB per file · merged locally in your browser</p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          className="sr-only"
          onChange={(e) => {
            addFiles(e.target.files)
            e.target.value = ""
          }}
        />
      </div>

      {files.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No PDFs selected</EmptyTitle>
            <EmptyDescription>
              Add two or more PDF files above — they will be combined into one document in the
              order shown.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#273951]">
              {files.length} file{files.length === 1 ? "" : "s"} ·{" "}
              {fileSizeLabel(files.reduce((sum, f) => sum + f.size, 0))}
            </p>
            <AlertDialog>
              <AlertDialogTrigger
                render={
                  <Button type="button" variant="ghost" size="sm" className="text-[#50617a]">
                    <Trash2 data-icon />
                    Clear all
                  </Button>
                }
              />
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Remove all files?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This clears the {files.length} selected PDF{files.length === 1 ? "" : "s"} from
                    the list. You can add them again later.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    variant="destructive"
                    onClick={() => {
                      setFiles([])
                      setResult(null)
                    }}
                  >
                    Clear all
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          <div className="flex flex-col gap-2">
            {files.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-[#e5edf5] bg-white px-3 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="text-[#533afd]">
                    <FileText data-icon className="size-4" />
                  </span>
                  <span className="truncate text-sm text-[#273951]">{file.name}</span>
                  <span className="shrink-0 text-xs text-[#64748d]">{fileSizeLabel(file.size)}</span>
                  <Badge variant="secondary">#{index + 1}</Badge>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`Remove ${file.name}`}
                  onClick={() =>
                    setFiles((prev) => {
                      const next = prev.filter((_, i) => i !== index)
                      if (next.length < 2) setResult(null)
                      return next
                    })
                  }
                >
                  <Trash2 data-icon />
                </Button>
              </div>
            ))}
          </div>

          <Separator className="bg-[#e5edf5]" />

          <div className="flex flex-wrap items-center gap-2.5">
            <Button type="button" onClick={handleMerge} disabled={busy || files.length < 2}>
              <Download data-icon />
              {busy ? "Merging…" : `Merge into one PDF`}
            </Button>
            {result && (
              <Button
                type="button"
                variant="outline"
                onClick={() => downloadBlob("merged.pdf", result.blob)}
              >
                <Download data-icon />
                Download merged.pdf ({fileSizeLabel(result.blob.size)})
              </Button>
            )}
            {busy && <Skeleton className="h-8 w-48" />}
          </div>
        </div>
      )}
    </div>
  )
}

function SplitPanel() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [pageCount, setPageCount] = useState<number | null>(null)
  const [loadingPages, setLoadingPages] = useState(false)
  const [rangeInput, setRangeInput] = useState("")
  const [ranges, setRanges] = useState<PageRange[] | null>(null)
  const [rangeError, setRangeError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null)

  async function handleFile(selected: File | undefined) {
    if (!selected) return
    const error = validatePdfFile(selected)
    if (error) {
      toast.create({ title: "Invalid file", description: error.message, type: "error" })
      return
    }
    setFile(selected)
    setResult(null)
    setRangeInput("")
    setRanges(null)
    setRangeError(null)
    setLoadingPages(true)
    try {
      const count = await getPdfPageCount(selected)
      setPageCount(count)
      if (count === 1) setRangeInput("1")
    } catch (err) {
      toast.create({
        title: "Could not read PDF",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      })
    } finally {
      setLoadingPages(false)
    }
  }

  function handleRangeChange(value: string) {
    setRangeInput(value)
    setResult(null)
    if (!value.trim()) {
      setRanges(null)
      setRangeError(null)
      return
    }
    if (pageCount === null) return
    try {
      const parsed = parsePageRanges(value, pageCount)
      setRanges(parsed)
      setRangeError(null)
    } catch (err) {
      setRanges(null)
      setRangeError(err instanceof Error ? err.message : "Invalid range")
    }
  }

  async function handleSplit() {
    if (!file || !ranges || ranges.length === 0) {
      toast.create({
        title: "Nothing to split",
        description: "Choose a PDF and enter a valid page range first.",
        type: "info",
      })
      return
    }
    setBusy(true)
    try {
      const blob = await splitPdfByRanges(file, ranges)
      setResult((prev) => {
        if (prev) URL.revokeObjectURL(prev.url)
        return { blob, url: URL.createObjectURL(blob) }
      })
    } catch (err) {
      toast.create({
        title: "Split failed",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Choose a PDF to split"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#d5ddea] bg-[#fafbfe] px-6 py-10 text-center transition-colors hover:border-[#a3b3c9] hover:bg-[#f6f8fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f7dfc]"
      >
        <span className="flex size-11 items-center justify-center rounded-xl bg-[#f0f0ff] text-[#533afd]">
          <FileText data-icon className="size-5" />
        </span>
        {file ? (
          <>
            <p className="text-sm font-medium text-[#273951]">{file.name}</p>
            <p className="text-xs text-[#64748d]">
              {fileSizeLabel(file.size)}
              {pageCount !== null && !loadingPages
                ? ` · ${pageCount} page${pageCount === 1 ? "" : "s"}`
                : " · reading pages…"}
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-medium text-[#273951]">Choose a PDF file</p>
            <p className="text-xs text-[#64748d]">Up to 10 MB · split locally in your browser</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          onChange={(e) => {
            handleFile(e.target.files?.[0])
            e.target.value = ""
          }}
        />
      </div>

      {!file ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No PDF selected</EmptyTitle>
            <EmptyDescription>
              Choose a PDF above, then pick the pages you want to keep — the tool creates a new PDF
              with just those pages.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <div className="flex min-w-0 flex-col gap-2">
              <Label htmlFor="pdf-range">Pages to keep</Label>
              <Input
                id="pdf-range"
                value={rangeInput}
                onChange={(e) => handleRangeChange(e.target.value)}
                placeholder={pageCount ? `e.g. 1-3, 5, 8-${Math.min(10, pageCount)}` : "1-3, 5, 8-10"}
                aria-invalid={rangeError ? true : undefined}
                aria-describedby="pdf-range-hint"
              />
              <p id="pdf-range-hint" className="text-xs text-[#64748d]">
                Comma-separated pages or ranges. Example: <code className="font-mono">2,4-7</code>{" "}
                keeps pages 2, 4, 5, 6 and 7.
              </p>
            </div>
            <div className="flex items-end">
              {ranges && ranges.length > 0 ? (
                <p className="text-sm text-[#50617a]">
                  {ranges.length} range{ranges.length === 1 ? "" : "s"} ·{" "}
                  <strong className="font-medium text-[#533afd]">
                    {countPagesInRanges(ranges)} page{countPagesInRanges(ranges) === 1 ? "" : "s"}
                  </strong>{" "}
                  kept
                </p>
              ) : (
                <p className="text-sm text-[#64748d]">Waiting for a valid range…</p>
              )}
            </div>
          </div>

          {rangeError && (
            <Alert variant="destructive">
              <AlertTitle>Invalid page range</AlertTitle>
              <AlertDescription>{rangeError}</AlertDescription>
            </Alert>
          )}

          <Separator className="bg-[#e5edf5]" />

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              onClick={handleSplit}
              disabled={busy || !ranges || ranges.length === 0 || loadingPages}
            >
              <Download data-icon />
              {busy ? "Splitting…" : "Create PDF with selected pages"}
            </Button>
            {result && (
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  downloadBlob(
                    `${pdfFileBaseName(file.name)}-split-${formatPageRanges(ranges ?? []).replace(/[, ]+/g, "-")}.pdf`,
                    result.blob,
                  )
                }
              >
                <Download data-icon />
                Download ({fileSizeLabel(result.blob.size)})
              </Button>
            )}
            {busy && <Skeleton className="h-8 w-40" />}
          </div>

          {result && (
            <Alert>
              <AlertTitle>Split complete</AlertTitle>
              <AlertDescription>
                Your new PDF contains {countPagesInRanges(ranges ?? [])} page
                {countPagesInRanges(ranges ?? []) === 1 ? "" : "s"} (originally {pageCount}).
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
    </div>
  )
}