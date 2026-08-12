"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/page-transition";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";
import { cn } from "@/lib/utils";

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[-_\s]+/g, " ")
    .trim();
}

export function ToolSearch({ size = "lg" }: { size?: "lg" | "sm" }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const dropdown = dropdownRef.current;
    if (!open || !dropdown) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        dropdown,
        { autoAlpha: 0, y: 10, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: reduceMotion ? 0 : 0.3,
          ease: "power3.out",
          transformOrigin: "top center",
        },
      );
      gsap.fromTo(
        dropdown.querySelectorAll("[data-search-item]"),
        { yPercent: 14, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: reduceMotion ? 0 : 0.32,
          stagger: reduceMotion ? 0 : 0.045,
          ease: "power2.out",
          delay: reduceMotion ? 0 : 0.08,
        },
      );
    }, dropdown);
    return () => ctx.revert();
  }, [open]);

  const compact = size === "sm";

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return TOOLS_REGISTRY.slice(0, 6);
    return TOOLS_REGISTRY.filter((tool) => {
      const haystack = normalize(
        `${tool.name} ${tool.shortDescription} ${tool.keywords.join(" ")}`,
      );
      return haystack.includes(q);
    }).slice(0, 8);
  }, [query]);

  const noResults = query.trim() !== "" && results.length === 0;

  return (
    <div className="relative w-full">
      <div className="group relative">
        <Search
          data-icon="inline-start"
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#64748d]",
            compact ? "left-2.5 size-3.5" : "left-3.5 size-4",
          )}
        />
        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTimeout(() => setOpen(false), 120);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) {
              router.push(`/tools/${results[0].slug}`);
            }
          }}
          placeholder={
            compact
              ? "Search tools…"
              : "Search tools — e.g. “compress image”, “csv to json”…"
          }
          aria-label="Search tools"
          aria-expanded={open}
          className={cn(
            "rounded-xl border-[#e5edf5] bg-white pr-9 shadow-[0_2px_5px_0_rgba(0,0,0,0.05)] transition-shadow focus-visible:border-[#7f7dfc] focus-visible:ring-[#7f7dfc]/30",
            compact ? "h-9 pl-8 text-[13px]" : "h-12 pl-10 text-[15px]",
          )}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 flex size-5 -translate-y-1/2 items-center justify-center rounded-md text-[#64748d] transition-colors hover:bg-[#e5edf5] hover:text-[#061b31]"
          >
            <X data-icon className="size-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div
          ref={dropdownRef}
          className="absolute top-full right-0 left-0 z-30 mt-2 overflow-hidden rounded-xl border border-[#e5edf5] bg-white shadow-[0_15px_35px_0_rgba(23,23,23,0.1)]"
        >
          {noResults ? (
            <div
              data-search-item
              className="flex flex-col items-center gap-1.5 px-4 py-8 text-center"
            >
              <p className="text-sm font-medium text-[#273951]">
                No tools found
              </p>
              <p className="text-xs text-[#50617a]">
                Try a different keyword — e.g. “resize”, “qr”, “diff”.
              </p>
            </div>
          ) : (
            <>
              <ul className="max-h-80 overflow-y-auto py-1.5">
                {results.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <li key={tool.slug} data-search-item>
                      <Link
                        href={`/tools/${tool.slug}`}
                        onMouseDown={(e) => e.preventDefault()}
                        className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-[#f6f8fc]"
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f0f0ff] text-[#533afd]">
                          <Icon data-icon className="size-4" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-sm font-medium text-[#061b31]">
                            {tool.name}
                          </span>
                          <span className="truncate text-xs text-[#50617a]">
                            {tool.shortDescription}
                          </span>
                        </span>
                        <CornerDownLeft
                          data-icon
                          className="size-3.5 text-[#a3b3c9]"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div
                data-search-item
                className="border-t border-[#e5edf5] px-4 py-2.5"
              >
                <Link
                  href="/tools"
                  className="flex items-center gap-1.5 text-xs font-medium text-[#533afd] transition-colors hover:text-[#3a25d8]"
                >
                  View all tools
                  <ArrowRight data-icon className="size-3" />
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
