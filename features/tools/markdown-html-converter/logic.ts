import { marked } from "marked"
import TurndownService from "turndown"

export function markdownToHtml(markdown: string): string {
  if (!markdown.trim()) return ""
  marked.setOptions({ breaks: true, gfm: true })
  return marked.parse(markdown) as string
}

export function htmlToMarkdown(html: string): string {
  if (!html.trim()) return ""
  const turndown = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  })
  turndown.addRule("strikethrough", {
    filter: "s",
    replacement: (content) => `~~${content}~~`,
  })
  return turndown.turndown(html)
}

export function stripMarkdownSource(markdown: string): string {
  return markdown.replace(/[`*_~#\[\]()]/g, "")
}