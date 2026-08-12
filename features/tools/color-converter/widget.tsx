"use client"

import { useMemo, useState } from "react"
import { Check, Shuffle } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { CopyButton } from "@/components/tools-shared/copy-button"
import { toast } from "@/lib/toast-manager"
import {
  parseColor,
  randomColor,
  generatePalette,
  wcagContrast,
  formatRgb,
  formatHsl,
  rgbToHex,
  PALETTE_KINDS,
  type PaletteKind,
} from "./logic"

const WHITE = { r: 255, g: 255, b: 255 }
const BLACK = { r: 0, g: 0, b: 0 }

export default function ColorConverterWidget() {
  const [input, setInput] = useState("#533afd")
  const [paletteKind, setPaletteKind] = useState<PaletteKind>("complementary")

  const parsed = useMemo(() => parseColor(input), [input])

  const palette = useMemo(() => {
    if (!parsed) return []
    return generatePalette(parsed.rgb, paletteKind, 5)
  }, [parsed, paletteKind])

  const onWhite = useMemo(
    () => (parsed ? wcagContrast(parsed.rgb, WHITE) : null),
    [parsed],
  )
  const onBlack = useMemo(
    () => (parsed ? wcagContrast(parsed.rgb, BLACK) : null),
    [parsed],
  )

  function copyHex(hex: string, label: string) {
    navigator.clipboard
      .writeText(hex)
      .then(() => toast.create({ title: `Copied ${label}`, type: "success" }))
      .catch(() => toast.create({ title: "Copy failed", type: "error" }))
  }

  function handleRandom() {
    const color = randomColor()
    setInput(color.hex)
  }

  return (
    <div className="flex flex-col gap-7">
      <div className="grid min-w-0 gap-7 lg:grid-cols-[1fr_minmax(220px,280px)]">
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="color-input">Enter a color</Label>
          <div className="flex items-center gap-2.5">
            <Input
              id="color-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="#533afd · rgb(83, 58, 253) · hsl(247, 98%, 61%) · indigo"
              className="font-mono text-[13px]"
              aria-describedby="color-input-hint"
              aria-invalid={input.trim() !== "" && !parsed ? true : undefined}
            />
            <input
              type="color"
              value={parsed?.hex ?? "#533afd"}
              onChange={(e) => setInput(e.target.value)}
              className="h-9 w-11 shrink-0 cursor-pointer rounded-md border border-[#e5edf5] bg-white p-0.5"
              aria-label="Pick color with native picker"
            />
            <Button
              type="button"
              variant="outline"
              onClick={handleRandom}
              aria-label="Generate a random color"
            >
              <Shuffle data-icon />
            </Button>
          </div>
          <p id="color-input-hint" className="text-xs text-[#64748d]">
            Hex, CSS rgb()/hsl(), or named colors like <code className="font-mono">tomato</code>{" "}
            are all understood.
          </p>
        </div>

        <div className="flex w-full flex-col gap-5">
          <div className="flex flex-col gap-3.5">
            <p className="text-sm font-medium text-[#273951]">Palette</p>
            <Select value={paletteKind} onValueChange={(v) => setPaletteKind(v as PaletteKind)}>
              <SelectTrigger aria-label="Palette type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(PALETTE_KINDS) as PaletteKind[]).map((kind) => (
                  <SelectItem key={kind} value={kind}>
                    {PALETTE_KINDS[kind]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator className="bg-[#e5edf5]" />

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-[#273951]">Contrast</p>
            <p className="text-xs text-[#64748d]">
              WCAG 2.1 relative-luminance ratios against white and black.
            </p>
          </div>
        </div>
      </div>

      <Separator className="bg-[#e5edf5]" />

      {!parsed ? (
        <Alert variant="destructive">
          <AlertTitle>Unrecognized color</AlertTitle>
          <AlertDescription>
            {/* eslint-disable-next-line react/no-unescaped-entities */}
            Couldn't parse &quot;
            {input}
            &quot;. Try a hex value like #533afd, rgb(83, 58, 253), hsl(247, 98%, 61%), or a CSS
            name like indigo.
          </AlertDescription>
        </Alert>
      ) : (
        <>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div
                className="flex h-32 flex-1 items-end rounded-xl border border-[#e5edf5] p-3 sm:h-40"
                style={{ backgroundColor: parsed.hex }}
              >
                <code className="rounded-md bg-white/80 px-2 py-0.5 font-mono text-xs text-[#061b31]">
                  {parsed.source.type === "named" && (
                    <span className="mr-2 font-medium">{parsed.source.name}</span>
                  )}
                  {parsed.hex}
                </code>
              </div>

              <div className="flex flex-col gap-2 sm:w-72">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-mono text-xs text-[#64748d]">HEX</code>
                    <div className="flex items-center gap-2">
                      <code className="font-mono text-[13px] text-[#273951]">{parsed.hex}</code>
                      <CopyButton value={parsed.hex} label="Copy" />
                    </div>
                  </div>
                  <Separator className="bg-[#e5edf5]" />
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-mono text-xs text-[#64748d]">RGB</code>
                    <div className="flex items-center gap-2">
                      <code className="font-mono text-[13px] text-[#273951]">
                        {formatRgb(parsed.rgb)}
                      </code>
                      <CopyButton value={formatRgb(parsed.rgb)} label="Copy" />
                    </div>
                  </div>
                  <Separator className="bg-[#e5edf5]" />
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-mono text-xs text-[#64748d]">HSL</code>
                    <div className="flex items-center gap-2">
                      <code className="font-mono text-[13px] text-[#273951]">
                        {formatHsl(parsed.hsl)}
                      </code>
                      <CopyButton value={formatHsl(parsed.hsl)} label="Copy" />
                    </div>
                  </div>
                </div>

                <div className="mt-1 flex items-center gap-2 rounded-lg border border-[#e5edf5] bg-[#fafbfe] p-2.5">
                  <span className="text-xs text-[#64748d]">WCAG:</span>
                  {onWhite && onBlack && (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5 text-[#061b31] ring-1 ring-[#e5edf5]">
                        on white {onWhite.ratio.toFixed(2)}
                        {(onWhite.aaText || onWhite.aaLarge) && <Check data-icon className="size-3 text-[#533afd]" />}
                      </span>
                      <span className="flex items-center gap-1 rounded-md bg-[#061b31] px-1.5 py-0.5 text-white">
                        on black {onBlack.ratio.toFixed(2)}
                        {(onBlack.aaText || onBlack.aaLarge) && <Check data-icon className="size-3 text-[#7f7dfc]" />}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-medium text-[#273951]">
                {PALETTE_KINDS[paletteKind]} palette
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {palette.map((color, index) => {
                const hex = rgbToHex(color)
                return (
                  <button
                    key={`${hex}-${index}`}
                    type="button"
                    onClick={() => copyHex(hex, "color")}
                    title={`Copy ${hex}`}
                    className="group flex flex-col gap-2 rounded-xl border border-[#e5edf5] bg-white p-2 text-left transition-colors hover:border-[#7f7dfc]"
                  >
                    <span
                      className="h-16 w-full rounded-lg"
                      style={{ backgroundColor: hex }}
                      aria-hidden="true"
                    />
                    <code className="font-mono text-xs text-[#50617a] group-hover:text-[#061b31]">
                      {hex}
                    </code>
                  </button>
                )
              })}
            </div>
            <p className="text-xs text-[#64748d]">
              Click a swatch to copy its hex value. Palettes are computed from your base color right
              in the browser.
            </p>
          </div>
        </>
      )}
    </div>
  )
}