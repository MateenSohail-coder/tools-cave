"use client";

import { useMemo, useState } from "react";
import { Download, Eraser } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { CopyButton } from "@/components/tools-shared/copy-button";
import { dedupeLines, type DedupeOptions } from "./logic";
import { downloadTextFile } from "@/lib/download";

const DEFAULT_OPTIONS: DedupeOptions = {
  caseSensitive: true,
  trimWhitespace: true,
  removeEmptyLines: true,
  sortOutput: false,
};

export default function DuplicateLineRemoverWidget() {
  const [input, setInput] = useState("");
  const [options, setOptions] = useState<DedupeOptions>(DEFAULT_OPTIONS);

  const result = useMemo(() => {
    if (!input.trim()) return null;
    try {
      return dedupeLines(input, options);
    } catch {
      return null;
    }
  }, [input, options]);

  function updateOption(key: keyof DedupeOptions, value: boolean) {
    setOptions((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="flex flex-col gap-7">
      <div className="grid gap-7 lg:grid-cols-[1fr_auto]">
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="dlr-input">Your text</Label>
          <Textarea
            id="dlr-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={"apple\nbanana\napple\ncherry\nBANANA\n\ncherry"}
            className="min-h-52  font-mono text-[13px] leading-relaxed"
            aria-describedby="dlr-input-hint"
          />
          <p id="dlr-input-hint" className="text-xs text-[#64748d]">
            Paste any list with duplicate lines. Processing happens locally in
            your browser.
          </p>
        </div>

        <div className="flex w-full flex-col gap-6 lg:w-64">
          <div className="flex flex-col gap-3.5">
            <p className="text-sm font-medium text-[#273951]">Options</p>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="dlr-case">Case sensitive</Label>
              <Switch
                id="dlr-case"
                checked={options.caseSensitive}
                onCheckedChange={(v) => updateOption("caseSensitive", v)}
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="dlr-trim">Trim whitespace</Label>
              <Switch
                id="dlr-trim"
                checked={options.trimWhitespace}
                onCheckedChange={(v) => updateOption("trimWhitespace", v)}
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="dlr-empty">Remove empty lines</Label>
              <Switch
                id="dlr-empty"
                checked={options.removeEmptyLines}
                onCheckedChange={(v) => updateOption("removeEmptyLines", v)}
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="dlr-sort">Sort A→Z</Label>
              <Switch
                id="dlr-sort"
                checked={options.sortOutput}
                onCheckedChange={(v) => updateOption("sortOutput", v)}
              />
            </div>
          </div>

          <Separator className="bg-[#e5edf5]" />

          <div className="flex flex-col gap-2.5">
            <Button
              variant="secondary"
              onClick={() => {
                setInput("");
              }}
              disabled={!input}
            >
              <Eraser data-icon />
              Clear input
            </Button>
          </div>
        </div>
      </div>

      <Separator className="bg-[#e5edf5]" />

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Label htmlFor="dlr-output">Result</Label>
          {result && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#50617a]">
              <span>
                Unique:{" "}
                <strong className="font-medium text-[#273951]">
                  {result.uniqueLines}
                </strong>
              </span>
              <span className="text-[#d0d9e4]">|</span>
              <span>
                Duplicates removed:{" "}
                <strong className="font-medium text-[#533afd]">
                  {result.removedLines}
                </strong>
              </span>
              {result.emptyLinesRemoved > 0 && (
                <>
                  <span className="text-[#d0d9e4]">|</span>
                  <span>
                    Empty lines removed:{" "}
                    <strong className="font-medium text-[#273951]">
                      {result.emptyLinesRemoved}
                    </strong>
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {result ? (
          <>
            <Textarea
              id="dlr-output"
              readOnly
              value={result.output}
              className="min-h-52  font-mono text-[13px] leading-relaxed"
              aria-label="Deduplicated output"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <CopyButton value={result.output} label="Copy result" />
              <Button
                variant="outline"
                onClick={() =>
                  downloadTextFile("deduplicated-lines.txt", result.output)
                }
                disabled={!result.output}
              >
                <Download data-icon />
                Download .txt
              </Button>
            </div>
          </>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No lines to process</EmptyTitle>
              <EmptyDescription>
                Enter some text above — duplicates will be removed and the
                result shown here automatically.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </div>
  );
}
