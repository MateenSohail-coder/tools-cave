"use client";

import { useRef, useState } from "react";
import {
  AlertTriangle,
  Download,
  InfoIcon,
  Pipette,
  RefreshCw,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { FileDropZone } from "@/components/tools-shared/file-drop-zone";
import {
  validateImageFile,
  loadImage,
  canvasToBlob,
  formatBytes,
} from "@/lib/image-utils";
import { removeBackground, type RemoverOptions } from "./logic";
import { downloadBlob } from "@/lib/download";
import { toast } from "@/lib/toast-manager";

const DEFAULT_OPTIONS: RemoverOptions = {
  tolerance: 28,
  floodFromEdges: true,
  targetColor: null,
  soften: true,
};

export default function BackgroundRemoverWidget() {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [result, setResult] = useState<{
    blob: Blob;
    url: string;
    removed: number;
    total: number;
  } | null>(null);
  const [options, setOptions] = useState<RemoverOptions>(DEFAULT_OPTIONS);
  const [busy, setBusy] = useState(false);
  const [picking, setPicking] = useState(false);

  function update<K extends keyof RemoverOptions>(
    key: K,
    value: RemoverOptions[K],
  ) {
    setOptions((prev) => ({ ...prev, [key]: value }));
  }

  async function handleFile(file: File) {
    const error = validateImageFile(file);
    if (error) {
      toast.create({
        title: "Invalid file",
        description: error.message,
        type: "error",
      });
      return;
    }
    try {
      const image = await loadImage(file);
      imageRef.current = image;
      setFileName(file.name);
      setSourceUrl(URL.createObjectURL(file));
      setResult(null);
      setOptions((prev) => ({ ...prev, targetColor: null }));
      await runRemove(image);
    } catch (err) {
      toast.create({
        title: "Could not load image",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      });
    }
  }

  async function runRemove(image: HTMLImageElement) {
    setBusy(true);
    try {
      const { canvas, removedPixels, totalPixels } = removeBackground(
        image,
        options,
      );
      const blob = await canvasToBlob(canvas, "image/png");
      if (result) URL.revokeObjectURL(result.url);
      setResult({
        blob,
        url: URL.createObjectURL(blob),
        removed: removedPixels,
        total: totalPixels,
      });
    } catch (err) {
      toast.create({
        title: "Removal failed",
        description: err instanceof Error ? err.message : "Unknown error",
        type: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  function handleRerun() {
    if (imageRef.current) void runRemove(imageRef.current);
  }

  async function handlePickColor(e: React.MouseEvent<HTMLImageElement>) {
    if (!picking || !imageRef.current) return;
    const img = e.currentTarget;
    const rect = img.getBoundingClientRect();
    const natural = imageRef.current;
    const x = Math.floor(
      ((e.clientX - rect.left) / rect.width) * natural.naturalWidth,
    );
    const y = Math.floor(
      ((e.clientY - rect.top) / rect.height) * natural.naturalHeight,
    );
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(natural, x, y, 1, 1, 0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    setOptions((prev) => ({ ...prev, targetColor: { r, g, b } }));
    setPicking(false);
    toast.create({
      title: "Color selected",
      description: `Using rgb(${r}, ${g}, ${b}) — removing the background now.`,
      type: "success",
    });
    void runRemove(natural);
  }

  const removedPercent = result
    ? Math.round((result.removed / result.total) * 100)
    : 0;

  return (
    <div className="flex flex-col gap-7">
      <Alert className="relative border border-amber-200 bg-amber-50/80 p-4 rounded-xl shadow-xs dark:border-amber-900/60 dark:bg-amber-950/30">
        <div className="flex gap-3">
          {/* Warning / Alert Icon Badge */}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/50">
            <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-400" />
          </div>

          <div className="space-y-1 pt-0.5">
            <AlertTitle className="text-sm font-semibold tracking-tight text-amber-950 dark:text-amber-100">
              Basic color-based remover
            </AlertTitle>
            <AlertDescription className="text-sm leading-relaxed text-amber-900/90 dark:text-amber-200/80">
              This tool removes pixels that match a background color or a
              connected region from the edges. It is{" "}
              <span className="font-semibold text-amber-950 dark:text-amber-100">
                NOT an AI cutout
              </span>{" "}
              — complex edges and hair will need manual cleanup.
            </AlertDescription>
          </div>
        </div>
      </Alert>

      <FileDropZone
        onFile={handleFile}
        label="Drop an image here or click to remove its background"
        hint="Works best on images with a solid, uniform background"
      />

      {fileName && (
        <>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="bg-tolerance">
                Tolerance ({options.tolerance})
              </Label>
              <Slider
                id="bg-tolerance"
                min={1}
                max={100}
                step={1}
                value={[options.tolerance]}
                onValueChange={(v) =>
                  update("tolerance", Array.isArray(v) ? v[0] : v)
                }
              />
            </div>

            <div className="flex flex-col gap-3 pt-1">
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="bg-flood">Flood fill from edges</Label>
                <Switch
                  id="bg-flood"
                  checked={options.floodFromEdges}
                  onCheckedChange={(v) => update("floodFromEdges", v)}
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <Label htmlFor="bg-soften">Soften edges</Label>
                <Switch
                  id="bg-soften"
                  checked={options.soften}
                  onCheckedChange={(v) => update("soften", v)}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant={picking ? "default" : "outline"}
              onClick={() => setPicking((p) => !p)}
              disabled={busy}
            >
              <Pipette data-icon />
              {picking
                ? "Click the background on the image…"
                : "Pick background color"}
            </Button>
            {options.targetColor && (
              <span className="flex items-center gap-2 rounded-lg border border-[#e5edf5] bg-white px-3 py-1.5 text-xs text-[#50617a]">
                <span
                  data-icon
                  className="size-4 rounded"
                  style={{
                    backgroundColor: `rgb(${options.targetColor.r}, ${options.targetColor.g}, ${options.targetColor.b})`,
                  }}
                />
                rgb({options.targetColor.r}, {options.targetColor.g},{" "}
                {options.targetColor.b})
              </span>
            )}
            <Button variant="outline" onClick={handleRerun} disabled={busy}>
              <RefreshCw data-icon />
              Re-run
            </Button>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium text-[#273951]">Original</p>
              <div
                className={`overflow-hidden rounded-xl border border-[#e5edf5] ${picking ? "cursor-crosshair ring-2 ring-[#533afd]" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sourceUrl}
                  alt={`Original ${fileName}`}
                  onClick={handlePickColor}
                  className="max-h-72 w-full object-contain"
                />
              </div>
              <p className="text-xs text-[#64748d]">{fileName}</p>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium text-[#273951]">
                Result {result && `· ${removedPercent}% of pixels removed`}
              </p>
              {result ? (
                <>
                  <div className="bg-checker overflow-hidden rounded-xl border border-[#e5edf5]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={result.url}
                      alt="Background removed preview"
                      className="max-h-72 w-full object-contain"
                    />
                  </div>
                  <p className="text-xs text-[#64748d]">
                    PNG with transparency · {formatBytes(result.blob.size)}
                  </p>
                  <div className="flex gap-2.5">
                    <Button
                      onClick={() =>
                        downloadBlob(
                          `${fileName.replace(/\.[^.]+$/, "")}-nobg.png`,
                          result.blob,
                        )
                      }
                    >
                      <Download data-icon />
                      Download PNG
                    </Button>
                  </div>
                </>
              ) : (
                <Empty>
                  <EmptyHeader>
                    <EmptyTitle>
                      {busy ? "Removing background…" : "Processing"}
                    </EmptyTitle>
                    <EmptyDescription>
                      {busy
                        ? "Analyzing pixels — this may take a moment."
                        : "The cutout will appear here."}
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              )}
            </div>
          </div>
        </>
      )}

      {!fileName && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No image selected</EmptyTitle>
            <EmptyDescription>
              Choose an image with a uniform background — it will be cut out
              automatically using color matching, right on your device.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  );
}
