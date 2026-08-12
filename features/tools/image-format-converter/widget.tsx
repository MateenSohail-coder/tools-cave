"use client"

import { useRef, useState } from "react"
import { Download, RefreshCw } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { FileDropZone } from "@/components/tools-shared/file-drop-zone"
import { validateImageFile, loadImage, formatBytes } from "@/lib/image-utils"
import { convertImage, FORMAT_INFO, type ConvertOptions, type OutputFormat } from "./logic"
import { downloadBlob } from "@/lib/download"
import { toast } from "@/lib/toast-manager"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

const DEFAULT_OPTIONS: ConvertOptions = {
  format: "image/webp",
  quality: 90,
  scale: 100,
}

export default function ImageFormatConverterWidget() {
  const [options, setOptions] = useState<ConvertOptions>(DEFAULT_OPTIONS)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const [sourceName, setSourceName] = useState("")
  const [sourceSize, setSourceSize] = useState(0)
  const [previewUrl, setPreviewUrl] = useState("")
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null)
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const reduceMotion = useReducedMotion()

  async function handleFile(file: File) {
    const error = validateImageFile(file)
    if (error) {
      toast.create({ title: "Invalid file", description: error.message, type: "error" })
      return
    }
    try {
      const image = await loadImage(file)
      imageRef.current = image
      setSourceName(file.name)
      setSourceSize(file.size)
      setDimensions({ w: image.naturalWidth, h: image.naturalHeight })
      setPreviewUrl(URL.createObjectURL(file))
      setResult(null)
      await runConvert()
    } catch (err) {
      toast.create({
        title: "Could not load image",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      })
    }
  }

  async function runConvert() {
    const image = imageRef.current
    if (!image) return
    setBusy(true)
    try {
      const blob = await convertImage(image, options)
      if (result) URL.revokeObjectURL(result.url)
      setResult({ blob, url: URL.createObjectURL(blob) })
    } catch (err) {
      toast.create({
        title: "Conversion failed",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      })
    } finally {
      setBusy(false)
    }
  }

  const info = FORMAT_INFO[options.format]

  return (
    <div className="flex flex-col gap-7">
      <FileDropZone
        onFile={handleFile}
        label="Drop an image here or click to browse"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <Label>Output format</Label>
          <Select
            value={options.format}
            onValueChange={(v) => setOptions((prev) => ({ ...prev, format: v as OutputFormat }))}
          >
            <SelectTrigger aria-label="Output format">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="image/jpeg">JPG (smallest, no transparency)</SelectItem>
              <SelectItem value="image/png">PNG (lossless, transparency)</SelectItem>
              <SelectItem value="image/webp">WebP (modern, efficient)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="fmt-scale">Scale ({options.scale}%)</Label>
          <Slider
            id="fmt-scale"
            min={1}
            max={200}
            step={1}
            value={[options.scale]}
            onValueChange={(v) =>
              setOptions((prev) => ({ ...prev, scale: Array.isArray(v) ? v[0] : v }))
            }
          />
        </div>

        {options.format !== "image/png" && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="fmt-quality">Quality ({options.quality})</Label>
            <Slider
              id="fmt-quality"
              min={1}
              max={100}
              step={1}
              value={[options.quality]}
              onValueChange={(v) =>
                setOptions((prev) => ({ ...prev, quality: Array.isArray(v) ? v[0] : v }))
              }
            />
          </div>
        )}
        <div className="flex items-end">
          <Button onClick={runConvert} disabled={!sourceName || busy}>
            <RefreshCw data-icon />
            {busy ? "Converting…" : "Convert"}
          </Button>
        </div>
      </div>

      {sourceName ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-[#273951]">Source</p>
            <div className="relative overflow-hidden rounded-xl border border-[#e5edf5] bg-[#fafbfe]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt={`Original ${sourceName}`} className="max-h-72 w-full object-contain" />
            </div>
            <p className="text-xs text-[#64748d]">
              {sourceName} · {formatBytes(sourceSize)}
              {dimensions ? ` · ${dimensions.w}×${dimensions.h}px` : ""}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-[#273951]">Converted ({info.label})</p>
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key={result.url}
                  initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-3"
                >
                  <div className="relative overflow-hidden rounded-xl border border-[#e5edf5] bg-[#fafbfe]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={result.url} alt="Converted preview" className="max-h-72 w-full object-contain" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button onClick={() => downloadBlob(`converted.${info.ext}`, result.blob)}>
                      <Download data-icon />
                      Download {info.label} ({formatBytes(result.blob.size)})
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Empty>
                    <EmptyHeader>
                      <EmptyTitle>{busy ? "Converting…" : "Waiting for conversion"}</EmptyTitle>
                      <EmptyDescription>
                        The converted image will appear here.
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No image selected</EmptyTitle>
            <EmptyDescription>
              Choose an image above, pick a format and quality, then convert —
              everything stays on your device.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}