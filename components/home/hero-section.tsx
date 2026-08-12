import { ShieldCheck, Zap } from "lucide-react";
import { ToolSearch } from "@/components/home/tool-search";
import { HeroVisual } from "@/components/home/hero-visual";

export function HeroSection() {
  return (
    <section className="relative border-b border-[#e5edf5]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(52% 60% at 78% 12%, rgba(127,125,252,0.16) 0%, transparent 70%), radial-gradient(42% 55% at 8% 88%, rgba(83,58,253,0.10) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e5edf5] bg-white px-3.5 py-1.5 text-xs font-medium text-[#50617a] shadow-[0_2px_5px_0_rgba(0,0,0,0.04)]">
            <ShieldCheck data-icon className="size-3.5 text-[#533afd]" />
            100% free · No signup · Runs in your browser
          </span>

          <h1 className="text-[40px] leading-[1.03] font-light tracking-[-0.02em] text-[#061b31] sm:text-[44px]">
            Everyday tools for
            <span className="bg-gradient-to-r from-[#533afd] to-[#7f7dfc] bg-clip-text  text-transparent">
              {" "}
              everyday tasks
            </span>
          </h1>

          <p className="max-w-lg text-[16px] leading-[22.4px] font-light text-[#50617a]">
            Resize images, convert CSV to JSON, generate QR codes and more —
            fast, clean, and private. Pick a tool, get it done, move on.
          </p>

          <div className="w-full max-w-lg">
            <ToolSearch />
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#64748d]">
            <span className="flex items-center gap-1.5">
              <Zap data-icon className="size-3.5 text-[#533afd]" /> free tools
              &amp; counting
            </span>
            <span>Files never leave your device</span>
            <span>Works on mobile &amp; desktop</span>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
