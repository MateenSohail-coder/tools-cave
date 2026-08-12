import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Background Remover removes solid or uniform backgrounds from photos and exports a PNG with true transparency. It works by color matching — either removing every pixel close to the picked color, or flood-filling from the edges to keep matching colors inside the subject. It's a quick, fully client-side alternative to AI cutouts for images with clean backgrounds.",
  howToUse: [
    "Select an image with a uniform background (white, green screen, or another solid color).",
    "Leave 'flood fill from edges' ON for photos — it only removes background that's connected to the border, protecting similar colors inside the subject.",
    "Adjust the tolerance slider: higher removes more, lower keeps more detail.",
    "Optional: pick the exact background color by clicking anywhere on the image.",
    "Turn on 'soften edges' if you see a hard edge ring around the subject.",
    "Download the result as a transparent PNG.",
  ],
  useCases: [
    "Turning product photos with white or colored backdrops into transparent PNGs for marketplaces and websites.",
    "Preparing cutout images for logos, avatars and overlay graphics.",
    "Removing a green screen background for simple compositing projects.",
    "Stripping background from scanned documents or whiteboard photos.",
    "Cleaning up screenshots where the default background floods into the image.",
  ],
  faq: [
    {
      q: "Is this an AI background remover?",
      a: "No — this tool uses classic color-matching and flood-fill algorithms, not AI segmentation. It's fast, private and works great on uniform backgrounds, but it won't cut around hair or complex edges like an AI model would.",
    },
    {
      q: "Why does the subject also disappear?",
      a: "That happens when the subject contains the same (or similar) color as the background and flood fill is off. Turn on 'flood fill from edges' — it only removes background connected to the image border, which usually fixes this.",
    },
    {
      q: "What does the tolerance slider do?",
      a: "Tolerance decides how different a pixel can be from the background color and still be removed. A low value (5-20) is strict and keeps detail; a high value (50+) removes shadows, gradients and antialiasing but risks eating into the subject.",
    },
    {
      q: "Why do I see a colored halo around the subject?",
      a: "That's the old background bleeding through the antialiased edge pixels. Using a slightly higher tolerance, or enabling 'soften edges', usually reduces it — and for perfect results, an AI tool with edge detection is preferable.",
    },
  ],
  privacyNote:
    "100% client-side — the image is processed in your browser and never uploaded.",
}