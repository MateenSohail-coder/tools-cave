"use client"

import { useRef, useState } from "react"
import { ImagePlus } from "lucide-react"
import { toast } from "@/lib/toast-manager"

interface FileDropZoneProps {
  onFile: (file: File) => void
  accept?: string
  label?: string
  hint?: string
}

export function FileDropZone({
  onFile,
  accept = "image/*",
  label = "Drop an image here or click to browse",
  hint = "JPG, PNG, WebP, GIF · up to 10 MB · processed locally",
}: FileDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  function handleFile(file: File | undefined | null) {
    if (!file) return
    onFile(file)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          inputRef.current?.click()
        }
      }}
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        const file = e.dataTransfer.files?.[0]
        if (file) {
          if (!file.type.startsWith("image/")) {
            toast.create({
              title: "Not an image",
              description: "Please drop an image file (JPG, PNG, WebP, GIF…).",
              type: "error",
            })
            return
          }
          onFile(file)
        }
      }}
      className={`flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f7dfc] ${
        dragging
          ? "border-[#7f7dfc] bg-[#f3f1ff]"
          : "border-[#d5ddea] bg-[#fafbfe] hover:border-[#a3b3c9] hover:bg-[#f6f8fc]"
      }`}
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-[#f0f0ff] text-[#533afd]">
        <ImagePlus data-icon className="size-5" />
      </span>
      <p className="text-sm font-medium text-[#273951]">{label}</p>
      <p className="text-xs text-[#64748d]">{hint}</p>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(e) => {
          handleFile(e.target.files?.[0])
          e.target.value = ""
        }}
      />
    </div>
  )
}