import type { GuidelineContent } from "@/types/tool";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldCheck } from "lucide-react";

export function GuidelineSection({ content }: { content: GuidelineContent }) {
  return (
    <section aria-labelledby="about-this-tool" className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h2
          id="about-this-tool"
          className="text-[22px] font-light tracking-[-0.22px] text-[#061b31]"
        >
          What is this tool?
        </h2>
        <p className="text-[15px] leading-[22.4px] text-[#50617a]">
          {content.intro}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-[22px] font-light tracking-[-0.22px] text-[#061b31]">
          How to use it
        </h2>
        <ol className="flex list-none flex-col gap-3">
          {content.howToUse.map((step, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f0f0ff] text-xs font-medium text-[#533afd]">
                {index + 1}
              </span>
              <span className="text-[15px] leading-[22.4px] text-[#50617a]">
                {step}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-[22px] font-light tracking-[-0.22px] text-[#061b31]">
          Common use cases
        </h2>
        <ul className="flex list-none flex-col gap-2.5">
          {content.useCases.map((useCase, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#7f7dfc]" />
              <span className="text-[15px] leading-[22.4px] text-[#50617a]">
                {useCase}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-[22px] font-light tracking-[-0.22px] text-[#061b31]">
          Frequently asked questions
        </h2>
        <Accordion className="flex flex-col gap-2">
          {content.faq.map((item, index) => (
            <AccordionItem
              key={index}
              value={`faq-${index}`}
              className="rounded-xl border border-[#e5edf5] bg-white px-4 shadow-[0_2px_5px_0_rgba(0,0,0,0.03)]"
            >
              <AccordionTrigger className="text-left text-sm font-medium text-[#273951]">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-[22.4px] text-[#50617a]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {content.privacyNote && (
        <Alert className="relative border border-blue-200/80 bg-blue-50/60 p-4 rounded-xl shadow-sm dark:border-blue-900/50 dark:bg-blue-950/30">
          <div className="flex gap-3">
            {/* Shield Icon in a subtle container badge */}
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/40">
              <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>

            <div className="space-y-1 pt-0.5">
              <AlertTitle className="text-sm font-semibold tracking-tight text-blue-950 dark:text-blue-100">
                Privacy note
              </AlertTitle>
              <AlertDescription className="text-sm leading-relaxed text-blue-800/90 dark:text-blue-300/80">
                {content.privacyNote}
              </AlertDescription>
            </div>
          </div>
        </Alert>
      )}
    </section>
  );
}
