export type AspectRatio = "free" | "1:1" | "4:3" | "16:9" | "3:2"

export interface CropRect {
  x: number
  y: number
  width: number
  height: number
}

export interface ViewportSize {
  width: number
  height: number
}

export type HandleType = "nw" | "ne" | "sw" | "se" | "n" | "s" | "e" | "w" | "move"

export function ratioValue(ratio: AspectRatio): number | null {
  switch (ratio) {
    case "1:1":
      return 1
    case "4:3":
      return 4 / 3
    case "16:9":
      return 16 / 9
    case "3:2":
      return 3 / 2
    default:
      return null
  }
}

export function fitViewport(
  image: HTMLImageElement,
  containerWidth: number
): ViewportSize {
  const maxWidth = Math.max(280, containerWidth)
  const maxHeight = 500
  const scale = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight, 1)
  return {
    width: Math.round(image.naturalWidth * scale),
    height: Math.round(image.naturalHeight * scale),
  }
}

export function defaultCropRect(
  viewport: ViewportSize,
  ratio: AspectRatio
): CropRect {
  const r = ratioValue(ratio)
  if (!r) {
    const w = viewport.width * 0.85
    const h = viewport.height * 0.85
    return {
      x: (viewport.width - w) / 2,
      y: (viewport.height - h) / 2,
      width: w,
      height: h,
    }
  }

  let width = viewport.width * 0.85
  let height = width / r

  if (height > viewport.height * 0.85) {
    height = viewport.height * 0.85
    width = height * r
  }

  return {
    x: (viewport.width - width) / 2,
    y: (viewport.height - height) / 2,
    width,
    height,
  }
}

export function resizeCropRect(
  handle: HandleType,
  startRect: CropRect,
  dx: number,
  dy: number,
  viewport: ViewportSize,
  ratio: AspectRatio
): CropRect {
  const r = ratioValue(ratio)
  const minSize = 20

  let x1 = startRect.x
  let y1 = startRect.y
  let x2 = startRect.x + startRect.width
  let y2 = startRect.y + startRect.height

  if (handle === "move") {
    let nx = startRect.x + dx
    let ny = startRect.y + dy
    nx = Math.max(0, Math.min(nx, viewport.width - startRect.width))
    ny = Math.max(0, Math.min(ny, viewport.height - startRect.height))
    return { x: nx, y: ny, width: startRect.width, height: startRect.height }
  }

  // Handle movements per control handle
  if (handle.includes("e")) x2 = Math.min(viewport.width, Math.max(x1 + minSize, startRect.x + startRect.width + dx))
  if (handle.includes("s")) y2 = Math.min(viewport.height, Math.max(y1 + minSize, startRect.y + startRect.height + dy))
  if (handle.includes("w")) x1 = Math.max(0, Math.min(x2 - minSize, startRect.x + dx))
  if (handle.includes("n")) y1 = Math.max(0, Math.min(y2 - minSize, startRect.y + dy))

  let w = x2 - x1
  let h = y2 - y1

  if (r) {
    if (handle === "n" || handle === "s") {
      w = h * r
      x2 = Math.min(viewport.width, x1 + w)
    } else if (handle === "e" || handle === "w") {
      h = w / r
      y2 = Math.min(viewport.height, y1 + h)
    } else {
      if (w / h > r) {
        w = h * r
        if (handle.includes("w")) x1 = x2 - w
        else x2 = x1 + w
      } else {
        h = w / r
        if (handle.includes("n")) y1 = y2 - h
        else y2 = y1 + h
      }
    }
  }

  return {
    x: Math.max(0, x1),
    y: Math.max(0, y1),
    width: Math.min(viewport.width - x1, x2 - x1),
    height: Math.min(viewport.height - y1, y2 - y1),
  }
}

export interface CropOutput {
  canvas: HTMLCanvasElement
  blob: Blob | null
  width: number
  height: number
}

export async function cropImage(
  image: HTMLImageElement,
  rect: CropRect,
  viewport: ViewportSize,
  outputWidth: number,
  outputHeight: number,
  format: "image/jpeg" | "image/png" | "image/webp",
  quality: number
): Promise<CropOutput> {
  const { createCanvas, canvasToBlob } = await import("@/lib/image-utils")
  const scaleX = image.naturalWidth / viewport.width
  const scaleY = image.naturalHeight / viewport.height

  const sx = rect.x * scaleX
  const sy = rect.y * scaleY
  const sw = rect.width * scaleX
  const sh = rect.height * scaleY

  const canvas = createCanvas(outputWidth, outputHeight)
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Canvas is not supported in this browser.")

  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"

  if (format === "image/jpeg") {
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, outputWidth, outputHeight)
  }

  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, outputWidth, outputHeight)

  const qualityValue = format === "image/png" ? undefined : quality / 100
  const blob = await canvasToBlob(canvas, format, qualityValue)
  return { canvas, blob, width: outputWidth, height: outputHeight }
}