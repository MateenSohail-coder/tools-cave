import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The QR Code Generator creates scannable QR codes for URLs, text, Wi-Fi details, phone numbers and more — instantly and entirely in your browser. Tune the size, error correction, colors and quiet zone, then download your code as a crisp PNG or a resolution-independent SVG.",
  howToUse: [
    "Type or paste the content you want to encode — a URL, plain text, or a formatted string like a Wi-Fi config.",
    "Adjust appearance: size, quiet zone, error correction level, foreground and background colors, and PNG or SVG output.",
    "Preview the code live — it regenerates as you type, so you can verify scannability before downloading.",
    "Download the PNG or copy the SVG to embed the code anywhere without losing quality.",
  ],
  useCases: [
    "Adding a QR code to a poster, business card or flyer that links to your website or menu.",
    "Encoding Wi-Fi credentials (e.g. WIFI:T:WPA;S:MyNetwork;P:mypass;;) so guests can join without typing.",
    "Linking physical products to manuals, reviews or registrations via a sticker QR code.",
    "Embedding a code into event tickets or invitations so attendees land on a registration page.",
    "Generating test codes for an app's scanner feature — try 'L' for speed or 'H' for logos over the code.",
  ],
  faq: [
    {
      q: "Will a colored QR code still scan?",
      a: "Usually yes, as long as the contrast between the two colors is strong — dark on light is best. Avoid light-on-light combinations. The higher the error correction, the more tolerant scanners are of color shifts and partial damage.",
    },
    {
      q: "What does error correction do?",
      a: "It adds redundant data so the code still scans when part of it is damaged or covered (for example by a logo). 'L' stores the least data and is fastest; 'H' is the most robust but reduces capacity. 'M' is a good default.",
    },
    {
      q: "Why is the 'quiet zone' important?",
      a: "Scanners expect a clean, empty border around the code. If the margin is set to 0 and the code sits edge-to-edge on a busy background, some scanners may fail. A margin of 2-4 modules is the safest recommendation.",
    },
    {
      q: "What's the difference between PNG and SVG?",
      a: "PNG is a raster image — perfect for web and print at a fixed size. SVG is vector-based, so it scales to any size (small stickers to huge banners) without blurring. Choose SVG when you need to print at large dimensions.",
    },
    {
      q: "Is there a limit on how much text I can encode?",
      a: "The practical limit for a reliably scannable code with this tool is 1,200 characters; the tool warns you if you exceed it. For long text, consider a URL shortener and encode the short link instead.",
    },
  ],
  privacyNote:
    "100% client-side generation — your content is encoded into the QR code in your browser and is never transmitted, logged or stored.",
}