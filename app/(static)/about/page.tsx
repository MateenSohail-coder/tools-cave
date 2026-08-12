import type { Metadata } from "next"
import { buildPageMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"

export const metadata: Metadata = buildPageMetadata(
  "About",
  "Learn what ToolsCave is, how it works, and why every tool runs entirely in your browser.",
)

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb items={[{ label: "About" }]} />
      <div className="flex max-w-2xl flex-col gap-6">
        <h1 className="text-[28px] font-light tracking-[-0.02em] text-[#061b31]">About ToolsCave</h1>
        <div className="flex flex-col gap-4 text-[15px] leading-[22.4px] text-[#50617a]">
          <p>
            ToolsCave is a collection of free, fast, browser-based utility tools. We
            built it for one reason: everyday tasks like converting files, generating
            QR codes, or compressing images should not require an account, a signup,
            or uploading your data somewhere else.
          </p>
          <p>
            Everything runs in your browser. Your text, images, and files are
            processed locally on your device and never leave it.
          </p>
          <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">What we believe</h2>
          <p>
            No signups, no uploads, no paywalls. If a tool can run in the browser, it
            should — that keeps your data private and the tools fast.
          </p>
        </div>
      </div>
    </div>
  )
}