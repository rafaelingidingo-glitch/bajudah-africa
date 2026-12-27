import Image from "next/image";
import { Hero } from "@/components/site/hero";
import { LedgerHeading } from "@/components/ledger-heading";
import { MineralCard } from "@/components/mineral-card";
import {
  ImageReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProcessJourney } from "@/components/process-journey";
import { SectionCta } from "@/components/section-cta";
import { ActionLink } from "@/components/action-link";
import { getPublishedMinerals } from "@/lib/minerals";
import { WHY_POINTS } from "@/lib/site-data";

export default async function HomePage() {
  const minerals = await getPublishedMinerals();

  return (
    <>
      <Hero />

      {/* 02 — Available minerals */}
      <section
        id="minerals"
        className="scroll-mt-24 py-16 sm:py-24 lg:py-28"
        aria-labelledby="minerals-heading"
      >
        <div className="ba-container">
          <LedgerHeading
            id="minerals-heading"
            title={
              <>
                Available <span className="text-teal">minerals.</span>
              </>
            }
          />

          <StaggerGroup
            className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-12"
            stagger={0.07}
          >
            {minerals.map((mineral, index) => {
              const feature = index < 2;
              return (
                <StaggerItem
                  key={mineral.slug}
                  className={
                    feature
                      ? "h-full lg:col-span-6"
                      : "h-full lg:col-span-4"
                  }
                >
                  <MineralCard mineral={mineral} feature={feature} />
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          <div className="mt-6 flex justify-start sm:justify-end">
            <ActionLink href="/minerals" variant="secondaryLight">
              View all minerals
            </ActionLink>
          </div>
        </div>
      </section>

      {/* 03 — About BAJUDAH AFRICA */}
      <section
        className="bg-mist py-16 sm:py-24 lg:py-28"
        aria-labelledby="about-heading"
      >
        <div className="ba-container grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <ImageReveal className="relative overflow-hidden rounded-[16px] border border-line sm:rounded-[20px]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/site/about-sourcing.webp"
                  alt="A mineral trader inspecting rough stones with a loupe at a wooden sorting table"
                  fill
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>

          <div>
            <LedgerHeading
              id="about-heading"
              stacked
              label="Who we are"
              title={
                <>
                  An East African{" "}
                  <span className="text-teal">mineral trading company.</span>
                </>
              }
              description="BAJUDAH AFRICA sources minerals from independent miners and traders across East Africa and connects supply with international buyers."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-[1.72] text-muted">
                Our work is built around clear information and direct
                communication. Buyers tell us what they need, and we follow up
                on each enquiry. Pricing and availability are discussed
                privately.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-7">
                <ActionLink href="/about" variant="navy">
                  About BAJUDAH AFRICA
                </ActionLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 — How we work */}
      <section
        className="py-16 sm:py-24 lg:py-28"
        aria-labelledby="process-heading"
      >
        <div className="ba-container">
          <LedgerHeading
            id="process-heading"
            title={
              <>
                How we <span className="text-teal">work.</span>
              </>
            }
          />

          <ProcessJourney />
        </div>
      </section>

      {/* 05 — Why work with us */}
      <section
        className="bg-navy py-16 text-white sm:py-24 lg:py-28"
        aria-labelledby="why-heading"
      >
        <div className="ba-container">
          <LedgerHeading
            id="why-heading"
            dark
            stacked
            title={
              <>
                Why Choose <span className="text-gold">Us.</span>
              </>
            }
            description="What buyers can expect when they enquire with us."
          />

          <StaggerGroup
            className="mt-10 grid gap-px overflow-hidden rounded-[16px] border border-white/10 bg-white/10 sm:mt-12 sm:grid-cols-2"
            stagger={0.07}
          >
            {WHY_POINTS.map((point) => (
              <StaggerItem
                key={point.index}
                className="h-full bg-navy p-6 sm:p-8"
              >
                <span className="tabular text-xs font-medium tracking-[0.2em] text-gold">
                  {point.index}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-white">
                  {point.title}
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-[1.72] text-white/70">
                  {point.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 07 — Buyer enquiry CTA */}
      <SectionCta />

      {/* 08 — Newsletter */}
      <section
        className="pb-16 sm:pb-24"
        aria-labelledby="newsletter-heading"
      >
        <div className="ba-container">
          <div className="grid gap-8 border-y border-line py-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16 lg:py-12">
            <div>
              <Reveal>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-teal">
                  Newsletter
                </p>
                <h2
                  id="newsletter-heading"
                  className="mt-3 text-balance text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-navy"
                >
                  Stay in touch with BAJUDAH AFRICA.
                </h2>
              </Reveal>
            </div>
            <NewsletterForm variant="light" />
          </div>
        </div>
      </section>
    </>
  );
}
