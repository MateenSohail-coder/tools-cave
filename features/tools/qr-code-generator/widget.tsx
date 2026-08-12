"use client";

import { useEffect, useRef, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { CopyButton } from "@/components/tools-shared/copy-button";
import { downloadBlob } from "@/lib/download";
import {
  generateQrDataUrl,
  qrContentLabel,
  svgToBlob,
  QR_MAX_TEXT_LENGTH,
  type QrErrorCorrection,
  type QrFormat,
  type QrOptions,
} from "./logic";

const DEFAULT_OPTIONS: QrOptions = {
  size: 256,
  margin: 2,
  errorCorrection: "M",
  darkColor: "#061b31",
  lightColor: "#ffffff",
  format: "png",
};

const DEFAULT_TEXT = "https://example.com";

export default function QrCodeGeneratorWidget() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [options, setOptions] = useState<QrOptions>(DEFAULT_OPTIONS);
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(true);
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    if (debounceRef.current !== null) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      setGenerating(true);
      generateQrDataUrl(text, options)
        .then((result) => {
          if (options.format === "svg") {
            setSvg(result);
            setDataUrl(null);
          } else {
            setDataUrl(result);
            setSvg(null);
          }
          setError(null);
        })
        .catch((err: unknown) => {
          setDataUrl(null);
          setSvg(null);
          setError(
            err instanceof Error
              ? err.message
              : "Could not generate the QR code.",
          );
        })
        .finally(() => setGenerating(false));
    }, 250);
    return () => {
      if (debounceRef.current !== null)
        window.clearTimeout(debounceRef.current);
    };
  }, [text, options]);

  function updateOption<K extends keyof QrOptions>(
    key: K,
    value: QrOptions[K],
  ) {
    setOptions((prev) => ({ ...prev, [key]: value }));
  }

  function handleShuffle() {
    setText(DEFAULT_TEXT);
  }

  const contentLabel = qrContentLabel(text);

  return (
    <div className="flex flex-col gap-7">
      <div className="flex min-w-0 flex-col gap-2">
        <Label htmlFor="qr-text">Content</Label>
        <Textarea
          id="qr-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="https://your-site.com"
          className="min-h-28 font-mono text-[13px]"
          aria-describedby="qr-text-hint"
        />
        <p
          id="qr-text-hint"
          className="flex items-center gap-2 text-xs text-[#64748d]"
        >
          <span>
            Detected:{" "}
            <strong className="font-medium text-[#273951]">
              {contentLabel}
            </strong>{" "}
            · {text.trim().length}/{QR_MAX_TEXT_LENGTH} characters
          </span>
        </p>
      </div>
      <Separator />
      <div className="grid min-w-0 gap-7 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-[#273951]">Preview</p>

          {!text.trim() ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Enter some content</EmptyTitle>
                <EmptyDescription>
                  Type a URL, phone number, Wi-Fi config or any text above — a
                  QR code appears here.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : error ? (
            <Alert variant="destructive">
              <AlertTitle>Could not generate QR code</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : (
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center justify-center rounded-xl border border-[#e5edf5] bg-white p-3">
                {dataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={dataUrl}
                    alt={`QR code for ${text.trim()}`}
                    width={options.size}
                    height={options.size}
                    style={{
                      maxWidth: "min(264px, 60vw)",
                      width: "auto",
                      height: "auto",
                    }}
                    className="rounded-md"
                  />
                ) : svg ? (
                  <div
                    aria-label={`QR code for ${text.trim()}`}
                    role="img"
                    className="rounded-md [&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
                    // The SVG is generated locally by the qrcode library (no user content is
                    // inserted into innerHTML), so this is a safe string render.
                    dangerouslySetInnerHTML={{ __html: svg }}
                    style={{ maxWidth: "min(264px, 60vw)" }}
                  />
                ) : null}
              </div>

              <div className="flex flex-col gap-2.5">
                <p className="text-xs text-[#64748d]">
                  {options.format === "png" ? "PNG" : "SVG"} · {options.size}px
                  · error correction {options.errorCorrection} · {contentLabel}{" "}
                  content
                  {generating ? " · regenerating…" : ""}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    type="button"
                    onClick={() => {
                      if (options.format === "svg" && svg) {
                        downloadBlob(
                          `qr-code-${text.trim().slice(0, 24) || "code"}.svg`,
                          svgToBlob(svg),
                        );
                      } else if (dataUrl) {
                        const link = document.createElement("a");
                        link.href = dataUrl;
                        link.download = `qr-code-${text.trim().slice(0, 24) || "code"}.png`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }
                    }}
                    disabled={generating || (!dataUrl && !svg)}
                  >
                    <Download data-icon />
                    Download .{options.format}
                  </Button>
                  {options.format === "svg" && (
                    <CopyButton value={svg ?? ""} label="Copy SVG" />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex w-full flex-col gap-5">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium text-[#273951]">Appearance</p>

            <div className="flex flex-col gap-2">
              <Label htmlFor="qr-size">Size ({options.size}px)</Label>
              <Slider
                id="qr-size"
                min={128}
                max={1024}
                step={16}
                value={[options.size]}
                onValueChange={(v) =>
                  updateOption("size", Array.isArray(v) ? v[0] : v)
                }
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="qr-margin">
                Quiet zone ({options.margin} modules)
              </Label>
              <Slider
                id="qr-margin"
                min={0}
                max={8}
                step={1}
                value={[options.margin]}
                onValueChange={(v) =>
                  updateOption("margin", Array.isArray(v) ? v[0] : v)
                }
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="qr-ecc">Error correction</Label>
              <Select
                value={options.errorCorrection}
                onValueChange={(v) =>
                  updateOption("errorCorrection", v as QrErrorCorrection)
                }
              >
                <SelectTrigger
                  id="qr-ecc"
                  className="w-40"
                  aria-label="Error correction level"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="L">L — Low (7%)</SelectItem>
                  <SelectItem value="M">M — Medium (15%)</SelectItem>
                  <SelectItem value="Q">Q — Quartile (25%)</SelectItem>
                  <SelectItem value="H">H — High (30%)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="qr-format">Output format</Label>
              <Select
                value={options.format}
                onValueChange={(v) => updateOption("format", v as QrFormat)}
              >
                <SelectTrigger
                  id="qr-format"
                  className="w-40"
                  aria-label="Output format"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="png">PNG (raster)</SelectItem>
                  <SelectItem value="svg">SVG (vector)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="qr-dark">Foreground</Label>
                <div className="flex items-center gap-2">
                  <input
                    id="qr-dark"
                    type="color"
                    value={options.darkColor}
                    onChange={(e) => updateOption("darkColor", e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded-md border border-[#e5edf5] bg-white p-0.5"
                    aria-label="Foreground color"
                  />
                  <code className="text-xs text-[#50617a]">
                    {options.darkColor}
                  </code>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="qr-light">Background</Label>
                <div className="flex items-center gap-2">
                  <input
                    id="qr-light"
                    type="color"
                    value={options.lightColor}
                    onChange={(e) => updateOption("lightColor", e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded-md border border-[#e5edf5] bg-white p-0.5"
                    aria-label="Background color"
                  />
                  <code className="text-xs text-[#50617a]">
                    {options.lightColor}
                  </code>
                </div>
              </div>
            </div>
          </div>

          <Separator className="bg-[#e5edf5]" />

          <div className="flex flex-col gap-2.5">
            <Button
              type="button"
              variant="secondary"
              onClick={handleShuffle}
              disabled={text === DEFAULT_TEXT}
            >
              <RefreshCw data-icon />
              Reset to example URL
            </Button>
            <p className="text-xs text-[#64748d]">
              The QR code regenerates as you type — everything is rendered
              locally.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
