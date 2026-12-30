import type { Metadata } from "next";
import { MineralCard } from "@/components/mineral-card";
import { StaggerGroup, StaggerItem } from "@/components/motion";
import { SectionCta } from "@/components/section-cta";
import { getPublishedMinerals } from "@/lib/minerals";

export const metadata: Metadata = {
  title: "Minerals",
  description:
    "Explore East African minerals sourced by BAJUDAH AFRICA: gold, copper cathode, copper concentrate, copper wire scrap, tanzanite, diamond and ruby. Request a quote for international supply.",
};

export default async function MineralsPage() {
  const minerals = await getPublishedMinerals();

  return (
    <>
      <section
        className="relative overflow-hidden bg-navy pb-10 pt-28 sm:pb-12 sm:pt-32"
        aria-labelledby="minerals-hero-title"
      >
        <div
          className="ba-hero-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="ba-container relative">
          <h1
            id="minerals-hero-title"
            className="text-balance text-center text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white"
          >
            Available <span className="text-gold">minerals.</span>
          </h1>
        </div>
      </section>

      <section
        className="ba-container py-12 sm:py-16 lg:py-20"
        aria-label="Mineral catalogue"
      >
        <StaggerGroup
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.07}
        >
          {minerals.map((mineral) => (
            <StaggerItem key={mineral.slug} className="h-full">
              <MineralCard mineral={mineral} uniform />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <SectionCta
        title="Need a specific mineral?"
        description="Tell us which mineral, quantity and unit you need. We will follow up to discuss your requirement and next steps."
      />
    </>
  );
}
