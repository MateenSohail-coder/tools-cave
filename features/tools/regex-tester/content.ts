import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Regex Tester helps you write, debug and understand JavaScript regular expressions without setting up a local environment. Type a pattern, choose flags, paste test text and see every match highlighted instantly — including captured groups and a live find-and-replace preview, all in your browser.",
  howToUse: [
    "Type your pattern in the expression field (JavaScript RegExp syntax) — for example a digit pattern to find US-style phone numbers.",
    "Toggle flags: g (global), i (ignore case), m (multi-line), s (dot matches newlines) and u (unicode).",
    "Paste your test text — all matches are highlighted and listed with their index positions and captured groups.",
    "Optionally enter a replacement string using $1, $2 references to preview a find-and-replace in real time.",
    "Invalid patterns are explained in an error box instead of crashing the page.",
  ],
  useCases: [
    "Verifying that an email, phone or date pattern works before shipping it in code.",
    "Debugging why a log-collection or text-extraction regex isn't matching production data.",
    "Learning how flags and capturing groups behave by experimenting live.",
    "Preparing a robust search pattern for editors, CI pipelines or data scripts.",
    "Quickly cleaning data: extract IDs, emails or numbers and rebuild lines with a replacement template.",
  ],
  faq: [
    {
      q: "Which regex flavor does this tool use?",
      a: "JavaScript's built-in RegExp (also called ECMAScript flavor). Most patterns behave identically in Node.js, browsers and editors like VS Code; lookarounds and named groups work as in modern JS.",
    },
    {
      q: "What do the flags do?",
      a: "g matches every occurrence instead of stopping at the first; i ignores case; m makes ^ and $ match at line boundaries; s lets the dot match newlines too; u enables modern unicode semantics for emoji and non-BMP characters.",
    },
    {
      q: "How are captured groups displayed?",
      a: "Each match row lists its groups as $1, $2 and so on; groups that did not participate are shown as empty. Use the same $1, $2 syntax in the replace field to reuse captured values.",
    },
    {
      q: "My pattern is slow or hangs. What can I do?",
      a: "Nested quantifiers on overlapping alternatives can cause catastrophic backtracking. Simplify the pattern (e.g. avoid (a+)+), use non-greedy quantifiers, or anchor it. The tool caps results at 10,000 matches and 200,000 test characters to stay responsive.",
    },
    {
      q: "Is my test text sent anywhere?",
      a: "No. Everything runs locally in your browser — patterns and test text never leave your device.",
    },
  ],
  privacyNote:
    "100% client-side processing — your patterns and test text are handled locally and never transmitted, logged or stored.",
}