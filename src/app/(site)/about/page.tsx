import type { Metadata } from "next";
import Image from "next/image";
import { LedgerHeading } from "@/components/ledger-heading";
import {
  ImageReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion";
import { ProcessJourney } from "@/components/process-journey";
import { SectionCta } from "@/components/section-cta";
import { ABOUT_PRINCIPLES, COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "BAJUDAH AFRICA sources minerals from independent miners and traders across East Africa and connects supply with international buyers from offices in Nairobi, Kenya and Dar es Salaam, Tanzania.",
};

const FACTS = [
  {
    label: "Kenya office",
    value: COMPANY.address.full,
  },
  {
    label: "Tanzania office",
    value: COMPANY.tanzania.address.full,
  },
  {
    label: "Focus",
    value: "International mineral trading and supply",
  },
];

export default function AboutPage() {
  return (
    <>
      <h1 className="sr-only">About BAJUDAH AFRICA</h1>

      <section
        className="ba-container pb-14 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
        aria-labelledby="who-heading"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-16">
          <div>
            <ImageReveal className="relative overflow-hidden rounded-[16px] border border-line sm:rounded-[20px]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/site/mine-artisanal.webp"
                  alt="Artisanal miners working on a rocky hillside at an East African mine site"
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>

          <div>
            <Reveal>
              <LedgerHeading
                id="who-heading"
                stacked
                label="Who we are"
                title={
                  <>
                    A trading company built on{" "}
                    <span className="text-teal">clear communication.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-5 space-y-4 text-base leading-[1.78] text-muted">
              <p>
                BAJUDAH AFRICA is an international mineral trading and supply
                company with offices in Nairobi, Kenya and Dar es Salaam,
                Tanzania.
              </p>
              <p>
                We source minerals from independent miners and traders across
                East Africa and connect that supply with international buyers,
                wholesalers and trading partners.
              </p>
              <p>
                Our focus is simple: present clear mineral information, take
                structured enquiries, and follow up directly with each buyer.
              </p>
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20 lg:py-24" aria-labelledby="model-heading">
        <div className="ba-container">
          <LedgerHeading
            id="model-heading"
            stacked
            label="Trading model"
            title={
              <>
                From regional supply to{" "}
                <span className="text-teal">international buyers.</span>
              </>
            }
            description="We connect East African supply with buyers worldwide."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
            <div className="space-y-4 text-base leading-[1.78] text-muted">
              <p>
                We work with independent miners and traders across East Africa.
                Through these relationships, we present available mineral
                information to interested buyers.
              </p>
              <p>
                Buyers submit their mineral and quantity requirements through
                our enquiry form.                 We then follow up to discuss the enquiry and
                next steps directly.
              </p>
            </div>
            </Reveal>

            <Reveal delay={0.1}>
            <dl className="divide-y divide-line self-start rounded-[16px] border border-line bg-white px-6 sm:px-7">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-1.5 py-4 sm:grid-cols-[130px_1fr] sm:gap-5"
                >
                  <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-teal">
                    {fact.label}
                  </dt>
                  <dd className="text-sm leading-[1.65] text-navy">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 lg:py-24" aria-labelledby="process-heading">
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

      <section className="bg-navy py-14 text-white sm:py-20 lg:py-24" aria-labelledby="principles-heading">
        <div className="ba-container">
          <LedgerHeading
            id="principles-heading"
            dark
            stacked
            label="What guides us"
            title={
              <>
                Clarity, communication,{" "}
                <span className="text-gold">privacy.</span>
              </>
            }
            description="How we handle every buyer enquiry."
          />

          <StaggerGroup
            className="mt-10 grid gap-px overflow-hidden rounded-[16px] border border-white/10 bg-white/10 md:grid-cols-3"
            stagger={0.08}
          >
            {ABOUT_PRINCIPLES.map((principle) => (
              <StaggerItem
                key={principle.index}
                className="h-full bg-navy p-6 sm:p-8"
              >
                <span className="tabular text-xs font-medium tracking-[0.2em] text-gold">
                  {principle.index}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-white">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.72] text-white/70">
                  {principle.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <SectionCta title="Work with BAJUDAH AFRICA." />
    </>
  );
}
