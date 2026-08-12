import { HeroSection } from "@/components/home/hero-section";
import { Marquee } from "@/components/home/marquee";
import { CategorySection } from "@/components/home/category-section";
import { FadeIn } from "@/components/home/fade-in";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { TOOLS_REGISTRY } from "@/lib/tools-registry";
import { Separator } from "@/components/ui/separator";
import ReqCta from "@/components/layout/reqCta";
export default function Home() {
  const categories = ["text", "image", "file-data"] as const;

  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <Marquee />

        <section className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 py-14 sm:px-6 lg:py-20">
          <FadeIn className="flex flex-col gap-2">
            <h2 className="text-[26px] font-light leading-[29px] tracking-[-0.26px] text-[#061b31]">
              Browse by category
            </h2>
            <p className="text-[15px] text-[#50617a]">
              Every tool is free, fast and works without an account.
            </p>
          </FadeIn>

          {categories.map((category, index) => (
            <FadeIn key={category} delay={index * 0.05}>
              <CategorySection
                category={category}
                tools={TOOLS_REGISTRY.filter((t) => t.category === category)}
              />
            </FadeIn>
          ))}
        </section>

        <Separator className="bg-[#e5edf5]" />
        <ReqCta />
      </main>
      <Footer />
    </>
  );
}
