import type { Metadata } from "next";
import { ArrowRight, Clock, Hammer, Lightbulb, MailCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { RequestToolForm } from "@/components/request-tool-form";

export const metadata: Metadata = buildPageMetadata(
  "Request a New Tool",
  "Tell us which tool you need — we build free browser tools in 2–7 days and credit you by name when it goes live.",
);

const STEPS = [
  {
    icon: Clock,
    title: "Submit your request",
    text: "Tell us what the tool should do — it only takes a couple of minutes.",
  },
  {
    icon: Hammer,
    title: "We build it for free",
    text: "No cost, no signup. Most tools go live within 2–7 days.",
  },
  {
    icon: MailCheck,
    title: "You get the email",
    text: "We notify you the moment it's live — with your name credited on the tool card.",
  },
] as const;

export default function RequestToolPage() {
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={[{ label: "Request a New Tool" }]} />
      <section className="flex flex-col gap-6 rounded-xl border border-[#e5edf5] bg-gradient-to-br from-[#f6f5ff] via-white to-[#f0f6ff] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#533afd] text-white ">
            <Lightbulb data-icon className="size-5" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="text-[22px] font-light tracking-[-0.02em] text-[#061b31] sm:text-[26px]">
              Your idea becomes a live tool
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#50617a]">
              Every card on our site is built from requests like yours. Describe
              the tool you need — we&apos;ll build it as a free, browser-based
              tool and email you the moment it goes live, with your name shown
              as the requester on the tool card.
            </p>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="relative flex gap-3 rounded-lg border border-[#e5edf5] bg-white p-4"
              >
                {index < STEPS.length - 1 && (
                  <span className="absolute top-1/2 -right-3 hidden -translate-y-1/2 bg-[#4542ec] text-white sm:block rounded-full p-0.5">
                    <ArrowRight className="size-5" />
                  </span>
                )}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f0f0ff] text-[#533afd]">
                  <Icon data-icon className="size-4" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <h2 className="text-[13px] font-medium text-[#061b31]">
                    {step.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#50617a]">
                    {step.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <RequestToolForm />
    </div>
  );
}
