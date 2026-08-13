import Link from "@/components/page-transition";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-[#e5edf5] bg-[#f8fafd]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-xs flex-col gap-3">
          <Logo showName iconClassName="size-20" />
          <p className="text-sm leading-relaxed text-[#50617a]">
            Free, fast, browser-based utility tools for everyday tasks. No
            signup, no uploads — your data never leaves your device.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div className="flex flex-col gap-2.5">
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#64748d]">
              Explore
            </p>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#64748d]">
              Categories
            </p>
            <Link
              href="/tools?category=text"
              className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
            >
              Text Tools
            </Link>
            <Link
              href="/tools?category=image"
              className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
            >
              Image Tools
            </Link>
            <Link
              href="/tools?category=file-data"
              className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
            >
              File &amp; Data Tools
            </Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#64748d]">
              Company
            </p>
            <Link
              href="/about"
              className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
            >
              About
            </Link>
            {/* <Link
              href="/contact"
              className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
            >
              Contact
            </Link> */}
            <Link
              href="/request-tool"
              className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
            >
              Request a Tool
            </Link>
            <Link
              href="/privacy"
              className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-[#50617a] transition-colors hover:text-[#061b31]"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-[#e5edf5]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs text-[#64748d]">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-[#64748d]">
            Privacy-first: all tools process data locally in your browser.
          </p>
        </div>
      </div>
    </footer>
  );
}
