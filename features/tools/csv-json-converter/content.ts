import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The CSV ⇄ JSON Converter transforms tabular data between comma-separated values and JavaScript Object Notation in either direction, right in your browser. Paste a spreadsheet export and get clean JSON for your app or API, or paste JSON and get a CSV you can open in Excel or Google Sheets. Everything runs locally — your data never leaves your device.",
  howToUse: [
    "Choose a direction: CSV → JSON or JSON → CSV.",
    "Paste your text into the input box, or load a .csv / .json file with the Load button (up to 10 MB).",
    "Tune the options: delimiter (auto-detect, comma, semicolon or tab), whether the first row is a header, and pretty-printing for JSON output.",
    "The conversion happens live — review the result and its row/column stats.",
    "Copy the output or download it as a .json or .csv file.",
  ],
  useCases: [
    "Turning spreadsheet exports (from Excel, Google Sheets or Airtable) into JSON for a web app or API integration.",
    "Preparing JSON responses or fixtures during API development, formatted as readable CSV.",
    "Migrating data between tools that only speak CSV and those that need structured JSON.",
    "Quickly inspecting a large CSV: convert it to pretty-printed JSON to see nested structure at a glance.",
    "Creating a CSV from an array of objects returned by a public API, for analysis in a spreadsheet.",
  ],
  faq: [
    {
      q: "Is my data uploaded anywhere?",
      a: "No. Parsing and serialization happen entirely in your browser with JavaScript. You can even work offline after the page loads.",
    },
    {
      q: "What if my CSV uses semicolons or tabs instead of commas?",
      a: "Leave the delimiter on 'Auto-detect' — the tool inspects the first line and picks comma, semicolon or tab automatically. You can also force a specific delimiter.",
    },
    {
      q: "How are nested JSON objects converted to CSV?",
      a: "Nested objects and arrays are JSON-encoded into a single cell, which keeps the row structure intact. This is the most widely supported and predictable behavior for spreadsheet round-trips.",
    },
    {
      q: "Why are all my values converted as strings?",
      a: "CSV is text, so cells are emitted as strings in JSON output by default — this avoids surprises when values contain leading zeros (like postal codes) or formats like 0012. This mirrors what most parsing libraries expect.",
    },
    {
      q: "Does the tool handle quotes and escaped commas?",
      a: "Yes. The parser follows RFC 4180-style CSV rules: fields wrapped in double quotes can contain commas, newlines and escaped quotes, and they're unescaped correctly.",
    },
  ],
  privacyNote:
    "100% client-side processing — the data you paste or load is only handled in your browser and is never transmitted, logged or stored.",
}