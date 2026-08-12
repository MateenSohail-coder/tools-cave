import type { LucideIcon } from "lucide-react"

export type ToolCategory = "text" | "image" | "file-data"

export interface ToolMeta {
  slug: string
  name: string
  shortDescription: string
  category: ToolCategory
  icon: LucideIcon
  keywords: string[]
  /** false = built in-house by ToolsCave; true = built on a user request */
  isRequested: boolean
  /** Required when isRequested is true — the person who asked for this tool */
  requesterName?: string
}

export interface FaqItem {
  q: string
  a: string
}

export interface GuidelineContent {
  intro: string
  howToUse: string[]
  useCases: string[]
  faq: FaqItem[]
  privacyNote?: string
}

export type WidgetComponent = React.ComponentType

export interface ToolRequestData {
  id: string
  name: string
  email: string
  toolType: string
  description: string
  createdAt: string
}