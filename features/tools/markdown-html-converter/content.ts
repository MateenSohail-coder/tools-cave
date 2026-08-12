import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Markdown ⇄ HTML Converter translates between Markdown and clean HTML in both directions. Write in the lightweight Markdown syntax for READMEs and docs, or paste HTML from a website or email template — the converter preserves headings, lists, links, code blocks, tables and inline formatting so you can work in whichever format suits the task.",
  howToUse: [
    "Choose the direction: 'Markdown → HTML' or 'HTML → Markdown'.",
    "Paste your source text into the left box.",
    "Click Convert — the result appears instantly in the right box, fully client-side.",
    "Copy the result to your clipboard or download it as a .md or .html file.",
  ],
  useCases: [
    "Turning a GitHub README or documentation file into HTML for a website or email.",
    "Converting a newsletter or article drafted in Markdown into HTML for your CMS editor.",
    "Extracting clean, portable Markdown from an existing website's HTML.",
    "Preparing content in Markdown for tools that only accept rich HTML.",
    "Learning Markdown by toggling between the two formats side by side.",
  ],
  faq: [
    {
      q: "Which Markdown flavor is supported?",
      a: "The converter uses GitHub Flavored Markdown (GFM): it supports standard syntax, plus task lists, tables, strikethrough and autolinks. HTML output is clean and self-contained.",
    },
    {
      q: "Does the HTML → Markdown direction keep formatting?",
      a: "Yes — headings, paragraphs, ordered and unordered lists, links, images, bold, italic, strikethrough, code blocks, inline code and blockquotes are all converted to their Markdown equivalents.",
    },
    {
      q: "Can I use it to generate email HTML?",
      a: "For plain-text emails you can, but note that email clients require table-based layouts and inline styles which no Markdown converter can produce. For simple structured emails (headings, lists, links) the output works well.",
    },
    {
      q: "Is my content sent anywhere?",
      a: "No. Both parsers run in your browser on your device. Your text is never uploaded, stored or shared.",
    },
  ],
  privacyNote:
    "This converter is 100% client-side — your Markdown or HTML never leaves your device.",
}