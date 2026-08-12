import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Separator } from "@/components/ui/separator";
import type { ReactNode } from "react";
import type { ToolMeta } from "@/types/tool";

interface ToolPageShellProps {
  meta: ToolMeta;
  widget: ReactNode;
  related?: ReactNode;
  guideline: ReactNode;
}

export function ToolPageShell({
  meta,
  widget,
  related,
  guideline,
}: ToolPageShellProps) {
  const Icon = meta.icon;
  const categories =
    meta.category === "file-data"
      ? "File & Data"
      : meta.category === "image"
        ? "Image"
        : "Text";

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <Breadcrumb
          items={[
            { label: categories, href: `/tools?category=${meta.category}` },
            { label: meta.name },
          ]}
        />

        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#f0f0ff] text-[#533afd]">
            <Icon data-icon className="size-6" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="text-[28px] font-light tracking-[-0.02em] text-[#061b31]">
              {meta.name}
            </h1>
            <p className="max-w-2xl text-[15px] leading-[22.4px] text-[#50617a]">
              {meta.shortDescription}
            </p>
          </div>
        </div>
      </div>

      <div className="w-full rounded-[16px] border border-[#e5edf5] bg-white p-5 shadow-[0_2px_5px_0_rgba(0,0,0,0.04)] sm:p-7">
        {widget}
      </div>

      <Separator className="bg-[#e5edf5]" />

      {related && (
        <>
          <Separator className="bg-[#e5edf5]" />
          {related}
        </>
      )}
      {guideline}
    </div>
  );
}
