"use client"

import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"

function WidgetSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <div className="flex flex-col gap-3">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-9 w-64 max-w-full" />
      </div>
      <Skeleton className="h-40 w-full" />
      <div className="flex gap-3">
        <Skeleton className="h-9 w-28" />
        <Skeleton className="h-9 w-28" />
      </div>
    </div>
  )
}

// Per-tool code splitting: only the visited tool's widget JS is downloaded.
// Whenever a new tool is added, register its dynamic import here
// (kept in sync with lib/tools-registry.ts).
const LOADERS: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  "duplicate-line-remover": () =>
    import("@/features/tools/duplicate-line-remover/widget"),
  "text-to-slug": () => import("@/features/tools/text-to-slug/widget"),
  "lorem-ipsum-generator": () =>
    import("@/features/tools/lorem-ipsum-generator/widget"),
  "text-diff-checker": () => import("@/features/tools/text-diff-checker/widget"),
  "markdown-html-converter": () =>
    import("@/features/tools/markdown-html-converter/widget"),
  "image-format-converter": () =>
    import("@/features/tools/image-format-converter/widget"),
  "image-to-base64": () => import("@/features/tools/image-to-base64/widget"),
  "image-compressor": () => import("@/features/tools/image-compressor/widget"),
  "image-crop-resize": () => import("@/features/tools/image-crop-resize/widget"),
  "background-remover": () => import("@/features/tools/background-remover/widget"),
  "csv-json-converter": () => import("@/features/tools/csv-json-converter/widget"),
  "pdf-merge-split": () => import("@/features/tools/pdf-merge-split/widget"),
  "qr-code-generator": () => import("@/features/tools/qr-code-generator/widget"),
  "regex-tester": () => import("@/features/tools/regex-tester/widget"),
  "color-converter": () => import("@/features/tools/color-converter/widget"),
}

const DYNAMIC: Record<string, React.ComponentType> = Object.fromEntries(
  Object.entries(LOADERS).map(([slug, loader]) => [
    slug,
    dynamic(loader, {
      ssr: false,
      loading: WidgetSkeleton,
    }),
  ]),
)

export function ToolWidgetLoader({ slug }: { slug: string }) {
  const Widget = DYNAMIC[slug]
  if (!Widget) return null

  return <Widget />
}