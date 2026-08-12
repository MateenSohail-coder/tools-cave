"use client"

import { useMemo, useState } from "react"
import { Check } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { MAX_TEST_LENGTH, REGEX_FLAGS, findAllMatches, buildSegments, applyReplacement, type RegexFlag } from "./logic"

const SAMPLE_TEXT = ["phone: 555-0100", "email: alice@example.com", "phone: 555-0199", "order #A-1042", "email: bob@example.org"].join("\n")

export default function RegexTesterWidget() {
  const [pattern, setPattern] = useState("\\b[\\w.+-]+@[\\w-]+\\.[\\w.]+\\b")
  const [flags, setFlags] = useState<RegexFlag[]>(["g"])
  const [text, setText] = useState(SAMPLE_TEXT)
  const [replacement, setReplacement] = useState("")

  function toggleFlag(flag: RegexFlag) {
    setFlags((prev) =>
      prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag],
    )
  }

  const matchesResult = useMemo(
    () => findAllMatches(pattern, flags, text),
    [pattern, flags, text],
  )

  const replacementResult = useMemo(() => {
    if (!replacement.trim()) return null
    return applyReplacement(pattern, flags, text, replacement)
  }, [pattern, flags, text, replacement])

  const segments = useMemo(() => {
    if (!matchesResult.ok) return null
    return buildSegments(text, matchesResult.value)
  }, [text, matchesResult])

  const totalLen = matchesResult.ok
    ? matchesResult.value.reduce((sum, m) => sum + m.text.length, 0)
    : 0

  return (
    <div className="flex flex-col gap-7">
      <div className="grid min-w-0 gap-7 lg:grid-cols-[1fr_minmax(200px,240px)]">
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="rgx-pattern">Regular expression</Label>
          <Input
            id="rgx-pattern"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="e.g. \d{3}-\d{4}"
            className="font-mono text-[13px]"
            aria-describedby="rgx-pattern-hint"
          />
          <p id="rgx-pattern-hint" className="text-xs text-[#64748d]">
            Written in JavaScript syntax (RegExp). Groups like <code className="font-mono">(\w+)</code> are captured below.
          </p>

          <Separator className="my-2 bg-[#e5edf5]" />

          <Label htmlFor="rgx-text">Test text</Label>
          <Textarea
            id="rgx-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste the text you want to search…"
            className="min-h-44 font-mono text-[13px] leading-relaxed"
            aria-describedby="rgx-text-hint"
          />
          <p id="rgx-text-hint" className="text-xs text-[#64748d]">
            {text.length.toLocaleString()} / {MAX_TEST_LENGTH.toLocaleString()} characters
          </p>
        </div>

        <div className="flex w-full flex-col gap-5">
          <div className="flex flex-col gap-3.5">
            <p className="text-sm font-medium text-[#273951]">Flags</p>
            <div className="flex flex-wrap gap-2">
              {REGEX_FLAGS.map((flag) => {
                const active = flags.includes(flag)
                const description =
                  flag === "g" ? "global" : flag === "i" ? "ignore case" : flag === "m" ? "multi-line" : flag === "s" ? "dot-all" : "unicode"
                return (
                  <Button
                    key={flag}
                    type="button"
                    size="sm"
                    variant={active ? "default" : "outline"}
                    aria-pressed={active}
                    title={description}
                    onClick={() => toggleFlag(flag)}
                    className="font-mono"
                  >
                    {active ? <Check data-icon /> : null}
                    {flag}
                  </Button>
                )
              })}
            </div>
            <p className="text-xs text-[#64748d]">
              Tip: without <code className="font-mono">g</code>, only the first match is reported.
            </p>
          </div>

          <Separator className="bg-[#e5edf5]" />

          <div className="flex flex-col gap-2">
            <Label htmlFor="rgx-replace">Replace with (optional)</Label>
            <Input
              id="rgx-replace"
              value={replacement}
              onChange={(e) => setReplacement(e.target.value)}
              placeholder="e.g. [$1] or —"
              className="font-mono text-[13px]"
            />
            <p className="text-xs text-[#64748d]">
              Use <code className="font-mono">$1</code>, <code className="font-mono">$2</code>… to
              reference captured groups.
            </p>
          </div>
        </div>
      </div>

      <Separator className="bg-[#e5edf5]" />

      {!matchesResult.ok ? (
        <Alert variant="destructive">
          <AlertTitle>Invalid regular expression</AlertTitle>
          <AlertDescription>{matchesResult.error}</AlertDescription>
        </Alert>
      ) : matchesResult.value.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No matches found</EmptyTitle>
            <EmptyDescription>
              {pattern.trim() && text.trim()
                ? `The pattern didn't match anything in the test text. Try removing flags or adjusting the pattern.`
                : "Enter a pattern and some test text above to see highlights here."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-medium text-[#273951]">Highlights</p>
              <Badge variant="secondary">
                {matchesResult.value.length} match{matchesResult.value.length === 1 ? "" : "es"}
              </Badge>
              <Badge variant="secondary">
                {totalLen} char{totalLen === 1 ? "" : "s"} matched
              </Badge>
            </div>
            <pre
              className="max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#e5edf5] bg-white p-4 font-mono text-[13px] leading-relaxed text-[#273951]"
              aria-label="Test text with matches highlighted"
            >
              {segments?.map((segment, i) =>
                segment.kind === "match" ? (
                  <mark key={i} className="rounded-sm bg-[#7f7dfc]/25 px-0.5 text-[#061b31]">
                    {segment.value}
                  </mark>
                ) : (
                  <span key={i}>{segment.value}</span>
                ),
              )}
            </pre>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-[#273951]">
              Matches{" "}
              <span className="font-normal text-[#64748d]">
                ({matchesResult.value.length > 50 ? "first 50 shown" : "all shown"})
              </span>
            </p>
            <div className="flex max-h-64 flex-col gap-1.5 overflow-auto rounded-xl border border-[#e5edf5] bg-white p-2.5">
              {matchesResult.value.slice(0, 50).map((match, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[auto_1fr] items-baseline gap-2 rounded-md px-2 py-1 odd:bg-[#fafbfe]"
                >
                  <code className="text-xs text-[#64748d]">#{match.index}</code>
                  <div className="flex min-w-0 flex-col">
                    <code className="truncate text-[13px] text-[#061b31]">{match.text}</code>
                    {match.groups.length > 0 && (
                      <code className="truncate text-xs text-[#50617a]">
                        groups: {match.groups.map((g, gi) => `$${gi + 1}=${g ?? "∅"}`).join(", ")}
                      </code>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {replacementResult && (
        <>
          {replacementResult.ok ? (
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-medium text-[#273951]">Replaced text</p>
                <Badge variant="secondary">
                  {replacementResult.value.replaced} replacement{replacementResult.value.replaced === 1 ? "" : "s"}
                </Badge>
              </div>
              <pre className="max-h-52 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#e5edf5] bg-[#fafbfe] p-4 font-mono text-[13px] leading-relaxed text-[#273951]">
                {replacementResult.value.output}
              </pre>
            </div>
          ) : (
            <Alert variant="destructive">
              <AlertTitle>Replacement failed</AlertTitle>
              <AlertDescription>{replacementResult.error}</AlertDescription>
            </Alert>
          )}
        </>
      )}
    </div>
  )
}