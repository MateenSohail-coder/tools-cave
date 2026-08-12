import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Color Converter turns any CSS color into its HEX, RGB and HSL equivalents instantly, checks its WCAG contrast against white and black, and generates ready-to-use palettes (complementary, analogous, triadic, shades) — all in your browser. Paste a hex code from your design tool, an rgb() from your CSS, or just a color name, and get everything you need for your next stylesheet.",
  howToUse: [
    "Type or paste a color: hex (#533afd), rgb(83, 58, 253), hsl(247, 98%, 61%), or a CSS name like tomato.",
    "Use the native color picker next to the field, or hit the shuffle button for a random color.",
    "Copy the HEX, RGB and HSL values straight from the conversion panel.",
    "Check the WCAG badges — the tool reports the contrast ratio of your color against white and black.",
    "Pick a palette type and click any swatch to copy its hex value.",
  ],
  useCases: [
    "Converting a brand hex color to HSL to tweak hue or lightness in a design system.",
    "Checking whether your accent color passes WCAG AA or AAA contrast for text on white or black.",
    "Generating complementary or analogous palettes for a new UI theme or dashboard section.",
    "Translating RGB values from a screenshot into the exact hex needed in CSS.",
    "Building a quick shades-and-tints scale for buttons, borders and background layers.",
  ],
  faq: [
    {
      q: "Which color formats are supported?",
      a: "Hex (#RGB, #RRGGBB, #RRGGBBAA with alpha dropped), rgb() and rgba(), hsl() and hsla(), plus the most common CSS named colors like indigo, tomato or skyblue.",
    },
    {
      q: "Is my color data sent anywhere?",
      a: "No. Conversion, contrast math and palette generation all run locally in your browser — nothing is transmitted.",
    },
    {
      q: "What do the WCAG badges mean?",
      a: "The tool computes the relative-luminance contrast ratio of your color against white and black. A checkmark appears when the contrast clears WCAG AA (4.5:1 for normal text) — AA Large needs only 3:1, and AAA needs 7:1.",
    },
    {
      q: "What is an analogous palette?",
      a: "Analogous colors sit next to your base color on the color wheel (similar hues), creating a calm, harmonious look. Complementary is the opposite hue, triadic spreads three hues evenly, and shades tints your color toward black and white.",
    },
    {
      q: "Why are the contrast numbers slightly different from other tools?",
      a: "All correct tools use the WCAG 2.1 relative luminance formula, so values should match to two decimals. Small differences usually come from rounding at intermediate steps.",
    },
  ],
  privacyNote:
    "100% client-side processing — colors are converted and palettes generated in your browser and never transmitted, logged or stored.",
}