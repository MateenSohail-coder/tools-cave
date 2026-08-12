"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { PageTransition } from "@/components/page-transition";
import { Separator } from "@/components/ui/separator";
import ReqCta from "@/components/layout/reqCta";

export default function StaticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <Providers>
            <PageTransition>{children}</PageTransition>
          </Providers>
        </div>
      </main>
      <Separator />

      {/* Only render ReqCta if the URL is NOT /request-tool */}
      {pathname !== "/request-tool" && <ReqCta />}

      <Footer />
    </>
  );
}
