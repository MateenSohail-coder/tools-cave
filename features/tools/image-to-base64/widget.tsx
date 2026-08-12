"use client"

import { useState } from "react"
import { Download, Trash2 } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { FileDropZone } from "@/components/tools-shared/file-drop-zone"
import { CopyButton } from "@/components/tools-shared/copy-button"
import { validateImageFile, readFileAsDataUrl, formatBytes } from "@/lib/image-utils"
import { toBase64, estimateBase64Bytes } from "./logic"
import { downloadTextFile } from "@/lib/download"
import { toast } from "@/lib/toast-manager"

export default function ImageToBase64Widget() {
  const [fileName, setFileName] = useState("")
  const [dataUrl, setDataUrl] = useState("")
  const [previewUrl, setPreviewUrl] = useState("")
  const [size, setSize] = useState(0)
  const [stripPrefix, setStripPrefix] = useState(false)
  const [busy, setBusy] = useState(false)

  async function handleFile(file: File) {
    const error = validateImageFile(file)
    if (error) {
      toast.create({ title: "Invalid file", description: error.message, type: "error" })
      return
    }
    setBusy(true)
    try {
      const data = await readFileAsDataUrl(file)
      setFileName(file.name)
      setSize(file.size)
      setPreviewUrl(URL.createObjectURL(file))
      setDataUrl(data)
    } catch {
      toast.create({ title: "Read failed", description: "The file could not be read.", type: "error" })
    } finally {
      setBusy(false)
    }
  }

  function clear() {
    setFileName("")
    setDataUrl("")
    setPreviewUrl("")
  }

  const output = dataUrl ? toBase64(dataUrl, stripPrefix) : ""

  return (
    <div className="flex flex-col gap-7">
      <FileDropZone
        onFile={handleFile}
        label="Drop an image here or click to browse"
        hint="Any image · up to 10 MB · base64 is generated locally"
      />

      {busy && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Encoding…</EmptyTitle>
            <EmptyDescription>Generating the base64 string.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      {!busy && fileName && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="truncate text-sm font-medium text-[#273951]">{fileName}</span>
              <span className="text-xs text-[#64748d]">
                Original: {formatBytes(size)} · Base64: {formatBytes(estimateBase64Bytes(output))} (
                {output.length.toLocaleString()} characters, {stripPrefix ? "no prefix" : "with data: prefix"})
              </span>
            </div>
            <div className="ml-auto flex items-center gap-4">
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="b64-strip">Strip data: prefix</Label>
                <Switch
                  id="b64-strip"
                  checked={stripPrefix}
                  onCheckedChange={setStripPrefix}
                />
              </div>
              <Button variant="ghost" size="icon" onClick={clear} aria-label="Remove image">
                <Trash2 />
              </Button>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
            <div className="overflow-hidden rounded-xl border border-[#e5edf5] bg-[#fafbfe]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt={`Base64 source ${fileName}`} className="max-h-56 w-full object-contain" />
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <Label htmlFor="b64-output">Base64 output</Label>
              <Textarea
                id="b64-output"
                readOnly
                value={output}
                className="h-full min-h-40 font-mono text-[12px] leading-relaxed"
                aria-label="Base64 output"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <CopyButton value={output} label="Copy base64" />
            <Button
              variant="outline"
              onClick={() =>
                downloadTextFile(
                  `${fileName.replace(/\.[^.]+$/, "")}.txt`,
                  output,
                  "text/plain",
                )
              }
            >
              <Download data-icon />
              Download .txt
            </Button>
          </div>
        </div>
      )}

      {!busy && !fileName && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No image selected</EmptyTitle>
            <EmptyDescription>
              Choose an image and its base64 string will appear here instantly.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}