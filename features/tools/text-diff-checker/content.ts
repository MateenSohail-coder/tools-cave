import type { GuidelineContent } from "@/types/tool"

export const content: GuidelineContent = {
  intro:
    "The Text Diff Checker compares two versions of a document line by line and highlights exactly what changed — lines added, removed or kept. Whether you're reviewing a rewritten blog post, auditing code changes or checking an edited contract, this tool shows you the differences in one glance, entirely in your browser.",
  howToUse: [
    "Paste the original text in the left box and the changed text in the right box.",
    "Optionally enable 'Ignore case' or 'Ignore whitespace' to focus on meaningful changes.",
    "Use the swap button to quickly flip the two sides.",
    "Read the diff: added lines are highlighted in orange, removed lines in indigo, with line numbers for both versions.",
  ],
  useCases: [
    "Reviewing edits made by a colleague, editor or AI on an article or document.",
    "Comparing two versions of configuration files, CSV exports or log files.",
    "Spotting what changed between saved versions of a code snippet or config.",
    "Checking that only the intended changes were made to legal or pricing text.",
    "Catching accidentally deleted lines when merging content from different sources.",
  ],
  faq: [
    {
      q: "What does 'added' vs 'removed' mean?",
      a: "Line-based comparison checks each line. 'Removed' lines exist in the original text but not in the changed text. 'Added' lines exist in the changed text but not in the original. Unchanged lines appear in plain text.",
    },
    {
      q: "Is it also a code diff tool?",
      a: "Yes for simple scripts and configs — it highlights which lines changed. It doesn't understand code structure the way Git diff tools do, but for quick visual comparison it works great.",
    },
    {
      q: "Why 'ignore case' or 'ignore whitespace'?",
      a: "Renaming a section heading or re-indenting a block would otherwise mark every line as changed. Enabling these options makes the comparison tolerant to capitalization and spacing differences so only real content changes stand out.",
    },
    {
      q: "Does this tool send my text anywhere?",
      a: "No. The comparison runs entirely in your browser. Your documents never leave your device.",
    },
  ],
  privacyNote:
    "All comparison happens client-side — your texts are never uploaded, stored or shared.",
}