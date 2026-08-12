"use client"

import { useState } from "react"
import { Download, RefreshCw } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { FileDropZone } from "@/components/tools-shared/file-drop-zone"
import { validateImageFile, formatBytes } from "@/lib/image-utils"
import { compressImage, type CompressOptions } from "./logic"
import { downloadBlob } from "@/lib/download"
import { toast } from "@/lib/toast-manager"

const DEFAULT_OPTIONS: CompressOptions = {
  maxSizeMB: 1,
  maxWidthOrHeight: 1920,
  quality: 80,
  fileType: "image/jpeg",
}

export default function ImageCompressorWidget() {
  const [options, setOptions] = useState<CompressOptions>(DEFAULT_OPTIONS)
  const [source, setSource] = useState<{ file: File; url: string } | null>(null)
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null)
  const [progress, setProgress] = useState(0)
  const [busy, setBusy] = useState(false)

  function update<K extends keyof CompressOptions>(key: K, value: CompressOptions[K]) {
    setOptions((prev) => ({ ...prev, [key]: value }))
  }

  async function handleFile(file: File) {
    const error = validateImageFile(file)
    if (error) {
      toast.create({ title: "Invalid file", description: error.message, type: "error" })
      return
    }
    if (source) URL.revokeObjectURL(source.url)
    if (result) URL.revokeObjectURL(result.url)
    setSource({ file, url: URL.createObjectURL(file) })
    setResult(null)
    setProgress(0)
    await runCompress(file)
  }

  async function runCompress(file: File) {
    setBusy(true)
    setProgress(0)
    try {
      const blob = await compressImage(file, options, (percent) => setProgress(percent))
      if (result) URL.revokeObjectURL(result.url)
      setResult({ blob, url: URL.createObjectURL(blob) })
      if (blob.size >= file.size) {
        toast.create({
          title: "Already optimized",
          description: "The image is smaller than the target — this is the best we can do.",
          type: "info",
        })
      }
    } catch {
      toast.create({
        title: "Compression failed",
        description: "This image could not be compressed. Try a different file.",
        type: "error",
      })
    } finally {
      setBusy(false)
    }
  }

  function rerun() {
    if (source) void runCompress(source.file)
  }

  const saved = source && result ? source.file.size - result.blob.size : 0
  const savedPercent =
    source && result && source.file.size > 0
      ? Math.round((saved / source.file.size) * 100)
      : 0

  return (
    <div className="flex flex-col gap-7">
      <FileDropZone
        onFile={handleFile}
        label="Drop an image here or click to compress"
        hint="JPG, PNG or WebP · up to 10 MB · compression runs on your device"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <Label>Output format</Label>
          <Select
            value={options.fileType}
            onValueChange={(v) => update("fileType", v as CompressOptions["fileType"])}
          >
            <SelectTrigger aria-label="Output format">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="image/jpeg">JPG (best for photos)</SelectItem>
              <SelectItem value="image/webp">WebP (smaller, modern)</SelectItem>
              <SelectItem value="image/png">PNG (keeps transparency)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="comp-target">Target size ({options.maxSizeMB} MB or less)</Label>
          <Slider
            id="comp-target"
            min={0.1}
            max={4}
            step={0.1}
            value={[options.maxSizeMB]}
            onValueChange={(v) => update("maxSizeMB", Array.isArray(v) ? v[0] : v)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="comp-dim">Max dimension ({options.maxWidthOrHeight}px)</Label>
          <Slider
            id="comp-dim"
            min={320}
            max={4096}
            step={64}
            value={[options.maxWidthOrHeight]}
            onValueChange={(v) => update("maxWidthOrHeight", Array.isArray(v) ? v[0] : v)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="comp-quality">Quality ({options.quality})</Label>
          <Slider
            id="comp-quality"
            min={10}
            max={100}
            step={1}
            value={[options.quality]}
            onValueChange={(v) => update("quality", Array.isArray(v) ? v[0] : v)}
          />
        </div>
      </div>

      {source && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-[#273951]">Before</p>
            <div className="relative overflow-hidden rounded-xl border border-[#e5edf5] bg-[#fafbfe]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={source.url} alt={`Original ${source.file.name}`} className="max-h-72 w-full object-contain" />
            </div>
            <p className="text-xs text-[#64748d]">
              {source.file.name} · {formatBytes(source.file.size)}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-[#273951]">After</p>
            {result ? (
              <>
                <div className="relative overflow-hidden rounded-xl border border-[#e5edf5] bg-[#fafbfe]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={result.url} alt="Compressed preview" className="max-h-72 w-full object-contain" />
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                  <span className="text-[#50617a]">
                    {formatBytes(source.file.size)} →{" "}
                    <strong className="font-medium text-[#273951]">{formatBytes(result.blob.size)}</strong>
                  </span>
                  <span className="text-[#50617a]">
                    Saved{" "}
                    <strong className={savedPercent > 0 ? "font-medium text-[#533afd]" : "font-medium text-[#ff6118]"}>
                      {formatBytes(Math.abs(saved))} ({savedPercent > 0 ? savedPercent : -savedPercent}%)
                    </strong>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Button
                    onClick={() =>
                      downloadBlob(
                        source.file.name.replace(/\.[^.]+$/, `-optimized.${options.fileType.split("/")[1]}`),
                        result.blob,
                      )
                    }
                  >
                    <Download data-icon />
                    Download ({formatBytes(result.blob.size)})
                  </Button>
                  <Button variant="outline" onClick={rerun} disabled={busy}>
                    <RefreshCw data-icon />
                    Re-compress
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-4">
                {busy && <Progress value={progress} className="h-2" aria-label="Compression progress" />}
                <Empty>
                  <EmptyHeader>
                    <EmptyTitle>{busy ? "Compressing…" : "Waiting"}</EmptyTitle>
                    <EmptyDescription>
                      {busy
                        ? `${Math.round(progress)}% done — this can take a few seconds for large images.`
                        : "The compressed version will appear here."}
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </div>
            )}
          </div>
        </div>
      )}

      {!source && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No image selected</EmptyTitle>
            <EmptyDescription>
              Choose an image above and adjust the sliders — the compressed
              result appears instantly with a live size comparison.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}