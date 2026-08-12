"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, RefreshCw, ZoomIn } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { FileDropZone } from "@/components/tools-shared/file-drop-zone";
import { validateImageFile, loadImage, formatBytes } from "@/lib/image-utils";
import {
  cropImage,
  fitViewport,
  defaultCropRect,
  resizeCropRect,
  ratioValue,
  type AspectRatio,
  type CropRect,
  type ViewportSize,
  type HandleType,
} from "./logic";
import { downloadBlob } from "@/lib/download";
import { toast } from "@/lib/toast-manager";

const OUTPUT_FORMATS = [
  { value: "image/png", label: "PNG" },
  { value: "image/jpeg", label: "JPG" },
  { value: "image/webp", label: "WebP" },
] as const;

const HANDLES: { type: HandleType; cursor: string; position: string }[] = [
  { type: "nw", cursor: "nwse-resize", position: "-top-1.5 -left-1.5" },
  {
    type: "n",
    cursor: "ns-resize",
    position: "-top-1.5 left-1/2 -translate-x-1/2",
  },
  { type: "ne", cursor: "nesw-resize", position: "-top-1.5 -right-1.5" },
  {
    type: "e",
    cursor: "ew-resize",
    position: "top-1/2 -right-1.5 -translate-y-1/2",
  },
  { type: "se", cursor: "nwse-resize", position: "-bottom-1.5 -right-1.5" },
  {
    type: "s",
    cursor: "ns-resize",
    position: "-bottom-1.5 left-1/2 -translate-x-1/2",
  },
  { type: "sw", cursor: "nesw-resize", position: "-bottom-1.5 -left-1.5" },
  {
    type: "w",
    cursor: "ew-resize",
    position: "top-1/2 -left-1.5 -translate-y-1/2",
  },
];

export default function ImageCropResizeWidget() {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [fileName, setFileName] = useState("");
  const [naturalSize, setNaturalSize] = useState({ w: 1, h: 1 });
  const [previewUrl, setPreviewUrl] = useState("");
  const [viewport, setViewport] = useState<ViewportSize | null>(null);
  const [rect, setRect] = useState<CropRect | null>(null);
  const [ratio, setRatio] = useState<AspectRatio>("free");

  const [outputW, setOutputW] = useState(800);
  const [outputH, setOutputH] = useState(600);
  const [format, setFormat] = useState<
    "image/jpeg" | "image/png" | "image/webp"
  >("image/png");
  const [quality, setQuality] = useState(90);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(
    null,
  );
  const [busy, setBusy] = useState(false);

  const activeHandle = useRef<HandleType | null>(null);
  const dragStartPos = useRef<{ x: number; y: number; rect: CropRect } | null>(
    null,
  );

  const syncOutputDimensions = useCallback(
    (r: CropRect, vp: ViewportSize, natural: { w: number; h: number }) => {
      const scaleX = natural.w / vp.width;
      const scaleY = natural.h / vp.height;
      setOutputW(Math.max(1, Math.round(r.width * scaleX)));
      setOutputH(Math.max(1, Math.round(r.height * scaleY)));
    },
    [],
  );

  const updateViewportAndRect = useCallback(() => {
    if (!imageRef.current || !containerRef.current) return;
    const vp = fitViewport(imageRef.current, containerRef.current.clientWidth);
    setViewport(vp);
    const newRect = defaultCropRect(vp, ratio);
    setRect(newRect);
    syncOutputDimensions(newRect, vp, naturalSize);
  }, [ratio, naturalSize, syncOutputDimensions]);

  useEffect(() => {
    window.addEventListener("resize", updateViewportAndRect);
    return () => window.removeEventListener("resize", updateViewportAndRect);
  }, [updateViewportAndRect]);

  async function handleFile(file: File) {
    const error = validateImageFile(file);
    if (error) {
      toast.create({
        title: "Invalid file",
        description: error.message,
        type: "error",
      });
      return;
    }
    try {
      const image = await loadImage(file);
      imageRef.current = image;
      setFileName(file.name);
      const natural = { w: image.naturalWidth, h: image.naturalHeight };
      setNaturalSize(natural);
      setPreviewUrl(URL.createObjectURL(file));

      const containerWidth = containerRef.current?.clientWidth || 600;
      const vp = fitViewport(image, containerWidth);
      setViewport(vp);

      const initialRect = defaultCropRect(vp, ratio);
      setRect(initialRect);
      syncOutputDimensions(initialRect, vp, natural);
      setResult(null);
    } catch (err) {
      toast.create({
        title: "Could not load image",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      });
    }
  }

  function changeRatio(next: AspectRatio) {
    setRatio(next);
    if (viewport) {
      const nextRect = defaultCropRect(viewport, next);
      setRect(nextRect);
      syncOutputDimensions(nextRect, viewport, naturalSize);
    }
  }

  const startDrag = (handle: HandleType, e: React.PointerEvent) => {
    if (!rect) return;
    e.preventDefault();
    e.stopPropagation();
    activeHandle.current = handle;
    dragStartPos.current = { x: e.clientX, y: e.clientY, rect: { ...rect } };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!activeHandle.current || !dragStartPos.current || !viewport || !rect)
      return;

    const dx = e.clientX - dragStartPos.current.x;
    const dy = e.clientY - dragStartPos.current.y;

    const nextRect = resizeCropRect(
      activeHandle.current,
      dragStartPos.current.rect,
      dx,
      dy,
      viewport,
      ratio,
    );

    setRect(nextRect);
    syncOutputDimensions(nextRect, viewport, naturalSize);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (activeHandle.current) {
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {}
      activeHandle.current = null;
      dragStartPos.current = null;
    }
  };

  async function handleCrop() {
    const image = imageRef.current;
    if (!image || !rect || !viewport) return;
    setBusy(true);
    try {
      const { blob } = await cropImage(
        image,
        rect,
        viewport,
        outputW,
        outputH,
        format,
        quality,
      );
      if (!blob) throw new Error("Failed to generate cropped image.");
      if (result) URL.revokeObjectURL(result.url);
      setResult({ blob, url: URL.createObjectURL(blob) });
      toast.create({
        title: "Crop Complete",
        description: `${outputW}×${outputH}px image generated.`,
        type: "success",
      });
    } catch (err) {
      toast.create({
        title: "Crop failed",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  const ext = format.split("/")[1];

  return (
    <div className="flex flex-col gap-6" ref={containerRef}>
      <FileDropZone
        onFile={handleFile}
        label="Drop image here or click to select"
      />

      {fileName && viewport && rect && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col gap-1.5">
              <Label>Aspect Ratio</Label>
              <Select
                value={ratio}
                onValueChange={(v) => changeRatio(v as AspectRatio)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">Free Custom</SelectItem>
                  <SelectItem value="1:1">Square (1:1)</SelectItem>
                  <SelectItem value="4:3">Classic (4:3)</SelectItem>
                  <SelectItem value="3:2">Photo (3:2)</SelectItem>
                  <SelectItem value="16:9">Widescreen (16:9)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="crop-w">Width (px)</Label>
              <Input
                id="crop-w"
                type="number"
                min={1}
                value={outputW}
                onChange={(e) => {
                  const val = Math.max(1, Number(e.target.value) || 1);
                  setOutputW(val);
                  const r = ratioValue(ratio);
                  if (r) setOutputH(Math.max(1, Math.round(val / r)));
                }}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="crop-h">Height (px)</Label>
              <Input
                id="crop-h"
                type="number"
                min={1}
                value={outputH}
                onChange={(e) => {
                  const val = Math.max(1, Number(e.target.value) || 1);
                  setOutputH(val);
                  const r = ratioValue(ratio);
                  if (r) setOutputW(Math.max(1, Math.round(val * r)));
                }}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label>Format</Label>
              <Select
                value={format}
                onValueChange={(v) => setFormat(v as typeof format)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {OUTPUT_FORMATS.map((f) => (
                    <SelectItem key={f.value} value={f.value}>
                      {f.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {format !== "image/png" && (
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="crop-quality">Quality ({quality}%)</Label>
                <Slider
                  id="crop-quality"
                  min={10}
                  max={100}
                  step={1}
                  value={[quality]}
                  onValueChange={(v) => setQuality(Array.isArray(v) ? v[0] : v)}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Drag bounding box or corners to adjust crop region</span>
              <span>
                Selection:{" "}
                {Math.round(rect.width * (naturalSize.w / viewport.width))}×
                {Math.round(rect.height * (naturalSize.h / viewport.height))}px
              </span>
            </div>

            {/* Interactive Surface */}
            <div className="flex justify-center rounded-xl border bg-muted/30 p-4">
              <div
                className="relative overflow-hidden select-none touch-none shadow-md rounded-lg"
                style={{ width: viewport.width, height: viewport.height }}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
              >
                {/* Source Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Crop preview"
                  className="absolute inset-0 size-full pointer-events-none object-cover"
                />

                {/* Outer Dark Mask Overlay */}
                <div
                  className="absolute inset-0 bg-black/50 pointer-events-none"
                  style={{
                    clipPath: `polygon(
                      0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%,
                      ${rect.x}px ${rect.y}px,
                      ${rect.x}px ${rect.y + rect.height}px,
                      ${rect.x + rect.width}px ${rect.y + rect.height}px,
                      ${rect.x + rect.width}px ${rect.y}px,
                      ${rect.x}px ${rect.y}px
                    )`,
                  }}
                />

                {/* Active Cropping Target Box */}
                <div
                  className="absolute cursor-move border-2 border-primary shadow-sm"
                  style={{
                    left: rect.x,
                    top: rect.y,
                    width: rect.width,
                    height: rect.height,
                  }}
                  onPointerDown={(e) => startDrag("move", e)}
                >
                  {/* Grid Lines */}
                  <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                    {Array.from({ length: 2 }).map((_, i) => (
                      <div
                        key={`v-${i}`}
                        className="absolute top-0 bottom-0 w-px bg-white/40"
                        style={{ left: `${((i + 1) / 3) * 100}%` }}
                      />
                    ))}
                    {Array.from({ length: 2 }).map((_, i) => (
                      <div
                        key={`h-${i}`}
                        className="absolute left-0 right-0 h-px bg-white/40"
                        style={{ top: `${((i + 1) / 3) * 100}%` }}
                      />
                    ))}
                  </div>

                  {/* 8-Point Resize Control Handles */}
                  {HANDLES.map((h) => (
                    <div
                      key={h.type}
                      className={`absolute size-3.5 rounded-full border-2 border-white bg-primary shadow-sm ${h.position}`}
                      style={{ cursor: h.cursor }}
                      onPointerDown={(e) => startDrag(h.type, e)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button onClick={handleCrop} disabled={busy} className="gap-2">
              {busy ? (
                <RefreshCw className="size-4 animate-spin" />
              ) : (
                <ZoomIn className="size-4" />
              )}
              {busy ? "Cropping…" : "Crop Image"}
            </Button>
            {result && (
              <Button
                variant="outline"
                onClick={() =>
                  downloadBlob(
                    `cropped-${outputW}x${outputH}.${ext}`,
                    result.blob!,
                  )
                }
                className="gap-2"
              >
                <Download className="size-4" />
                Download ({formatBytes(result.blob!.size)})
              </Button>
            )}
          </div>

          {result && (
            <div className="rounded-xl border p-4 bg-card">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Export Preview
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={result.url}
                alt="Cropped result"
                className="max-h-72 rounded-lg object-contain border bg-checker"
              />
            </div>
          )}
        </>
      )}

      {!fileName && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No Image Selected</EmptyTitle>
            <EmptyDescription>
              Upload an image to interactively crop, resize, and export formats
              directly in your browser.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  );
}
