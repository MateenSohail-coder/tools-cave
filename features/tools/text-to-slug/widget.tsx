"use client"

import { useMemo, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { CopyButton } from "@/components/tools-shared/copy-button"
import { slugify, type SlugOptions } from "./logic"

const DEFAULT_OPTIONS: SlugOptions = {
  separator: "-",
  lowercase: true,
  maxLength: 0,
}

export default function TextToSlugWidget() {
  const [text, setText] = useState("")
  const [options, setOptions] = useState<SlugOptions>(DEFAULT_OPTIONS)

  const slug = useMemo(() => {
    if (!text.trim()) return ""
    try {
      return slugify(text, options)
    } catch {
      return ""
    }
  }, [text, options])

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-col gap-2">
        <Label htmlFor="slug-input">Title or text</Label>
        <Input
          id="slug-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g. How to Build a Great Blog Post?"
          className="h-11 text-[15px]"
          aria-describedby="slug-hint"
        />
        <p id="slug-hint" className="text-xs text-[#64748d]">
          The slug updates live as you type — no button needed.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <Label>Separator</Label>
          <Select
            value={options.separator}
            onValueChange={(v) => setOptions((prev) => ({ ...prev, separator: v as SlugOptions["separator"] }))}
          >
            <SelectTrigger aria-label="Separator">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="-">Hyphen ( - )</SelectItem>
              <SelectItem value="_">Underscore ( _ )</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="slug-max">Max length (0 = none)</Label>
          <Input
            id="slug-max"
            type="number"
            min={0}
            max={200}
            value={options.maxLength}
            onChange={(e) =>
              setOptions((prev) => ({
                ...prev,
                maxLength: Math.max(0, Number(e.target.value) || 0),
              }))
            }
          />
        </div>

        <div className="flex items-end pb-1">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="slug-lower">Lowercase</Label>
            <Switch
              id="slug-lower"
              checked={options.lowercase}
              onCheckedChange={(v) => setOptions((prev) => ({ ...prev, lowercase: v }))}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-[#e5edf5] bg-[#fafbfe] p-5">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.1em] text-[#64748d]">
          <ArrowRight data-icon className="size-3.5" />
          Your slug
        </div>
        {slug ? (
          <div className="flex flex-wrap items-center gap-3">
            <code className="min-w-0 flex-1 break-all rounded-lg bg-white px-3 py-2 font-mono text-sm text-[#533afd] ring-1 ring-[#e5edf5]">
              {slug}
            </code>
            <CopyButton value={slug} />
          </div>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No slug yet</EmptyTitle>
              <EmptyDescription>
                Type a title above and your URL-friendly slug will appear here
                instantly.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </div>
  )
}