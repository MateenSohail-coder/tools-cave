import type { ToolRequestData } from "@/types/tool"

export type SubmitResult = {
  ok: boolean
  error?: string
}

// ─── EMAIL DELIVERY ───────────────────────────────────────────────────────────
// Requests are delivered over Resend via app/api/send-email (server-side).
// Env vars: RESEND_API_KEY, RESEND_TO_EMAIL, RESEND_FROM_EMAIL (see .env.local).
// ─────────────────────────────────────────────────────────────────────────────

const TOOL_TYPES_LABEL: Record<string, string> = {
  text: "Text tool",
  image: "Image tool",
  "file-data": "File & Data tool",
  generator: "Generator / Creator",
  other: "Something else",
}

export const TOOL_TYPES = [
  { value: "text", label: "Text tool" },
  { value: "image", label: "Image tool" },
  { value: "file-data", label: "File & Data tool" },
  { value: "generator", label: "Generator / Creator" },
  { value: "other", label: "Something else" },
] as const

function buildEmail(data: ToolRequestData) {
  const type = TOOL_TYPES_LABEL[data.toolType] ?? data.toolType
  const lines = [
    "A new tool request just came in:",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Tool type: ${type}`,
    `Description: ${data.description}`,
    "",
    `Submitted: ${new Date(data.createdAt).toLocaleString("en-US")}`,
  ]
  return {
    subject: `\u{1F6E0}\uFE0F New Tool Request — ${data.name}`,
    message: lines.join("\n"),
  }
}

async function sendToolRequestEmail(data: ToolRequestData): Promise<SubmitResult> {
  const { subject, message } = buildEmail(data)
  try {
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, message }),
    })
    const json = (await response.json().catch(() => null)) as
      | { success?: boolean; error?: string }
      | null
    if (!response.ok || !json?.success) {
      return { ok: false, error: json?.error ?? "Could not send the request." }
    }
    return { ok: true }
  } catch {
    return { ok: false, error: "Network error — please try again." }
  }
}

export async function submitToolRequest(data: ToolRequestData): Promise<SubmitResult> {
  return sendToolRequestEmail(data)
}