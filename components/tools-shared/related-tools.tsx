import { getRelatedTools } from "@/lib/tools-registry"
import { ToolCard } from "@/components/tools-shared/tool-card"
import { CATEGORY_META } from "@/lib/tools-registry"
import type { ToolMeta } from "@/types/tool"

export function RelatedTools({
  category,
  excludeSlug,
}: {
  category: ToolMeta["category"]
  excludeSlug: string
}) {
  const related = getRelatedTools(category, excludeSlug)
  if (related.length === 0) return null

  return (
    <section aria-labelledby="related-tools" className="flex flex-col gap-5">
      <h2 id="related-tools" className="text-[22px] font-light tracking-[-0.22px] text-[#061b31]">
        Related {CATEGORY_META[category].label}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  )
}