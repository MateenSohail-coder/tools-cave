export const SITE_NAME = "ToolsCave"
export const SITE_TAGLINE = "Free, fast, no-signup online tools"
export const SITE_DESCRIPTION =
  "Free, fast, browser-based utility tools for text, image, file and data tasks. No signup, no uploads to a server — everything runs right in your browser."

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://toolbox.example.com"

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Tools", href: "/tools" },
  { label: "About", href: "/about" },
] as const

export const MAIN_NAV_LINKS = [
  { label: "All Tools", href: "/tools" },
  { label: "About", href: "/about" },
] as const

export const PENDING_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
] as const