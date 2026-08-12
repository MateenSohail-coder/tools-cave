export interface Rgb {
  r: number
  g: number
  b: number
}

export interface Hsl {
  h: number
  s: number
  l: number
}

export type ColorSource =
  | { type: "hex"; hex: string }
  | { type: "rgb"; rgb: Rgb }
  | { type: "hsl"; hsl: Hsl }
  | { type: "named"; name: string; rgb: Rgb }

export interface ParsedColor {
  source: ColorSource
  rgb: Rgb
  hsl: Hsl
  hex: string
}

const NAMED_COLORS: Record<string, Rgb> = {
  aliceblue: { r: 240, g: 248, b: 255 },
  antiquewhite: { r: 250, g: 235, b: 215 },
  black: { r: 0, g: 0, b: 0 },
  blue: { r: 0, g: 0, b: 255 },
  coral: { r: 255, g: 127, b: 80 },
  crimson: { r: 220, g: 20, b: 60 },
  cyan: { r: 0, g: 255, b: 255 },
  darkorange: { r: 255, g: 140, b: 0 },
  gold: { r: 255, g: 215, b: 0 },
  gray: { r: 128, g: 128, b: 128 },
  green: { r: 0, g: 128, b: 0 },
  hotpink: { r: 255, g: 105, b: 180 },
  indigo: { r: 75, g: 0, b: 130 },
  lavender: { r: 230, g: 230, b: 250 },
  lime: { r: 0, g: 255, b: 0 },
  magenta: { r: 255, g: 0, b: 255 },
  maroon: { r: 128, g: 0, b: 0 },
  navy: { r: 0, g: 0, b: 128 },
  olive: { r: 128, g: 128, b: 0 },
  orange: { r: 255, g: 165, b: 0 },
  orchid: { r: 218, g: 112, b: 214 },
  pink: { r: 255, g: 192, b: 203 },
  purple: { r: 128, g: 0, b: 128 },
  red: { r: 255, g: 0, b: 0 },
  salmon: { r: 250, g: 128, b: 114 },
  silver: { r: 192, g: 192, b: 192 },
  skyblue: { r: 135, g: 206, b: 235 },
  teal: { r: 0, g: 128, b: 128 },
  tomato: { r: 255, g: 99, b: 71 },
  violet: { r: 238, g: 130, b: 238 },
  white: { r: 255, g: 255, b: 255 },
  yellow: { r: 255, g: 255, b: 0 },
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function normalizeHexPart(part: string): number {
  return parseInt(part, 16)
}

function hexToRgb(hex: string): Rgb | null {
  const match = hex.match(/^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i)
  if (!match) return null
  let value = match[1]
  if (value.length === 3) {
    value = value
      .split("")
      .map((c) => c + c)
      .join("")
  }
  return {
    r: normalizeHexPart(value.slice(0, 2)),
    g: normalizeHexPart(value.slice(2, 4)),
    b: normalizeHexPart(value.slice(4, 6)),
  }
}

function parseFn(input: string): { name: string; args: string } | null {
  const match = input.match(/^([a-z]+)\s*\(\s*([\s\S]*?)\s*\)$/i)
  if (!match) return null
  return { name: match[1].toLowerCase(), args: match[2] }
}

function parseNumberList(args: string, expected: number): number[] | null {
  const parts = args.split(/[\s,/]+/).filter(Boolean)
  if (parts.length < expected) return null
  const values: number[] = []
  for (let i = 0; i < expected; i++) {
    const raw = parts[i]
    const percentage = raw.endsWith("%")
    const num = parseFloat(raw)
    if (Number.isNaN(num)) return null
    values.push(percentage ? num : num)
  }
  return values
}

export function rgbToHex(rgb: Rgb): string {
  const toPart = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0")
  return `#${toPart(rgb.r)}${toPart(rgb.g)}${toPart(rgb.b)}`
}

export function rgbToHsl(rgb: Rgb): Hsl {
  const r = clamp(rgb.r, 0, 255) / 255
  const g = clamp(rgb.g, 0, 255) / 255
  const b = clamp(rgb.b, 0, 255) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  let h = 0
  let s = 0

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      default:
        h = (r - g) / d + 4
    }
    h /= 6
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
}

export function hslToRgb(hsl: Hsl): Rgb {
  const h = ((Math.round(hsl.h) % 360) + 360) % 360 / 360
  const s = clamp(hsl.s, 0, 100) / 100
  const l = clamp(hsl.l, 0, 100) / 100

  if (s === 0) {
    const v = Math.round(l * 255)
    return { r: v, g: v, b: v }
  }

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  const hueToRgb = (t: number) => {
    let tt = t
    if (tt < 0) tt += 1
    if (tt > 1) tt -= 1
    if (tt < 1 / 6) return p + (q - p) * 6 * tt
    if (tt < 1 / 2) return q
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6
    return p
  }

  return {
    r: Math.round(hueToRgb(h + 1 / 3) * 255),
    g: Math.round(hueToRgb(h) * 255),
    b: Math.round(hueToRgb(h - 1 / 3) * 255),
  }
}

export function parseColor(input: string): ParsedColor | null {
  const trimmed = input.trim()
  if (!trimmed) return null

  // Hex
  if (trimmed.startsWith("#")) {
    const rgb = hexToRgb(trimmed)
    if (!rgb) return null
    return { source: { type: "hex", hex: trimmed.toUpperCase() }, rgb, hsl: rgbToHsl(rgb), hex: rgbToHex(rgb) }
  }

  // Functional notation rgb() / rgba() / hsl() / hsla()
  const fn = parseFn(trimmed)
  if (fn) {
    if (fn.name.startsWith("rgb")) {
      const parts = fn.args.split(/[\s,/]+/).filter(Boolean)
      if (parts.length < 3) return null
      const nums = parts.slice(0, 3).map((p) => parseFloat(p))
      if (nums.some((n) => Number.isNaN(n))) return null
      const to255 = (value: number, isPercent: boolean) =>
        clamp(isPercent ? value * 2.55 : value, 0, 255)
      const rgb = {
        r: to255(nums[0], parts[0].endsWith("%")),
        g: to255(nums[1], parts[1].endsWith("%")),
        b: to255(nums[2], parts[2].endsWith("%")),
      }
      return { source: { type: "rgb", rgb }, rgb, hsl: rgbToHsl(rgb), hex: rgbToHex(rgb) }
    }
    if (fn.name.startsWith("hsl")) {
      const values = parseNumberList(fn.args, 3)
      if (!values) return null
      const hsl = { h: values[0], s: clamp(values[1], 0, 100), l: clamp(values[2], 0, 100) }
      const rgb = hslToRgb(hsl)
      return { source: { type: "hsl", hsl }, rgb, hsl, hex: rgbToHex(rgb) }
    }
  }

  // Named colors
  const named = NAMED_COLORS[trimmed.toLowerCase()]
  if (named) {
    return { source: { type: "named", name: trimmed.toLowerCase(), rgb: named }, rgb: named, hsl: rgbToHsl(named), hex: rgbToHex(named) }
  }

  return null
}

export type PaletteKind = "complementary" | "analogous" | "triadic" | "shades"

export const PALETTE_KINDS: Record<PaletteKind, string> = {
  complementary: "Complementary",
  analogous: "Analogous",
  triadic: "Triadic",
  shades: "Shades & tints",
}

export function generatePalette(rgb: Rgb, kind: PaletteKind, steps = 5): Rgb[] {
  const base = rgbToHsl(rgb)
  const result: Rgb[] = []

  if (kind === "complementary") {
    result.push(hslToRgb(base))
    result.push(hslToRgb({ ...base, h: base.h + 180 }))
    for (let i = 1; i <= Math.floor(steps / 2); i++) {
      result.push(hslToRgb({ ...base, h: base.h + 180 - 30 * i, s: clamp(base.s - 10 * i, 10, 100) }))
    }
    return result.slice(0, steps)
  }

  if (kind === "analogous") {
    const span = 30 * Math.floor(steps / 2)
    for (let i = -Math.floor(steps / 2); i <= Math.floor(steps / 2); i++) {
      result.push(hslToRgb({ ...base, h: base.h + (span * i) / Math.max(1, Math.floor(steps / 2)) }))
    }
    return result.slice(0, steps)
  }

  if (kind === "triadic") {
    for (let i = 0; i < steps; i++) {
      result.push(hslToRgb({ ...base, h: base.h + 120 * i }))
    }
    return result
  }

  // shades & tints
  for (let i = 0; i < steps; i++) {
    const l = clamp(12 + (i * 76) / (steps - 1), 0, 100)
    result.push(hslToRgb({ ...base, l }))
  }
  return result
}

function linearize(channel: number): number {
  const c = channel / 255
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

export function relativeLuminance(rgb: Rgb): number {
  return 0.2126 * linearize(rgb.r) + 0.7152 * linearize(rgb.g) + 0.0722 * linearize(rgb.b)
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  const lighter = Math.max(la, lb)
  const darker = Math.min(la, lb)
  return (lighter + 0.05) / (darker + 0.05)
}

export interface ContrastResult {
  ratio: number
  aaText: boolean
  aaaText: boolean
  aaLarge: boolean
  aaaLarge: boolean
}

export function wcagContrast(fg: Rgb, bg: Rgb): ContrastResult {
  const ratio = contrastRatio(fg, bg)
  return {
    ratio,
    aaText: ratio >= 4.5,
    aaaText: ratio >= 7,
    aaLarge: ratio >= 3,
    aaaLarge: ratio >= 4.5,
  }
}

export function formatRgb(rgb: Rgb): string {
  return `rgb(${clamp(Math.round(rgb.r), 0, 255)}, ${clamp(Math.round(rgb.g), 0, 255)}, ${clamp(Math.round(rgb.b), 0, 255)})`
}

export function formatHsl(hsl: Hsl): string {
  return `hsl(${((Math.round(hsl.h) % 360) + 360) % 360}, ${clamp(Math.round(hsl.s), 0, 100)}%, ${clamp(Math.round(hsl.l), 0, 100)}%)`
}

export function randomColor(): ParsedColor {
  const rgb = {
    r: Math.floor(Math.random() * 256),
    g: Math.floor(Math.random() * 256),
    b: Math.floor(Math.random() * 256),
  }
  return { source: { type: "rgb", rgb }, rgb, hsl: rgbToHsl(rgb), hex: rgbToHex(rgb) }
}