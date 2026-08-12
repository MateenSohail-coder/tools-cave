"use client";

import gsap from "gsap";
import { useEffect, useRef, type ReactNode } from "react";
import {
  ArrowDownUp,
  Braces,
  FileText,
  ImageDown,
  Languages,
  Palette,
  QrCode,
  ScanLine,
  Scissors,
  Sparkles,
  TextCursorInput,
} from "lucide-react";

const ITEMS = [
  { icon: Scissors, label: "Compress Images" },
  { icon: QrCode, label: "QR Code Generator" },
  { icon: Braces, label: "JSON ⇄ CSV" },
  { icon: TextCursorInput, label: "Text → Slug" },
  { icon: ImageDown, label: "Resize & Crop" },
  { icon: ScanLine, label: "Regex Tester" },
  { icon: ArrowDownUp, label: "Markdown ⇄ HTML" },
  { icon: FileText, label: "Lorem Ipsum" },
  { icon: Palette, label: "Color Converter" },
  { icon: Languages, label: "Text Diff" },
];

function MarqueeRow() {
  return (
    <div className="flex shrink-0 items-center gap-4 px-2">
      {ITEMS.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-4">
          <div className="group relative flex cursor-pointer items-center gap-2.5 rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-slate-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#533afd]/40 hover:bg-white hover:text-[#533afd] hover:shadow-md hover:shadow-[#533afd]/10 active:scale-95">
            {/* Subtle glow highlight on hover */}
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#533afd]/10 to-[#7f7dfc]/10 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100" />

            <Icon className="size-4 text-[#533afd] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />
            <span className="whitespace-nowrap text-xs font-semibold tracking-wide">
              {label}
            </span>
          </div>

          <Sparkles className="size-3 text-[#7f7dfc]/60 animate-pulse" />
        </div>
      ))}
    </div>
  );
}

export function Marquee({ children }: { children?: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        normal: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const reduce = ctx.conditions?.reduce;
        if (reduce) return () => {};

        // Base infinite horizontal loop
        const tween = gsap.to(track, {
          xPercent: -50,
          duration: 35,
          repeat: -1,
          ease: "none",
          force3D: true, // Forces GPU acceleration for butter-smooth rendering
        });

        // Smooth deceleration on hover using timeScale tweening instead of instant pause
        const timeScaleTween = { value: 1 };

        const onEnter = () => {
          gsap.to(timeScaleTween, {
            value: 0.15, // Slow down to a smooth crawl instead of abrupt stop
            duration: 0.6,
            ease: "power2.out",
            onUpdate: () => tween.timeScale(timeScaleTween.value),
          });
        };

        const onLeave = () => {
          gsap.to(timeScaleTween, {
            value: 1,
            duration: 0.6,
            ease: "power2.inOut",
            onUpdate: () => tween.timeScale(timeScaleTween.value),
          });
        };

        root.addEventListener("mouseenter", onEnter);
        root.addEventListener("mouseleave", onLeave);

        return () => {
          root.removeEventListener("mouseenter", onEnter);
          root.removeEventListener("mouseleave", onLeave);
          tween.kill();
        };
      },
      root,
    );

    return () => mm.revert();
  }, []);

  const content = children ?? <MarqueeRow />;

  return (
    <div
      ref={rootRef}
      className="relative select-none overflow-hidden border-y border-slate-200/60 bg-slate-50/50 py-3.5 backdrop-blur-sm"
      aria-label="Tools gallery"
    >
      {/* Smooth gradient fade masks at screen edges */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent"
        aria-hidden="true"
      />

      <div ref={trackRef} className="flex w-max will-change-transform">
        <div className="flex shrink-0 items-center">{content}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {content}
        </div>
      </div>
    </div>
  );
}

export default Marquee;
