export interface RemoverOptions {
  tolerance: number
  floodFromEdges: boolean
  targetColor: { r: number; g: number; b: number } | null
  soften: boolean
}

export interface PremadeTarget {
  label: string
  recommended: string
}

export const PREMADE_TARGETS: PremadeTarget[] = [
  { label: "White", recommended: "Product photos on white studio backgrounds." },
  { label: "Solid color", recommended: "Flat-colored banners or screenshots." },
  { label: "Photo background", recommended: "Realistic scenes — use tolerance + flood fill." },
]

function colorDistance(
  r1: number,
  g1: number,
  b1: number,
  r2: number,
  g2: number,
  b2: number,
): number {
  const dr = r1 - r2
  const dg = g1 - g2
  const db = b1 - b2
  return Math.sqrt(dr * dr + dg * dg + db * db)
}

export function removeBackground(
  image: HTMLImageElement,
  options: RemoverOptions,
): { canvas: HTMLCanvasElement; removedPixels: number; totalPixels: number } {
  const canvas = document.createElement("canvas")
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight

  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) throw new Error("Canvas is not supported in this browser.")
  ctx.drawImage(image, 0, 0)

  const { width, height } = canvas
  const imageData = ctx.getImageData(0, 0, width, height)
  const data = imageData.data

  const tolerance = options.tolerance * 2.55 // 0-100 slider -> 0-255 distance
  const target =
    options.targetColor ??
    (() => {
      const idx = 0
      return { r: data[idx], g: data[idx + 1], b: data[idx + 2] }
    })()

  let removedPixels = 0
  const totalPixels = width * height

  if (options.floodFromEdges) {
    // BFS flood fill from the outer border — only connected regions get
    // removed, so similar colors inside the subject are preserved.
    const visited = new Uint8Array(totalPixels)
    const queue: number[] = []
    const push = (x: number, y: number) => {
      const i = y * width + x
      if (visited[i]) return
      visited[i] = 1
      const idx = i * 4
      if (
        colorDistance(data[idx], data[idx + 1], data[idx + 2], target.r, target.g, target.b) <=
        tolerance
      ) {
        queue.push(i)
      }
    }

    for (let x = 0; x < width; x++) {
      push(x, 0)
      push(x, height - 1)
    }
    for (let y = 0; y < height; y++) {
      push(0, y)
      push(width - 1, y)
    }

    while (queue.length > 0) {
      const i = queue.pop()!
      const y = Math.floor(i / width)
      const x = i % width
      const idx = i * 4
      data[idx + 3] = 0
      removedPixels++
      if (x > 0) push(x - 1, y)
      if (x < width - 1) push(x + 1, y)
      if (y > 0) push(x, y - 1)
      if (y < height - 1) push(x, y + 1)
    }
  } else {
    for (let i = 0; i < totalPixels; i++) {
      const idx = i * 4
      const distance = colorDistance(
        data[idx],
        data[idx + 1],
        data[idx + 2],
        target.r,
        target.g,
        target.b,
      )
      if (distance <= tolerance) {
        let alpha = 0
        if (options.soften && tolerance > 0) {
          const softZone = tolerance * 0.3
          if (distance > tolerance - softZone) {
            alpha = Math.round(((distance - (tolerance - softZone)) / softZone) * 255)
          }
        }
        data[idx + 3] = alpha
        removedPixels++
      }
    }
  }

  ctx.putImageData(imageData, 0, 0)
  return { canvas, removedPixels, totalPixels }
}