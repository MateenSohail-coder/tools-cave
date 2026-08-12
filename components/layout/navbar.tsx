"use client";

import gsap from "gsap";
import { Megaphone, Menu, Rocket, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "@/components/page-transition";
import { Button } from "@/components/ui/button";
import { ToolSearch } from "@/components/home/tool-search";
import { MAIN_NAV_LINKS, PENDING_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import ReqCta from "./reqCta";

function FullPageMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    const items = itemsRef.current;
    if (!root || !backdrop || !panel || !items) return;
    gsap.set(root, { visibility: "hidden" });
    gsap.set(backdrop, { autoAlpha: 0 });
    gsap.set(panel, { clipPath: "inset(0% 0% 100% 0%)" });
    gsap.set(items.querySelectorAll("[data-menu-item]"), { autoAlpha: 0 });
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    const items = itemsRef.current;
    if (!root || !backdrop || !panel || !items) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    gsap.killTweensOf([
      root,
      backdrop,
      panel,
      items.querySelectorAll("[data-menu-item]"),
    ]);

    if (open) {
      gsap.set(root, { visibility: "visible" });
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        backdrop,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: reduceMotion ? 0 : 0.35 },
        0,
      );
      tl.fromTo(
        panel,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: reduceMotion ? 0 : 0.55,
          ease: "power4.inOut",
        },
        reduceMotion ? 0 : 0.1,
      );
      tl.fromTo(
        items.querySelectorAll("[data-menu-item]"),
        { yPercent: 18, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: reduceMotion ? 0 : 0.45,
          stagger: reduceMotion ? 0 : 0.06,
          ease: "power3.out",
        },
        reduceMotion ? 0 : 0.12,
      );
    } else {
      const tl = gsap.timeline({ defaults: { ease: "power2.in" } });
      tl.to(items.querySelectorAll("[data-menu-item]"), {
        yPercent: 8,
        autoAlpha: 0,
        duration: reduceMotion ? 0 : 0.22,
        stagger: reduceMotion ? 0 : 0.03,
      });
      tl.to(
        panel,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: reduceMotion ? 0 : 0.4,
          ease: "power4.inOut",
        },
        "-=0.1",
      );
      tl.to(
        backdrop,
        { autoAlpha: 0, duration: reduceMotion ? 0 : 0.2 },
        "-=0.25",
      );
      tl.set(root, { visibility: "hidden" });
    }
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal={open}
      aria-label="Navigation menu"
      aria-hidden={!open}
    >
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[#061b31]/25 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="absolute inset-0 flex flex-col bg-[#f8fafd]"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo showName iconClassName="size-14" />
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X />
          </Button>
        </div>

        <div ref={itemsRef} className="flex flex-1 flex-col overflow-y-auto">
          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-12 sm:px-6">
            <div className="md:hidden pt-2">
              <ToolSearch size="sm" />
            </div>

            <nav
              className="flex flex-col md:hidden"
              aria-label="Main navigation"
            >
              {MAIN_NAV_LINKS.map((link) => {
                const active = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    data-menu-item
                    className={cn(
                      "flex items-center justify-between border-b border-[#e5edf5] py-5 text-2xl font-light tracking-[-0.02em] text-[#061b31] transition-colors hover:text-[#533afd]",
                      active && "text-[#533afd]",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div
              className={cn(
                "flex flex-col",
                "md:flex-row md:items-end md:justify-between md:gap-10 md:pt-16",
              )}
            >
              <div className="flex flex-col">
                <span
                  data-menu-item
                  className="pt-10 text-xs font-medium tracking-[0.14em] text-[#a3b3c9] uppercase md:pt-0"
                >
                  Legal
                </span>
                <nav
                  className="mt-3 flex flex-col md:flex-row md:items-center md:gap-6"
                  aria-label="Legal links"
                >
                  {PENDING_LINKS.map((link) => {
                    const active = pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        data-menu-item
                        className={cn(
                          "py-3 text-[15px] text-[#50617a] transition-colors hover:text-[#061b31] md:py-1",
                          active && "text-[#061b31]",
                        )}
                        aria-current={active ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <p
                data-menu-item
                className="pt-8 text-sm leading-relaxed text-[#50617a] md:max-w-xs md:pt-0 md:text-right"
              >
                Free, fast, no-signup tools. Everything runs in your browser.
              </p>
            </div>
          </div>
        </div>
        <span className="hidden md:inline">
          <ReqCta />
        </span>
      </div>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        <div className="bg-gradient-to-r from-[#4b2ef5] via-[#533afd] to-[#7f7dfc] text-white">
          <div className="mx-auto flex h-8 max-w-6xl items-center justify-center gap-1.5 px-4 text-[12px] sm:gap-2 sm:text-[13px]">
            <Megaphone className="size-3.5 shrink-0" />
            <span className="min-w-0 truncate">Today we live</span>
            <Link
              href="/tools/background-remover"
              className="whitespace-nowrap font-semibold underline decoration-white/50 underline-offset-2 transition-colors hover:decoration-white truncate max-w-25 md:max-w-full "
            >
              Bg Remover tool
            </Link>
            <span className="truncate">Requested by</span>
            <span className="bg-white px-2 rounded-2xl text-[#4b2ef5] truncate">
              Inaya Amir
            </span>
            <span className="hidden text-white/50 sm:inline">•</span>
            <span className="hidden whitespace-nowrap sm:inline">
              Let&apos;s make it your move
            </span>
            <Link
              href="/request-tool"
              className="hidden whitespace-nowrap font-medium underline decoration-white/50 underline-offset-2 transition-colors hover:decoration-white sm:inline"
            >
              share your requirements
            </Link>
          </div>
        </div>
        <div className="border-b border-[#e5edf5] bg-[#f8fafd]/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
            <Logo showName iconClassName="size-14" />

            <nav
              className="hidden items-center gap-1 md:flex"
              aria-label="Main navigation"
            >
              {MAIN_NAV_LINKS.map((link) => {
                const active = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-md px-3 py-1.5 text-sm text-[#50617a] transition-colors hover:bg-[#e5edf5] hover:text-[#061b31]",
                      active && "bg-[#e5edf5] font-medium text-[#061b31]",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="ml-auto hidden w-full max-w-72 md:block lg:max-w-80">
              <ToolSearch size="sm" />
            </div>

            <Link
              href="/upcoming-feature"
              className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#533afd] px-4 py-2 text-sm font-medium text-white transition-all hover:bg-[#3a25d8] hover:shadow-[0_6px_18px_0_rgba(83,58,253,0.45)] md:inline-flex"
            >
              <Rocket className="size-4" />
              Become a Creator
            </Link>

            <Button
              type="button"
              variant="outline"
              className="ml-auto shrink-0 md:ml-0 p-1 py-3 "
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="size-7 text-[#4936E7]" />
            </Button>
          </div>
        </div>
      </header>

      <FullPageMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
