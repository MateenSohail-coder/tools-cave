import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"

export const metadata: Metadata = buildPageMetadata(
  "Terms & Conditions",
  "The simple terms under which ToolsCave provides its free, browser-based tools.",
)

export default function TermsPage() {
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={[{ label: "Terms & Conditions" }]} />
      <div className="flex max-w-2xl flex-col gap-4 text-[15px] leading-[22.4px] text-[#50617a]">
        <h1 className="text-[28px] font-light tracking-[-0.02em] text-[#061b31]">
          Terms &amp; Conditions
        </h1>
        <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">
          Free to use
        </h2>
        <p>
          All tools on ToolsCave are free to use. No registration, no payment, no
          limits on how much you use them.
        </p>
        <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">
          Local processing
        </h2>
        <p>
          Everything runs in your browser. You are responsible for the content you
          choose to process and for how you use the results.
        </p>
        <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">
          No warranty
        </h2>
        <p>
          The tools are provided “as is” without warranty of any kind. While we
          strive for accuracy, you should verify important results before relying on
          them.
        </p>
        <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">
          Liability
        </h2>
        <p>
          To the fullest extent permitted by law, ToolsCave is not liable for any
          damages arising from the use of these tools or the results they produce.
        </p>
      </div>
    </div>
  )
}