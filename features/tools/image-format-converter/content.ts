import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Image Format Converter changes images between PNG, JPEG, WebP and AVIF right in your browser. Choose the output quality and let the preview show the resulting file size — then download the converted file instantly. Because everything runs locally on your device, your images are never uploaded to a server.",
  howToUse: [
    "Select an image file — PNG, JPEG, WebP or GIF all work as input.",
    "Pick a target format from PNG, JPEG, WebP or AVIF.",
    "Adjust the quality slider (JPEG, WebP and AVIF only).",
    "Click Convert and preview the result with its new file size.",
    "Download the converted image to your device.",
  ],
  useCases: [
    "Shrinking a PNG screenshot into a small JPEG or WebP for the web.",
    "Converting a JPEG photo to PNG to get a lossless copy for editing.",
    "Preparing images in AVIF or WebP for performance-minded websites.",
    "Standardizing a batch of mixed-format images into one format.",
    "Getting a WebP original back into JPEG for software that can't open it.",
  ],
  faq: [
    {
      q: "Which formats can I convert from?",
      a: "Any image your browser can decode: PNG, JPEG, GIF, WebP, AVIF and BMP. The tool re-encodes it into the format you choose, and the preview shows you exactly what you'll get.",
    },
    {
      q: "What is the quality slider for?",
      a: "JPEG, WebP and AVIF use lossy compression — lower quality means a smaller file but visible artifacts. PNG is lossless, so the quality slider does not affect it. The preview always shows the resulting file size before you download.",
    },
    {
      q: "Why is my PNG larger than the original?",
      a: "Sometimes, depending on the source image, a re-encoded PNG can be bigger than the original (the original may have been highly optimized). If you want a smaller file, try WebP or AVIF — both usually beat PNG and JPEG significantly.",
    },
    {
      q: "Is there a file size limit?",
      a: "No hard limit, but very large images may be slow since conversion happens on your device. For gigapixel images, consider resizing them first with the Image Crop & Resize tool.",
    },
  ],
  privacyNote:
    "100% client-side — your image is decoded, converted and re-encoded entirely in your browser.",
}