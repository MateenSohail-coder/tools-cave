"use client"

import { useMemo, useState } from "react"
import { ArrowDownUp, Download } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { CopyButton } from "@/components/tools-shared/copy-button"
import { markdownToHtml, htmlToMarkdown } from "./logic"
import { downloadTextFile } from "@/lib/download"

type Mode = "md-to-html" | "html-to-md"

export default function MarkdownHtmlConverterWidget() {
  const [mode, setMode] = useState<Mode>("md-to-html")
  const [input, setInput] = useState("")

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null }
    try {
      const next = mode === "md-to-html" ? markdownToHtml(input) : htmlToMarkdown(input)
      return { output: next, error: null }
    } catch {
      return { output: "", error: "The input could not be parsed. Check it and try again." }
    }
  }, [input, mode])

  function switchMode() {
    setMode((prev) => (prev === "md-to-html" ? "html-to-md" : "md-to-html"))
    setInput("")
  }

  return (
    <div className="flex flex-col gap-7">
      <Tabs value={mode} onValueChange={(v) => setMode(v as Mode)}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger value="md-to-html">Markdown → HTML</TabsTrigger>
            <TabsTrigger value="html-to-md">HTML → Markdown</TabsTrigger>
          </TabsList>
          <Button variant="ghost" size="sm" onClick={switchMode} aria-label="Switch direction">
            <ArrowDownUp data-icon />
            Switch
          </Button>
        </div>

        <TabsContent value="md-to-html" className="mt-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="md-input">Markdown source</Label>
              <Textarea
                id="md-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={"# Hello world\n\nThis is **bold** and this is a [link](https://example.com).\n\n- one\n- two"}
                className="min-h-64 font-mono text-[13px] leading-relaxed"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2">
              <Label htmlFor="html-output">HTML result</Label>
              <Textarea
                id="html-output"
                readOnly
                value={output}
                placeholder="Converted HTML appears here…"
                className="min-h-64 font-mono text-[13px] leading-relaxed"
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="html-to-md" className="mt-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="html-input">HTML source</Label>
              <Textarea
                id="html-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={'<h1>Hello world</h1>\n<p>This is <strong>bold</strong> and this is a <a href="https://example.com">link</a>.</p>\n<ul><li>one</li><li>two</li></ul>'}
                className="min-h-64 font-mono text-[13px] leading-relaxed"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2">
              <Label htmlFor="md-output">Markdown result</Label>
              <Textarea
                id="md-output"
                readOnly
                value={output}
                placeholder="Converted Markdown appears here…"
                className="min-h-64 font-mono text-[13px] leading-relaxed"
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex flex-wrap gap-2.5">
        {output && (
          <>
            <CopyButton value={output} />
            <Button
              variant="outline"
              onClick={() =>
                downloadTextFile(
                  `converted.${mode === "md-to-html" ? "html" : "md"}`,
                  output,
                  mode === "md-to-html" ? "text/html" : "text/plain",
                )
              }
            >
              <Download data-icon />
              Download
            </Button>
          </>
        )}
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {input && !output && !error && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Enter input and convert</EmptyTitle>
            <EmptyDescription>
              Paste Markdown or HTML above — the result appears on the right in
              real time.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}