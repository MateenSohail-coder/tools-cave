import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Duplicate Line Remover cleans up messy lists, logs and data dumps by removing repeated lines and returning only unique entries. Paste your text, pick your rules, and get a clean deduplicated list in a single click — no signup, no upload, everything happens locally in your browser.",
  howToUse: [
    "Paste your text into the input box — each line is treated as one item.",
    "Adjust the options: case-sensitive matching, trimming whitespace, removing empty lines, and alphabetical sorting. The result updates live.",
    "Review the result and the stats (unique lines, duplicates removed, empty lines removed).",
    "Copy the cleaned text to your clipboard or download it as a .txt file.",
  ],
  useCases: [
    "Cleaning up email lists, customer contact lists, or membership rosters with repeated entries.",
    "Deduplicating data exported from spreadsheets or databases before importing it elsewhere.",
    "Removing repeated lines in logs, config files, or scraped text before analysis.",
    "Preparing unique keyword lists for SEO, tags, or content planning.",
    "Fixing duplicate rows in CSV lists copied from text or PDF documents.",
  ],
  faq: [
    {
      q: "What counts as a duplicate?",
      a: "By default, two lines are considered duplicates when they are exactly identical after trimming surrounding whitespace. If you turn off 'Case sensitive', lines that differ only in capitalization (e.g. 'Apple' and 'apple') are also treated as duplicates.",
    },
    {
      q: "Does this tool upload my data anywhere?",
      a: "No. The entire process runs in your browser with JavaScript. Your text never leaves your device — you can even disconnect from the internet after the page loads and it will keep working.",
    },
    {
      q: "Is my order preserved?",
      a: "Yes, unless you enable 'Sort A→Z'. By default the first occurrence of each line is kept and the original order of first appearances is preserved.",
    },
    {
      q: "Can I use it on a file?",
      a: "Yes, in two ways: copy the file contents and paste them here, or open the file, select all, copy and paste. The result can be downloaded as a plain .txt file ready to use.",
    },
    {
      q: "Is there a size limit?",
      a: "There's no hard limit, but very large texts (millions of lines) may slow down your browser since processing happens locally. For typical lists of a few thousand lines it is instant.",
    },
  ],
  privacyNote:
    "This tool processes everything client-side. Your text is never sent to a server, logged, or stored.",
}