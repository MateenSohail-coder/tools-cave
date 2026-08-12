import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Image Crop & Resize tool lets you cut photos to the perfect composition by dragging a crop box, then optionally resize to exact pixel dimensions. The live preview shows which area will be kept and what the output size will be. Everything runs in the browser, so your images never leave your device.",
  howToUse: [
    "Select an image file to load it into the editor.",
    "Drag the crop handles to select the area you want to keep.",
    "Optionally toggle a fixed aspect ratio (1:1, 16:9, 4:3, and more) to snap the crop to a shape.",
    "Optional: type exact output width, height or scale factor to resize the result.",
    "Click Crop & Download — a cropped and/or resized image is saved to your device.",
  ],
  useCases: [
    "Making profile pictures, avatars and thumbnails square without distortion.",
    "Cutting wide photos down to a 16:9 or 4:3 frame for presentations and social media.",
    "Removing unwanted edges or objects from a photo before publishing it.",
    "Resizing a large image to exact dimensions for a website layout or print job.",
    "Preparing images for email signatures and product listings with a specific size limit.",
  ],
  faq: [
    {
      q: "Does resizing distort my image?",
      a: "No — the tool always preserves the aspect ratio of your crop when resizing. If you type an exact width and height that don't match the crop ratio, the image is scaled proportionally to the largest fitting size (or you can trigger an exact-size mode that crops to the target ratio from your selection).",
    },
    {
      q: "What aspect ratios can I use?",
      a: "Anything you like. Presets include 1:1, 16:9, 4:3, 3:2, 2:3 and 9:16, and you can also type any custom ratio, or disable the ratio lock and crop freely.",
    },
    {
      q: "Why is my downloaded file bigger than the original?",
      a: "Crops are exported as PNG by default, which is lossless and can be larger than a heavily compressed JPEG. Switch the export format to JPEG or WebP in the options to keep the file small.",
    },
    {
      q: "Can I crop without losing quality?",
      a: "Yes — cropping only discards pixels; it never recompresses the kept area beyond the selected export format. Use PNG (lossless) for sharp graphics and text, or JPEG/WebP for photos.",
    },
  ],
  privacyNote:
    "100% client-side — the editor loads, crops and exports your image entirely in the browser.",
}