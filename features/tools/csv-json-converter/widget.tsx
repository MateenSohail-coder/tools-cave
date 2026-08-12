"use client";

import { useMemo, useRef, useState } from "react";
import {
  ArrowDownUp,
  Download,
  FileSpreadsheet,
  Upload,
  X,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CopyButton } from "@/components/tools-shared/copy-button";
import { toast } from "@/lib/toast-manager";
import { MAX_FILE_SIZE, formatBytes } from "@/lib/image-utils";
import { downloadBlob } from "@/lib/download";
import {
  csvToJson,
  jsonToCsv,
  fileMatchesExtension,
  type CsvDelimiter,
} from "./logic";

type Mode = "csv-to-json" | "json-to-csv";

const CSV_SAMPLE =
  "name,role,experience\nalice,designer,5\nbob,engineer,8\ncarol,pm,3\n";
const JSON_SAMPLE =
  '[{"name":"alice","role":"designer","experience":5},{"name":"bob","role":"engineer","experience":8}]';

export default function CsvJsonConverterWidget() {
  const [mode, setMode] = useState<Mode>("csv-to-json");
  const [input, setInput] = useState("");
  const [delimiter, setDelimiter] = useState<CsvDelimiter>("auto");
  const [hasHeader, setHasHeader] = useState(true);
  const [pretty, setPretty] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);

  const isCsvToJson = mode === "csv-to-json";

  const result = useMemo(() => {
    if (!input.trim()) return null;
    try {
      return isCsvToJson
        ? {
            ok: true as const,
            ...csvToJson(input, { delimiter, hasHeader, pretty }),
          }
        : { ok: true as const, ...jsonToCsv(input, { delimiter, hasHeader }) };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : "Unknown error",
      };
    }
  }, [input, isCsvToJson, delimiter, hasHeader, pretty]);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    const expected = isCsvToJson ? "csv" : "json";
    if (!fileMatchesExtension(file, expected)) {
      toast.create({
        title: `Not a ${expected.toUpperCase()} file`,
        description: `Please choose a .${expected} file for this direction.`,
        type: "error",
      });
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.create({
        title: "File too large",
        description: `${formatBytes(file.size)} exceeds the 10 MB limit.`,
        type: "error",
      });
      return;
    }
    try {
      const text = await file.text();
      setInput(text);
    } catch {
      toast.create({
        title: "Could not read file",
        description: "The file could not be read. It may be corrupted.",
        type: "error",
      });
    }
  }

  function switchMode(next: Mode) {
    setMode(next);
    setInput("");
    setHasHeader(true);
  }

  const ext = !isCsvToJson ? "json" : "csv";
  const expext = isCsvToJson ? "json" : "csv";
  const mime = isCsvToJson ? "application/json" : "text/csv";
  const output =
    result && result.ok ? ("json" in result ? result.json : result.csv) : "";

  function handleDownload() {
    if (!output) return;
    const blob = new Blob([output], { type: `${mime};charset=utf-8` });
    downloadBlob(`converted.${ext}`, blob);
  }

  return (
    <div className="flex flex-col gap-7">
      <Tabs
        value={mode}
        onValueChange={(v) => switchMode(v as Mode)}
        className="w-fit"
      >
        <TabsList>
          <TabsTrigger value="csv-to-json">CSV → JSON</TabsTrigger>
          <TabsTrigger value="json-to-csv">JSON → CSV</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid min-w-0 gap-7 lg:grid-cols-[1fr_minmax(220px,280px)]">
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="csv-input">
            Your {isCsvToJson ? "CSV" : "JSON"} input
          </Label>
          <Textarea
            id="csv-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isCsvToJson ? CSV_SAMPLE.trim() : JSON_SAMPLE}
            className="min-h-72 font-mono text-[13px] leading-relaxed"
            aria-describedby="csv-input-hint"
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileRef.current?.click()}
            >
              <Upload data-icon />
              Load .{ext} file
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                setInput(isCsvToJson ? CSV_SAMPLE.trim() : JSON_SAMPLE)
              }
              disabled={
                input === (isCsvToJson ? CSV_SAMPLE.trim() : JSON_SAMPLE)
              }
            >
              <FileSpreadsheet data-icon />
              Try sample
            </Button>
            <p id="csv-input-hint" className="text-xs text-[#64748d]">
              Paste above or load a file — up to 10 MB, processed locally.
            </p>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept={isCsvToJson ? ".csv,text/csv" : ".json,application/json"}
            className="sr-only"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>

        <div className="flex w-full flex-col gap-5">
          <div className="flex flex-col gap-3.5">
            <p className="text-sm font-medium text-[#273951]">Options</p>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="csv-delim">Delimiter</Label>
              <Select
                value={delimiter}
                onValueChange={(v) => setDelimiter(v as CsvDelimiter)}
              >
                <SelectTrigger
                  id="csv-delim"
                  className="w-32"
                  aria-label="Delimiter"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto-detect</SelectItem>
                  <SelectItem value=",">Comma ( , )</SelectItem>
                  <SelectItem value=";">Semicolon ( ; )</SelectItem>
                  <SelectItem value="\t">Tab</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="csv-header">
                First row is {isCsvToJson ? "headers" : "header"}
              </Label>
              <Switch
                id="csv-header"
                checked={hasHeader}
                onCheckedChange={setHasHeader}
              />
            </div>
            {isCsvToJson && (
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="csv-pretty">Pretty-print JSON</Label>
                <Switch
                  id="csv-pretty"
                  checked={pretty}
                  onCheckedChange={setPretty}
                />
              </div>
            )}
          </div>

          <Separator className="bg-[#e5edf5]" />

          <div className="flex items-center gap-2 text-xs text-[#64748d]">
            <ArrowDownUp data-icon className="size-3.5" />
            <span>
              {isCsvToJson
                ? "CSV rows become JSON objects (or arrays of values when headers are off)."
                : "JSON arrays of objects become CSV rows; nested objects are JSON-encoded."}
            </span>
          </div>
        </div>
      </div>

      <Separator className="bg-[#e5edf5]" />

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Label htmlFor="csv-output">Result</Label>
          {result && result.ok && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#50617a]">
              <span>
                Rows:{" "}
                <strong className="font-medium text-[#273951]">
                  {result.rows}
                </strong>
              </span>
              {"columns" in result && (
                <>
                  <span className="text-[#d0d9e4]">|</span>
                  <span>
                    Columns:{" "}
                    <strong className="font-medium text-[#273951]">
                      {result.columns}
                    </strong>
                  </span>
                </>
              )}
              <span className="text-[#d0d9e4]">|</span>
              <span>
                Size:{" "}
                <strong className="font-medium text-[#533afd]">
                  {formatBytes(output.length)}
                </strong>
              </span>
            </div>
          )}
        </div>

        {!input.trim() ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>
                {isCsvToJson ? "No CSV to convert" : "No JSON to convert"}
              </EmptyTitle>
              <EmptyDescription>
                Paste {isCsvToJson ? "CSV" : "JSON"} above or load a file — the
                converted output appears here automatically.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : result && !result.ok ? (
          <Alert variant="destructive">
            <AlertTitle>Conversion failed</AlertTitle>
            <AlertDescription>{result.error}</AlertDescription>
          </Alert>
        ) : result && result.ok ? (
          <>
            <Textarea
              id="csv-output"
              readOnly
              value={output}
              className="min-h-72 font-mono text-[13px] leading-relaxed"
              aria-label="Converted output"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <CopyButton
                value={output}
                label={`Copy ${expext.toUpperCase()}`}
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleDownload}
                disabled={!output}
              >
                <Download data-icon />
                Download .{expext}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setInput("")}
                className="text-[#50617a]"
              >
                <X data-icon />
                Clear
              </Button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
