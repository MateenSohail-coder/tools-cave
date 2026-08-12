export interface DedupeOptions {
  caseSensitive: boolean
  trimWhitespace: boolean
  removeEmptyLines: boolean
  sortOutput: boolean
}

export interface DedupeResult {
  output: string
  originalLines: number
  uniqueLines: number
  removedLines: number
  emptyLinesRemoved: number
}

export function dedupeLines(text: string, options: DedupeOptions): DedupeResult {
  const rawLines = text.split(/\r?\n/)

  let emptyLinesRemoved = 0
  const lines = rawLines.map((line) => {
    if (options.trimWhitespace) return line.trim()
    return line
  })

  if (options.removeEmptyLines) {
    emptyLinesRemoved = lines.filter((line) => line.trim() === "").length
  }

  const effectiveLines = options.removeEmptyLines
    ? lines.filter((line) => line.trim() !== "")
    : lines

  const seen = new Set<string>()
  const unique: string[] = []

  for (const line of effectiveLines) {
    const key = options.caseSensitive ? line : line.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      unique.push(line)
    }
  }

  const output = options.sortOutput
    ? unique.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: options.caseSensitive ? "case" : "base" })).join("\n")
    : unique.join("\n")

  return {
    output,
    originalLines: effectiveLines.length,
    uniqueLines: unique.length,
    removedLines: Math.max(0, effectiveLines.length - unique.length),
    emptyLinesRemoved,
  }
}