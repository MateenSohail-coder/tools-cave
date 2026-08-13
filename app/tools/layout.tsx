import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import ReqCta from "@/components/layout/reqCta";
import { Separator } from "@/components/ui/separator";

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <Providers>{children}</Providers>
        </div>
      </main>
      <Separator />
      <ReqCta />
      <Footer />
    </>
  );
}
