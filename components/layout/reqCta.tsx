import React from "react";
import { FadeIn } from "@/components/home/fade-in";
import { Wrench } from "lucide-react";
import Link from "@/components/page-transition";

export default function ReqCta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <FadeIn className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4f3bfe] to-[#3b2ab8] p-8 text-white shadow-xl sm:p-12 md:p-16">
        {/* Subtle background glow effect */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-black/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 md:grid-cols-12">
          {/* Text Content */}
          <div className="flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Continuous Updates
            </span>

            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Can&apos;t find the tool you need?
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-indigo-100/90">
              We expand our toolkit regularly based on user feedback. Tell us
              what you are building or trying to solve, and we&apos;ll
              prioritize building it for you.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
<Link
                href="/request-tool"
                className="w-full sm:w-auto rounded-xl bg-white px-6 py-3.5 text-center text-sm font-semibold text-[#4f3bfe] shadow-sm transition-all duration-200 hover:bg-indigo-50 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Request a Tool
              </Link>
              <span className="text-xs text-indigo-200">
                Takes less than 1 minute
              </span>
            </div>
          </div>

          {/* Visual / Image Slot */}
          <div className="flex justify-center md:col-span-5 md:justify-end">
            <div className="relative flex h-48 w-full max-w-xs items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-inner sm:h-56">
              <div className="flex flex-col items-center p-6 text-center">
                {/* Visual Anchor Indicator Box */}
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl">
                  <Wrench className="size-12" strokeWidth={2} />
                </div>

                {/* Contextual Text Alerts */}
                <p className="text-sm font-medium text-white">
                  Some tools are missing
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Request us for your requirment
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
