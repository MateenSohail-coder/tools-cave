"use client"

import { useState } from "react"
import { RefreshCw } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CopyButton } from "@/components/tools-shared/copy-button"
import { generateLoremIpsum, type LoremOptions } from "./logic"
import { downloadTextFile } from "@/lib/download"
import { Download } from "lucide-react"

const DEFAULT_OPTIONS: LoremOptions = {
  unit: "paragraphs",
  count: 3,
  startClassic: true,
  html: false,
}

export default function LoremIpsumGeneratorWidget() {
  const [options, setOptions] = useState<LoremOptions>(DEFAULT_OPTIONS)
  const [result, setResult] = useState("")

  function generate() {
    setResult(generateLoremIpsum(options))
  }

  function update<K extends keyof LoremOptions>(key: K, value: LoremOptions[K]) {
    setOptions((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="flex flex-col gap-7">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <Label>Unit</Label>
          <Select value={options.unit} onValueChange={(v) => update("unit", v as LoremOptions["unit"])}>
            <SelectTrigger aria-label="Unit">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="paragraphs">Paragraphs</SelectItem>
              <SelectItem value="sentences">Sentences</SelectItem>
              <SelectItem value="words">Words</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="lorem-count">How many</Label>
          <Input
            id="lorem-count"
            type="number"
            min={1}
            max={500}
            value={options.count}
            onChange={(e) => {
              const value = Math.min(500, Math.max(1, Number(e.target.value) || 1))
              update("count", value)
            }}
          />
        </div>

        <div className="flex items-end pb-1">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="lorem-classic">Start with classic</Label>
            <Switch
              id="lorem-classic"
              checked={options.startClassic}
              onCheckedChange={(v) => update("startClassic", v)}
            />
          </div>
        </div>

        <div className="flex items-end pb-1">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="lorem-html">HTML tags</Label>
            <Switch
              id="lorem-html"
              checked={options.html}
              onCheckedChange={(v) => update("html", v)}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2.5">
        <Button onClick={generate}>
          <RefreshCw data-icon />
          Generate
        </Button>
      </div>

      {result ? (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Label htmlFor="lorem-output">Generated text</Label>
            <div className="flex gap-2.5">
              <CopyButton value={result} />
              <Button
                variant="outline"
                onClick={() => downloadTextFile("lorem-ipsum.txt", result, options.html ? "text/html" : "text/plain")}
              >
                <Download data-icon />
                Download
              </Button>
            </div>
          </div>
          <Textarea
            id="lorem-output"
            readOnly
            value={result}
            className="min-h-64 font-mono text-[13px] leading-relaxed"
            aria-label="Generated lorem ipsum"
          />
        </div>
      ) : (
        <p className="text-sm text-[#64748d]">
          Hit <strong className="font-medium text-[#273951]">Generate</strong> to
          create placeholder text with your chosen settings.
        </p>
      )}
    </div>
  )
}