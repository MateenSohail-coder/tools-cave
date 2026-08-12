export type OutputFormat = "image/jpeg" | "image/png" | "image/webp"

export const FORMAT_INFO: Record<
  OutputFormat,
  { label: string; ext: string }
> = {
  "image/jpeg": { label: "JPG", ext: "jpg" },
  "image/png": { label: "PNG", ext: "png" },
  "image/webp": { label: "WebP", ext: "webp" },
}

export interface ConvertOptions {
  format: OutputFormat
  quality: number
  scale: number
}

export async function convertImage(
  image: HTMLImageElement,
  options: ConvertOptions,
): Promise<Blob> {
  const { createCanvas, canvasToBlob } = await import("@/lib/image-utils")
  const width = Math.round(image.naturalWidth * (options.scale / 100))
  const height = Math.round(image.naturalHeight * (options.scale / 100))
  const canvas = createCanvas(width, height)
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Canvas is not supported in this browser.")
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"
  ctx.fillStyle = "#ffffff"
  ctx.fillRect(0, 0, width, height)
  ctx.drawImage(image, 0, 0, width, height)
  const quality = options.format === "image/png" ? undefined : options.quality / 100
  return canvasToBlob(canvas, options.format, quality)
}