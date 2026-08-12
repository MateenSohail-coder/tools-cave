import Link from "@/components/page-transition";
import { ArrowUpRight } from "lucide-react";
import type { ToolMeta } from "@/types/tool";
import { Logo } from "@/components/layout/logo";
import { SITE_NAME } from "@/lib/constants";

export function ToolCard({ tool }: { tool: ToolMeta }) {
  const Icon = tool.icon;

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group flex h-full flex-col gap-3 rounded-[10px] border border-[#e5edf5] bg-[#ffffff] p-5 shadow-[0_2px_5px_0_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7f7dfc]/60 hover:shadow-[0_15px_35px_0_rgba(23,23,23,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7f7dfc]"
    >
      <div className="flex items-start justify-between">
        <span className="flex size-10 items-center justify-center rounded-[10px] bg-[#f0f0ff] text-[#533afd] transition-colors group-hover:bg-[#533afd] group-hover:text-white">
          <Icon data-icon className="size-5" />
        </span>
        <ArrowUpRight
          data-icon
          className="size-4 text-[#64748d] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-[15px] font-medium tracking-tight text-[#061b31] group-hover:text-[#533afd]">
          {tool.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-snug text-[#50617a]">
          {tool.shortDescription}
        </p>
      </div>
      <div className="mt-auto flex min-w-0 items-center gap-2 border-t border-[#eef2f7] pt-3">
        {tool.isRequested ? (
          <>
            <span
              title={`Requested by ${tool.requesterName}`}
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#533afd] to-[#8e7dff] text-[11px] font-semibold text-white ring-2 ring-[#ede9ff] transition-transform duration-200 group-hover:scale-110"
            >
              {(tool.requesterName ?? "?").charAt(0).toUpperCase()}
            </span>
            <span className="min-w-0 truncate text-xs text-[#50617a]">
              Requested by{" "}
              <span className="font-medium text-[#061b31]">
                {tool.requesterName}
              </span>
            </span>
          </>
        ) : (
          <>
            <Logo isLink={false} className="gap-1.5" iconClassName="size-4" />
            <span className="min-w-0 truncate text-xs text-[#50617a]">
              Built by{" "}
              <span className="font-medium text-[#061b31]">{SITE_NAME}</span>
            </span>
          </>
        )}
      </div>
    </Link>
  );
}
