import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Lorem Ipsum Generator produces classic placeholder text for design mockups, website templates, print layouts and typography testing. Choose paragraphs, sentences or words, optionally start with the traditional 'Lorem ipsum dolor sit amet…' opening, and even export the result wrapped in HTML paragraph tags.",
  howToUse: [
    "Choose the unit you want: paragraphs, sentences, or individual words.",
    "Set how many units to generate (paragraphs, sentences or words).",
    "Toggle 'Start with classic' to begin with the well-known traditional opening, and 'HTML tags' to wrap paragraphs in <p> tags.",
    "Click Generate, then copy the text or download it as a .txt file.",
  ],
  useCases: [
    "Filling design mockups and wireframes so clients can focus on layout instead of reading content.",
    "Testing typography — font sizes, line heights and letter spacing — across paragraphs.",
    "Previewing article or blog templates with realistic volumes of text.",
    "Checking text wrapping, truncation and overflow behavior in responsive layouts.",
    "Generating sample content for CMS tests, QA forms and development environments.",
  ],
  faq: [
    {
      q: "Where does lorem ipsum come from?",
      a: "It's a scrambled excerpt from Cicero's 'De Finibus Bonorum et Malorum', a 1st-century BC treatise on ethics. Typesetters have used it as filler text since the 1500s because its word distribution resembles natural language without being readable enough to distract.",
    },
    {
      q: "Should I use lorem ipsum in a live site?",
      a: "No — lorem ipsum is placeholder text for design and development phases. Replace it with real content before a public launch, both for users and for SEO.",
    },
    {
      q: "Why does the 'Start with classic' option matter?",
      a: "Designers often want the iconic opening sentence for recognizable previews. Since the rest is randomly generated, every click produces a different result, and this option anchors the start with the traditional phrase.",
    },
    {
      q: "Are the results random?",
      a: "Yes. The generator assembles words from a curated vocabulary, so every generate click produces different but grammatically familiar-looking placeholder text.",
    },
  ],
  privacyNote:
    "This tool runs entirely in your browser and needs no connection — nothing you generate is sent anywhere.",
}