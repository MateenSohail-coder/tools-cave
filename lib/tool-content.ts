import type { GuidelineContent } from "@/types/tool"

// Maps tool slug -> its SEO/guideline content module (features/tools/[slug]/content.ts).
// Kept in sync with the widget loader and lib/tools-registry.ts.
const CONTENT_LOADERS: Record<
  string,
  () => Promise<{ content: GuidelineContent }>
> = {
  "duplicate-line-remover": () =>
    import("@/features/tools/duplicate-line-remover/content"),
  "text-to-slug": () => import("@/features/tools/text-to-slug/content"),
  "lorem-ipsum-generator": () =>
    import("@/features/tools/lorem-ipsum-generator/content"),
  "text-diff-checker": () => import("@/features/tools/text-diff-checker/content"),
  "markdown-html-converter": () =>
    import("@/features/tools/markdown-html-converter/content"),
  "image-format-converter": () =>
    import("@/features/tools/image-format-converter/content"),
  "image-to-base64": () => import("@/features/tools/image-to-base64/content"),
  "image-compressor": () => import("@/features/tools/image-compressor/content"),
  "image-crop-resize": () => import("@/features/tools/image-crop-resize/content"),
  "background-remover": () => import("@/features/tools/background-remover/content"),
  "csv-json-converter": () => import("@/features/tools/csv-json-converter/content"),
  "pdf-merge-split": () => import("@/features/tools/pdf-merge-split/content"),
  "qr-code-generator": () => import("@/features/tools/qr-code-generator/content"),
  "regex-tester": () => import("@/features/tools/regex-tester/content"),
  "color-converter": () => import("@/features/tools/color-converter/content"),
}

const EMPTY_CONTENT: GuidelineContent = {
  intro: "",
  howToUse: [],
  useCases: [],
  faq: [],
}

export async function getToolContent(slug: string): Promise<GuidelineContent> {
  const loader = CONTENT_LOADERS[slug]
  if (!loader) return EMPTY_CONTENT
  const mod = await loader()
  return mod.content
}