import type { Metadata } from "next"
import type { ToolMeta } from "@/types/tool"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants"
import { CATEGORY_META } from "@/lib/tools-registry"

export function getToolSeoMeta(tool: ToolMeta): { title: string; description: string } {
  return {
    title: tool.name,
    description: tool.shortDescription,
  }
}

export function buildToolMetadata(tool: ToolMeta): Metadata {
  const categoryLabel = CATEGORY_META[tool.category].label
  const url = `${SITE_URL}/tools/${tool.slug}`

  return {
    title: tool.name,
    description: tool.shortDescription,
    keywords: [
      ...tool.keywords,
      "free online tool",
      "browser tool",
      ...tool.name.toLowerCase().split(" "),
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${tool.name} — free online tool`,
      description: tool.shortDescription,
      url,
      type: "website",
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary",
      title: `${tool.name} — free online tool`,
      description: tool.shortDescription,
    },
    category: categoryLabel,
  }
}

export function buildPageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, siteName: SITE_NAME, type: "website" },
    twitter: { title, description },
  }
}

export function buildSoftwareApplicationJsonLd(
  tool: ToolMeta,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: `${SITE_URL}/tools/${tool.slug}`,
    description: tool.shortDescription,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript. All modern browsers.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: tool.keywords,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  }
}

export { SITE_DESCRIPTION }