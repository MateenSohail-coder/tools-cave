import type { ToolMeta } from "@/types/tool"
import { ToolCard } from "@/components/tools-shared/tool-card"
import { CATEGORY_META } from "@/lib/tools-registry"

export function CategorySection({
  category,
  tools,
}: {
  category: ToolMeta["category"]
  tools: ToolMeta[]
}) {
  if (tools.length === 0) return null

  const meta = CATEGORY_META[category]

  return (
    <section aria-labelledby={`category-${category}`} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2
          id={`category-${category}`}
          className="text-[26px] font-light leading-[29px] tracking-[-0.26px] text-[#061b31]"
        >
          {meta.label}
        </h2>
        <p className="text-[15px] text-[#50617a]">{meta.description}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  )
}