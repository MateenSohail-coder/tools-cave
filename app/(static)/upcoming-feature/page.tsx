import type { Metadata } from "next";
import { Hammer, MailCheck, Rocket, Sparkles } from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { buildPageMetadata } from "@/lib/seo";
import Link from "@/components/page-transition";

export const metadata: Metadata = buildPageMetadata(
  "Become a Creator",
  "The ToolsCave Creator Program is coming soon — launch your own tools and earn. Request a new tool now and get it live in 2–7 days.",
);

const PERKS = [
  {
    icon: Rocket,
    title: "Launch your own tools",
    text: "Submit tool ideas and get them built for free — grow an audience around your own creations.",
  },
  {
    icon: Hammer,
    title: "Built free in 2–7 days",
    text: "We handle the build. You get the credit — your name on the card and an email the moment it's live.",
  },
  {
    icon: MailCheck,
    title: "Earn as a creator",
    text: "Monetization, badges and rewards are on the way. Full details drop at launch.",
  },
] as const;

export default function UpcomingFeaturePage() {
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={[{ label: "Become a Creator" }]} />
      <section className="flex flex-col gap-8 rounded-xl border border-[#e5edf5] bg-gradient-to-br from-[#f6f5ff] via-white to-[#f0f6ff] p-6 sm:p-10">
        <div className="flex flex-col items-start gap-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#533afd]/20 bg-[#f0f0ff] px-3 py-1 text-sm font-medium text-[#533afd]">
            <Sparkles data-icon className="size-3.5" />
            Coming soon
          </span>
          <div className="flex flex-col gap-2">
            <h1 className="text-[26px] font-light tracking-[-0.02em] text-[#061b31] sm:text-[30px]">
              Creator Program is on its way
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#50617a]">
              Soon you&apos;ll be able to become a creator on ToolsCave — launch
              your own tools, get credit for every build and earn from your
              audience. Until then, put your name on the map the fastest way
              possible: request a tool and watch it go live with your credit on
              the card.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/request-tool"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#533afd] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#3a25d8]"
            >
              Request a New Tool
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e5edf5] bg-white px-5 py-2.5 text-sm font-medium text-[#061b31] transition-colors hover:border-[#7f7dfc]/60 hover:text-[#533afd]"
            >
              Browse all tools
            </Link>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <li
                key={perk.title}
                className="flex gap-3 rounded-lg border border-[#e5edf5] bg-white p-4"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f0f0ff] text-[#533afd]">
                  <Icon data-icon className="size-4" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <h2 className="text-[13px] font-medium text-[#061b31]">
                    {perk.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#50617a]">
                    {perk.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
