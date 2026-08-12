export const MAX_PDF_SIZE = 10 * 1024 * 1024 // 10MB cap per file (MVP, per rules.md)

export interface PageRange {
  start: number
  end: number
}

export function validatePdfFile(file: File): Error | null {
  const isPdf =
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf") ||
    file.type === ""
  if (!isPdf) {
    return new Error("This is not a PDF file. Please choose a file ending in .pdf.")
  }
  if (file.size > MAX_PDF_SIZE) {
    return new Error(
      `${file.name} is ${formatFileSize(file.size)} — the limit is ${formatFileSize(MAX_PDF_SIZE)} per file.`,
    )
  }
  return null
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B"
  const units = ["B", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

async function loadPdfDocument() {
  // Heavy library — loaded only when this tool actually needs it.
  const { PDFDocument } = await import("pdf-lib")
  return PDFDocument
}

export async function getPdfPageCount(file: File): Promise<number> {
  const PDFDocument = await loadPdfDocument()
  const doc = await PDFDocument.load(await file.arrayBuffer(), {
    ignoreEncryption: true,
  })
  return doc.getPageCount()
}

export async function mergePdfs(files: File[]): Promise<Blob> {
  const PDFDocument = await loadPdfDocument()
  const merged = await PDFDocument.create()

  for (const file of files) {
    let source: Awaited<ReturnType<typeof PDFDocument.load>>
    try {
      source = await PDFDocument.load(await file.arrayBuffer(), {
        ignoreEncryption: true,
      })
    } catch {
      throw new Error(`"${file.name}" could not be opened. This PDF may be corrupted or password-protected.`)
    }
    const pages = await merged.copyPages(source, source.getPageIndices())
    for (const page of pages) merged.addPage(page)
  }

  const bytes = await merged.save({ useObjectStreams: true })
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
}

export function parsePageRanges(input: string, totalPages: number): PageRange[] {
  const raw = input.trim()
  if (!raw) throw new Error("Enter a page range first — for example 1-3,5,8-10.")

  const ranges: PageRange[] = []
  for (const part of raw.split(",")) {
    const token = part.trim()
    if (!token) continue
    const match = token.match(/^(\d+)\s*-\s*(\d+)$/) ?? token.match(/^(\d+)$/)
    if (!match) {
      throw new Error(`"${token}" is not a valid range. Use formats like 2 or 4-7, separated by commas.`)
    }
    const start = Number(match[1])
    const end = match[2] !== undefined ? Number(match[2]) : start
    if (start < 1 || end < 1 || start > totalPages || end > totalPages) {
      throw new Error(
        `Page numbers must be between 1 and ${totalPages} — this PDF only has ${totalPages} page${totalPages === 1 ? "" : "s"}.`,
      )
    }
    if (start > end) {
      throw new Error(`Range "${token}" is reversed — the start page must come before the end page.`)
    }
    ranges.push({ start, end })
  }
  return ranges
}

export function formatPageRanges(ranges: PageRange[]): string {
  return ranges.map((r) => (r.start === r.end ? `${r.start}` : `${r.start}-${r.end}`)).join(", ")
}

export function countPagesInRanges(ranges: PageRange[]): number {
  return ranges.reduce((total, r) => total + (r.end - r.start + 1), 0)
}

export async function splitPdfByRanges(file: File, ranges: PageRange[]): Promise<Blob> {
  const PDFDocument = await loadPdfDocument()

  let source: Awaited<ReturnType<typeof PDFDocument.load>>
  try {
    source = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true })
  } catch {
    throw new Error(`"${file.name}" could not be opened. This PDF may be corrupted or password-protected.`)
  }

  const out = await PDFDocument.create()
  for (const range of ranges) {
    for (let i = range.start - 1; i < range.end; i++) {
      const [page] = await out.copyPages(source, [i])
      out.addPage(page)
    }
  }

  const bytes = await out.save({ useObjectStreams: true })
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" })
}

export function pdfFileBaseName(name: string): string {
  return name.replace(/\.pdf$/i, "")
}