export const REGEX_FLAGS = ["g", "i", "m", "s", "u"] as const
export type RegexFlag = (typeof REGEX_FLAGS)[number]

export const MAX_TEST_LENGTH = 200_000
export const MAX_MATCHES = 10_000

export interface RegexMatch {
  index: number
  text: string
  groups: (string | undefined)[]
}

export type RegexResult<T> = { ok: true; value: T } | { ok: false; error: string }

export function compileRegex(pattern: string, flags: RegexFlag[]): RegexResult<RegExp> {
  if (!pattern.trim()) {
    return { ok: false, error: "Enter a regular expression pattern first." }
  }
  try {
    return { ok: true, value: new RegExp(pattern, flags.join("")) }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Invalid regular expression.",
    }
  }
}

export function findAllMatches(
  pattern: string,
  flags: RegexFlag[],
  text: string,
): RegexResult<RegexMatch[]> {
  const compiled = compileRegex(pattern, flags)
  if (!compiled.ok) return compiled

  const global = flags.includes("g")
  const regex = global
    ? compiled.value
    : new RegExp(compiled.value.source, compiled.value.flags + "g")

  const matches: RegexMatch[] = []
  let match: RegExpExecArray | null
  while ((match = regex.exec(text)) !== null) {
    matches.push({
      index: match.index,
      text: match[0],
      groups: match.slice(1),
    })
    if (match[0] === "") regex.lastIndex += 1
    if (!global) break
    if (matches.length >= MAX_MATCHES) break
  }
  return { ok: true, value: matches }
}

export type SegmentKind = "text" | "match"

export interface Segment {
  kind: SegmentKind
  value: string
}

export function buildSegments(text: string, matches: RegexMatch[]): Segment[] {
  if (matches.length === 0) return [{ kind: "text", value: text }]

  const segments: Segment[] = []
  let cursor = 0
  for (const match of matches) {
    if (match.index > cursor) {
      segments.push({ kind: "text", value: text.slice(cursor, match.index) })
    }
    segments.push({ kind: "match", value: match.text })
    cursor = match.index + match.text.length
  }
  if (cursor < text.length) {
    segments.push({ kind: "text", value: text.slice(cursor) })
  }
  return segments
}

export function applyReplacement(
  pattern: string,
  flags: RegexFlag[],
  text: string,
  replacement: string,
): RegexResult<{ output: string; replaced: number }> {
  const compiled = compileRegex(pattern, flags)
  if (!compiled.ok) return compiled
  if (!replacement.trim()) {
    return { ok: false, error: "Enter a replacement string (use $1, $2… for groups)." }
  }

  try {
    const regex = flags.includes("g")
      ? compiled.value
      : new RegExp(compiled.value.source, compiled.value.flags + "g")
    const replaced = (text.match(regex) ?? []).length
    const output = text.replace(regex, replacement)
    return { ok: true, value: { output, replaced } }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Replacement failed.",
    }
  }
}