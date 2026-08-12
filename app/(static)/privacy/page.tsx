import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"

export const metadata: Metadata = buildPageMetadata(
  "Privacy Policy",
  "How ToolsCave handles your data — the short version is we never see it.",
)

export default function PrivacyPage() {
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={[{ label: "Privacy Policy" }]} />
      <div className="flex max-w-2xl flex-col gap-4 text-[15px] leading-[22.4px] text-[#50617a]">
        <h1 className="text-[28px] font-light tracking-[-0.02em] text-[#061b31]">
          Privacy Policy
        </h1>
        <p>
          Your data never leaves your device. Every tool on ToolsCave processes
          text, images, and files locally in your browser using JavaScript.
        </p>
        <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">
          What we collect
        </h2>
        <p>
          We do not collect, transmit, or store the content you enter into any
          tool. No accounts, no uploads, no tracking of your files.
        </p>
        <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">
          Local processing
        </h2>
        <p>
          Conversions and transformations happen entirely on your machine. Once you
          close the page, everything is gone.
        </p>
        <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">
          Changes to this policy
        </h2>
        <p>
          If this policy ever changes, we will update this page. Because we never
          store your data, there is nothing more to disclose.
        </p>
      </div>
    </div>
  )
}