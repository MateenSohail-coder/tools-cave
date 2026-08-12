import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Image Compressor reduces the file size of PNG, JPEG and WebP images directly in your browser. Drag in an image, and the tool packs it into an optimized WebP file (or the same format, depending on what you choose) with adjustable quality — you can compare the savings before you download. Nothing is uploaded; everything happens locally.",
  howToUse: [
    "Select or drop an image — PNG, JPEG or WebP.",
    "Choose the compression format: WebP for the best size, or keep the original format.",
    "Drag the quality slider and watch the estimated size update live.",
    "The result preview shows the before/after size and the percentage saved.",
    "Download the compressed image when you're happy with the balance.",
  ],
  useCases: [
    "Slimming down product photos and blog images to speed up your website.",
    "Getting large JPEGs from a camera or phone into a shareable size.",
    "Converting PNG screenshots to WebP to save 50-80% on disk space.",
    "Preparing images for email or messengers with attachment limits.",
    "Bulk-optimizing assets before pushing them to a repository or CDN.",
  ],
  faq: [
    {
      q: "How much smaller will my image get?",
      a: "It depends on the source. Converting a PNG to WebP typically saves 60-80%. A heavily compressed JPEG is already efficient, so savings there are smaller (10-30%, or sometimes none depending on the quality setting chosen).",
    },
    {
      q: "Is WebP always the best choice?",
      a: "For web images, WebP is almost always smaller than PNG or JPEG at the same visual quality, and it's supported in every modern browser. If you need lossless output (e.g. for screenshots of text or logos), keep the original PNG but lower quality won't help — PNG is lossless.",
    },
    {
      q: "Will compression reduce the visual quality?",
      a: "JPEG and WebP compression is lossy, so there's always a trade-off between quality and size. The preview lets you judge it visually before downloading. For screenshots or sharp graphics, choose a high quality value (80-90) to stay visually lossless.",
    },
    {
      q: "Can I compress animated GIFs?",
      a: "Not in this tool — animated images aren't supported. For static screenshots and photos, though, everything else works great.",
    },
  ],
  privacyNote:
    "100% client-side — your images are compressed locally and never uploaded.",
}