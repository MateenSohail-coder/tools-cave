import type { Metadata } from "next"
import { TOOLS_REGISTRY } from "@/lib/tools-registry"
import { buildPageMetadata } from "@/lib/seo"
import { CategorySection } from "@/components/home/category-section"
import { Breadcrumb } from "@/components/layout/breadcrumb"

export const metadata: Metadata = buildPageMetadata(
  "All Tools",
  "Browse every free online tool in one place — text, image, file and data utilities that run entirely in your browser.",
)

export default function ToolsIndexPage() {
  const categories = ["text", "image", "file-data"] as const

  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <Breadcrumb items={[{ label: "All Tools" }]} />
        <h1 className="text-[28px] font-light tracking-[-0.02em] text-[#061b31]">
          All Tools
        </h1>
        <p className="max-w-2xl text-[15px] leading-[22.4px] text-[#50617a]">
          {TOOLS_REGISTRY.length} free tools, no signup required. Everything is
          processed locally in your browser — your files and data never leave
          your device.
        </p>
      </div>

      {categories.map((category) => (
        <CategorySection
          key={category}
          category={category}
          tools={TOOLS_REGISTRY.filter((t) => t.category === category)}
        />
      ))}
    </div>
  )
}