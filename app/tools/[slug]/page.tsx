import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getToolMeta, TOOLS_REGISTRY } from "@/lib/tools-registry"
import { buildToolMetadata, buildSoftwareApplicationJsonLd } from "@/lib/seo"
import { ToolPageShell } from "@/components/tools-shared/tool-page-shell"
import { ToolWidgetLoader } from "@/components/tools-shared/tool-widget-loader"
import { RelatedTools } from "@/components/tools-shared/related-tools"
import { GuidelineSection } from "@/components/tools-shared/guideline-section"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return TOOLS_REGISTRY.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const tool = getToolMeta(slug)
  if (!tool) return {}
  return buildToolMetadata(tool)
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params
  const tool = getToolMeta(slug)
  if (!tool) notFound()

  const { getToolContent } = await import("@/lib/tool-content")
  const content = await getToolContent(slug)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildSoftwareApplicationJsonLd(tool)),
        }}
      />
      <ToolPageShell
        meta={tool}
        widget={<ToolWidgetLoader slug={slug} />}
        related={<RelatedTools category={tool.category} excludeSlug={tool.slug} />}
        guideline={<GuidelineSection content={content} />}
      />
    </>
  )
}