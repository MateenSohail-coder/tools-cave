export interface CompressOptions {
  maxSizeMB: number
  maxWidthOrHeight: number
  quality: number
  fileType: "image/jpeg" | "image/webp" | "image/png"
}

export async function compressImage(
  file: File,
  options: CompressOptions,
  onProgress?: (percent: number) => void,
): Promise<Blob> {
  const imageCompression = (await import("browser-image-compression")).default
  const compressed = await imageCompression(file, {
    maxSizeMB: options.maxSizeMB,
    maxWidthOrHeight: options.maxWidthOrHeight,
    initialQuality: options.quality / 100,
    fileType: options.fileType,
    useWebWorker: true,
    onProgress,
  })
  return compressed
}