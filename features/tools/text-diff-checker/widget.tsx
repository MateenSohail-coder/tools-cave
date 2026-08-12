"use client"

import { useMemo, useState } from "react"
import { ArrowDownUp } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { diffTexts, type DiffOptions } from "./logic"

const DEFAULT_OPTIONS: DiffOptions = {
  ignoreCase: false,
  ignoreWhitespace: false,
}

export default function TextDiffCheckerWidget() {
  const [left, setLeft] = useState("")
  const [right, setRight] = useState("")
  const [options, setOptions] = useState<DiffOptions>(DEFAULT_OPTIONS)

  const result = useMemo(() => {
    if (left.trim() === "" && right.trim() === "") return null
    return diffTexts(left, right, options)
  }, [left, right, options])

  function swap() {
    setLeft(right)
    setRight(left)
  }

  return (
    <div className="flex flex-col gap-7">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_1fr] md:items-end">
        <div className="flex flex-col gap-2">
          <Label htmlFor="diff-left">Original text</Label>
          <Textarea
            id="diff-left"
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            placeholder="Paste the original version here…"
            className="min-h-48 font-mono text-[13px] leading-relaxed"
          />
        </div>

        <div className="flex justify-center pb-1">
          <Button variant="outline" size="icon" onClick={swap} aria-label="Swap texts" className="md:mb-6">
            <ArrowDownUp />
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="diff-right">Changed text</Label>
          <Textarea
            id="diff-right"
            value={right}
            onChange={(e) => setRight(e.target.value)}
            placeholder="Paste the new version here…"
            className="min-h-48 font-mono text-[13px] leading-relaxed"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="diff-case">Ignore case</Label>
          <Switch
            id="diff-case"
            checked={options.ignoreCase}
            onCheckedChange={(v) => setOptions((prev) => ({ ...prev, ignoreCase: v }))}
          />
        </div>
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="diff-ws">Ignore whitespace</Label>
          <Switch
            id="diff-ws"
            checked={options.ignoreWhitespace}
            onCheckedChange={(v) => setOptions((prev) => ({ ...prev, ignoreWhitespace: v }))}
          />
        </div>
      </div>

      {result ? (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-[#50617a]">
            <span>
              <span className="mr-1.5 inline-block size-2.5 rounded-sm bg-[#ff6118]/80" />
              Added: <strong className="font-medium text-[#273951]">{result.added}</strong>
            </span>
            <span>
              <span className="mr-1.5 inline-block size-2.5 rounded-sm bg-[#7f7dfc]" />
              Removed: <strong className="font-medium text-[#273951]">{result.removed}</strong>
            </span>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#e5edf5] bg-white">
            <div className="flex items-center justify-between border-b border-[#e5edf5] bg-[#fafbfe] px-4 py-2 text-xs font-medium uppercase tracking-wide text-[#64748d]">
              Line-by-line diff
            </div>
            {/* */}
            <div className="max-h-96 overflow-auto font-mono text-[13px] leading-relaxed" role="log" aria-live="polite">
              {result.lines.map((line, index) => (
                <div
                  key={index}
                  className={
                    line.type === "added"
                      ? "flex gap-3 bg-[#fff5ef] px-3 text-[#a33d0a]"
                      : line.type === "removed"
                        ? "flex gap-3 bg-[#f3f1ff] px-3 text-[#533afd]"
                        : "flex gap-3 px-3 text-[#50617a]"
                  }
                >
                  <span className="w-10 shrink-0 select-none text-right tabular-nums text-[#a3b3c9]">
                    {line.type === "added" ? "+" : line.type === "removed" ? "-" : ""}
                  </span>
                  <span className="w-10 shrink-0 select-none text-right tabular-nums text-[#a3b3c9]">
                    {line.oldLine ?? ""}
                  </span>
                  <span className="w-10 shrink-0 select-none text-right tabular-nums text-[#a3b3c9]">
                    {line.newLine ?? ""}
                  </span>
                  <span className="whitespace-pre-wrap break-all">
                    {line.value === "" ? " " : line.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#64748d]">
            <span>
              <strong className="font-medium text-[#a33d0a]">Orange</strong> = added in the changed text
            </span>
            <span>
              <strong className="font-medium text-[#533afd]">Indigo</strong> = removed from the original
            </span>
            <span>Columns: change mark · original line · new line</span>
          </div>
        </div>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Nothing to compare</EmptyTitle>
            <EmptyDescription>
              Paste two versions of a text above and the differences will appear
              here line by line.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}