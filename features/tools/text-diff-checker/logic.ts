import { diffLines } from "diff"

export interface DiffOptions {
  ignoreCase: boolean
  ignoreWhitespace: boolean
}

export interface DiffLine {
  type: "added" | "removed" | "unchanged"
  value: string
  oldLine?: number
  newLine?: number
}

export interface DiffResult {
  lines: DiffLine[]
  added: number
  removed: number
}

function prepare(text: string, options: DiffOptions): string {
  let value = text.replace(/\r\n/g, "\n")
  if (options.ignoreCase) value = value.toLowerCase()
  return value
}

export function diffTexts(left: string, right: string, options: DiffOptions): DiffResult {
  const parts = diffLines(prepare(left, options), prepare(right, options), {
    ignoreWhitespace: options.ignoreWhitespace,
  })

  const lines: DiffLine[] = []
  let oldLine = 0
  let newLine = 0
  let added = 0
  let removed = 0

  for (const part of parts) {
    const partLines = part.value.replace(/\n$/, "").split("\n")
    for (const lineValue of partLines) {
      if (part.added) {
        newLine++
        added++
        lines.push({ type: "added", value: lineValue, newLine })
      } else if (part.removed) {
        oldLine++
        removed++
        lines.push({ type: "removed", value: lineValue, oldLine })
      } else {
        oldLine++
        newLine++
        lines.push({ type: "unchanged", value: lineValue, oldLine, newLine })
      }
    }
  }

  return { lines, added, removed }
}