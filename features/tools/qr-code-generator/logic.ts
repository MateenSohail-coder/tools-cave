export type QrErrorCorrection = "L" | "M" | "Q" | "H"
export type QrFormat = "png" | "svg"

export interface QrOptions {
  size: number
  margin: number
  errorCorrection: QrErrorCorrection
  darkColor: string
  lightColor: string
  format: QrFormat
}

export const QR_MAX_TEXT_LENGTH = 1200

export function generateQrDataUrl(text: string, options: QrOptions): Promise<string> {
  return generateQr(text, options) as Promise<string>
}

async function generateQr(text: string, options: QrOptions): Promise<string> {
  const trimmed = text.trim()
  if (!trimmed) throw new Error("Enter some text or a URL first — a QR code cannot be empty.")
  if (trimmed.length > QR_MAX_TEXT_LENGTH) {
    throw new Error(
      `The content is ${trimmed.length} characters — the practical limit for this tool is ${QR_MAX_TEXT_LENGTH} characters for a reliable scan.`,
    )
  }

  const QRCode = (await import("qrcode")).default
  const config = {
    width: options.size,
    margin: options.margin,
    errorCorrectionLevel: options.errorCorrection,
    color: {
      dark: options.darkColor,
      light: options.lightColor,
    },
  }

  if (options.format === "svg") {
    return (await QRCode.toString(trimmed, { ...config, type: "svg" })) as string
  }
  return (await QRCode.toDataURL(trimmed, { ...config, type: "image/png" })) as string
}

export function qrContentLabel(text: string): string {
  const trimmed = text.trim()
  const looksLikeUrl = /^(https?|ftp):\/\/|^www\.|^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(trimmed)
  return looksLikeUrl ? "URL" : "Text"
}

export function svgToBlob(svg: string): Blob {
  return new Blob([svg], { type: "image/svg+xml;charset=utf-8" })
}