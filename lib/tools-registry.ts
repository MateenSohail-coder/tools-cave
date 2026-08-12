import type { ToolMeta } from "@/types/tool"
import {
  Binary,
  Crop,
  Eraser,
  FileCode2,
  FileDiff,
  FileSpreadsheet,
  FileStack,
  ImageDown,
  Images,
  Link2,
  ListX,
  Palette,
  QrCode,
  Regex,
  Type,
} from "lucide-react"

// SINGLE SOURCE OF TRUTH for every tool on the platform.
// Homepage, /tools index, sitemap, related-tools and metadata are all derived from here.
// A tool is only "live" once it has: a features/tools/[slug]/ folder AND a registry entry.
export const TOOLS_REGISTRY: ToolMeta[] = [
  {
    slug: "duplicate-line-remover",
    name: "Duplicate Line Remover",
    shortDescription:
      "Remove repeated lines and blank lines from any list or text, with sorting and case options.",
    category: "text",
    icon: ListX,
    isRequested: false,
    keywords: [
      "remove duplicate lines",
      "dedupe list",
      "delete repeated lines",
      "unique lines online",
    ],
  },
  {
    slug: "text-to-slug",
    name: "Text to Slug Converter",
    shortDescription:
      "Turn any title or phrase into a clean, URL-friendly slug with hyphens or underscores.",
    category: "text",
    icon: Link2,
    isRequested: false,
    keywords: [
      "slug generator",
      "url slug converter",
      "text to url",
      "seo friendly slug",
    ],
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    shortDescription:
      "Generate classic placeholder text as paragraphs, sentences or words — with HTML output.",
    category: "text",
    icon: Type,
    isRequested: false,
    keywords: [
      "lorem ipsum generator",
      "placeholder text",
      "dummy text generator",
      "mock text",
    ],
  },
  {
    slug: "text-diff-checker",
    name: "Text Diff Checker",
    shortDescription:
      "Compare two versions of a text line by line and see exactly what was added or removed.",
    category: "text",
    icon: FileDiff,
    isRequested: false,
    keywords: [
      "text diff",
      "compare text online",
      "diff checker",
      "find differences between texts",
    ],
  },
  {
    slug: "markdown-html-converter",
    name: "Markdown ⇄ HTML Converter",
    shortDescription:
      "Convert between Markdown and clean HTML in both directions, right in your browser.",
    category: "text",
    icon: FileCode2,
    isRequested: true,
    requesterName:"Ali Raza",
    keywords: [
      "markdown to html",
      "html to markdown",
      "markdown converter",
      "md to html online",
    ],
  },
  {
    slug: "image-format-converter",
    name: "Image Format Converter",
    shortDescription:
      "Convert images between PNG, JPEG, WebP and AVIF with full quality control.",
    category: "image",
    icon: Images,
    isRequested: false,
    keywords: [
      "convert image format",
      "png to jpeg",
      "webp converter",
      "image to avif",
      "jpeg to png",
    ],
  },
  {
    slug: "image-to-base64",
    name: "Image to Base64",
    shortDescription:
      "Encode any image as a base64 data URI — copy it straight into your code.",
    category: "image",
    icon: Binary,
    isRequested: false,
    keywords: [
      "image to base64",
      "base64 encoder",
      "data uri",
      "embed image in code",
    ],
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    shortDescription:
      "Shrink PNG, JPEG and WebP file sizes without leaving your browser.",
    category: "image",
    icon: ImageDown,
    isRequested: false,
    keywords: [
      "compress image",
      "reduce image file size",
      "optimize image",
      "image size reducer",
      "webp compressor",
    ],
  },
  {
    slug: "image-crop-resize",
    name: "Image Crop & Resize",
    shortDescription:
      "Crop by dragging and resize to exact dimensions, then download the result.",
    category: "image",
    icon: Crop,
    isRequested: false,
    keywords: [
      "crop image online",
      "resize image",
      "image dimensions",
      "crop and resize photo",
    ],
  },
  {
    slug: "background-remover",
    name: "Background Remover",
    shortDescription:
      "Remove solid or uniform backgrounds from photos and export PNGs with transparency.",
    category: "image",
    icon: Eraser,
    isRequested: true,
    requesterName:"Inaya Amir",
    keywords: [
      "remove background",
      "transparent background",
      "background remover",
      "make background transparent",
      "cutout",
    ],
  },
  {
    slug: "csv-json-converter",
    name: "CSV ⇄ JSON Converter",
    shortDescription:
      "Convert between CSV and JSON in both directions, with delimiter and header options.",
    category: "file-data",
    icon: FileSpreadsheet,
    isRequested: false,
    keywords: [
      "csv to json",
      "json to csv",
      "csv converter",
      "csv json online",
      "spreadsheet to json",
    ],
  },
  {
    slug: "pdf-merge-split",
    name: "PDF Merge & Split",
    shortDescription:
      "Combine multiple PDFs into one, or extract a custom page range into its own PDF.",
    category: "file-data",
    icon: FileStack,
    isRequested: true,
    requesterName: "Sara Ali",
    keywords: [
      "merge pdf",
      "split pdf",
      "combine pdf files",
      "extract pdf pages",
      "pdf merge online",
    ],
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    shortDescription:
      "Create scannable QR codes for URLs and text with custom size, colors and error correction.",
    category: "file-data",
    icon: QrCode,
    isRequested: false,
    keywords: [
      "qr code generator",
      "qr code maker",
      "create qr code",
      "qr generator online",
      "custom qr code",
    ],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    shortDescription:
      "Test JavaScript regular expressions live with flags, match highlighting and group capture.",
    category: "file-data",
    icon: Regex,
    isRequested: true,
    requesterName: "Aryan Sharma",
    keywords: [
      "regex tester",
      "regexp tester",
      "regular expression tester",
      "test regex online",
      "regex playground",
    ],
  },
  {
    slug: "color-converter",
    name: "Color Palette & Converter",
    shortDescription:
      "Convert any color between HEX, RGB and HSL, check WCAG contrast and build palettes.",
    category: "file-data",
    icon: Palette,
    isRequested: false,
    keywords: [
      "color converter",
      "hex to rgb",
      "rgb to hsl",
      "color palette generator",
      "wcag contrast checker",
    ],
  },
]

export const CATEGORY_META: Record<
  ToolMeta["category"],
  { label: string; description: string }
> = {
  text: {
    label: "Text Tools",
    description: "Manipulate, compare and generate text in seconds.",
  },
  image: {
    label: "Image Tools",
    description: "Edit, convert and optimize images right in your browser.",
  },
  "file-data": {
    label: "File & Data Tools",
    description: "Transform data and files between formats instantly.",
  },
}

export function getToolMeta(slug: string): ToolMeta | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug)
}

export function getToolsByCategory(category: ToolMeta["category"]): ToolMeta[] {
  return TOOLS_REGISTRY.filter((tool) => tool.category === category)
}

export function getRelatedTools(
  category: ToolMeta["category"],
  excludeSlug: string,
  limit = 4,
): ToolMeta[] {
  return getToolsByCategory(category)
    .filter((tool) => tool.slug !== excludeSlug)
    .slice(0, limit)
}