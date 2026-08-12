import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Image to Base64 tool encodes any image into a base64 data URI — a single text string you can embed directly in HTML, CSS or JavaScript without hosting the file. Choose a URL-friendly or plain base64 output, pick the encoding speed you need, and copy the result straight into your code.",
  howToUse: [
    "Select an image file or grab it from your clipboard.",
    "Choose the output format: plain base64 or a data URI ready for use.",
    "Optionally pick slower base64 encoding if you're embedding the string in a URL.",
    "Click Encode — the base64 string appears in the result box.",
    "Copy it with one click, then paste it into your HTML, CSS or JavaScript.",
  ],
  useCases: [
    "Embedding small icons and logos directly in HTML so they load with the page.",
    "Setting a CSS background-image using a data URI, with no extra request.",
    "Sending an image through text-based systems like JSON APIs.",
    "Inlining images in tools or config files that only accept text.",
    "Storing a preview version of an image in a database as text.",
  ],
  faq: [
    {
      q: "What is a data URI and when should I use it?",
      a: "A data URI is a base64 string prefixed with something like 'data:image/png;base64,' that encodes an entire file as text. It works anywhere a normal image URL works, and avoids a separate HTTP request — but the string is about 33% larger than the binary file.",
    },
    {
      q: "What does the 'speed' option do?",
      a: "Base64 can be encoded using standard or URL-safe alphabets and with different levels of tolerance for binary data. The speed option trades encoding strictness for performance in edge cases. For normal images, the default is correct and fastest.",
    },
    {
      q: "Why does my base64 string break URLs?",
      a: "Standard base64 contains '+' and '/' characters, which need URL-encoding inside a URL. That's why the tool offers URL-safe output — it substitutes '-' and '_' so the string can be used in URLs untouched.",
    },
    {
      q: "Does encoding on slow speed produce the same result?",
      a: "For well-formed images, yes — the decoded bytes are identical. The slower option only changes how binary edge cases are handled, so unless something odd pops up, keep the standard speed.",
    },
  ],
  privacyNote:
    "100% client-side — your image is encoded in the browser and never leaves your device.",
}