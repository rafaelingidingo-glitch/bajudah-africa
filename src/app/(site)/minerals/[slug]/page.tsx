import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ActionLink } from "@/components/action-link";
import {
  ImageReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion";
import { MineralCard } from "@/components/mineral-card";
import { getMineralBySlug, getPublishedMinerals } from "@/lib/minerals";
import { quoteHref } from "@/lib/site-data";

export async function generateStaticParams() {
  const minerals = await getPublishedMinerals();
  return minerals.map((mineral) => ({ slug: mineral.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mineral = await getMineralBySlug(slug);

  if (!mineral) {
    return { title: "Mineral not found" };
  }

  return {
    title: {
      absolute: mineral.seoTitle || `${mineral.name} — BAJUDAH AFRICA`,
    },
    description: mineral.seoDescription || mineral.shortDescription,
    openGraph: {
      title: mineral.seoTitle || `${mineral.name} — BAJUDAH AFRICA`,
      description: mineral.seoDescription || mineral.shortDescription,
      images: [{ url: mineral.image, alt: mineral.imageAlt }],
    },
  };
}

export default async function MineralDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mineral = await getMineralBySlug(slug);

  if (!mineral) {
    notFound();
  }

  const all = await getPublishedMinerals();
  const related = all.filter((item) => item.slug !== mineral.slug).slice(0, 3);
  const paragraphs = mineral.fullDescription
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-12 pt-28 sm:pb-16 sm:pt-32">
        <div className="ba-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="ba-container relative">
          <Link
            href="/minerals"
            className="inline-flex min-h-10 items-center gap-2 rounded-full text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All minerals
          </Link>

          <div className="mt-5 flex flex-col gap-5 sm:mt-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <h1 className="text-[clamp(2.4rem,5.5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
                {mineral.name}
              </h1>
            </div>
            <p className="max-w-md text-base leading-[1.68] text-gold">
              {mineral.shortDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="ba-container py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ImageReveal className="overflow-hidden rounded-[16px] border border-line sm:rounded-[20px]">
              <div className="relative aspect-[4/5] w-full bg-navy/5">
                <Image
                  src={mineral.image}
                  alt={mineral.imageAlt || `${mineral.name} mineral specimen`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 580px, 92vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>

            {mineral.gallery.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {mineral.gallery.map((item) => (
                  <figure
                    key={item.image}
                    className="overflow-hidden rounded-[12px] border border-line bg-white"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy/5">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 1024px) 280px, 45vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-3 py-2.5 text-xs font-medium leading-snug text-navy">
                      {item.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>

          <div>
            <Reveal>
            <div className="flex items-center gap-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-teal">
                Overview
              </span>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>

            <h2 className="mt-5 text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-navy">
              About {mineral.name.toLowerCase()}.
            </h2>
            </Reveal>

            <Reveal delay={0.08}>
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="mt-4 text-base leading-[1.78] text-muted"
              >
                {paragraph}
              </p>
            ))}
            </Reveal>

            <Reveal delay={0.16}>
            <div className="mt-9">
              <h3 className="text-sm font-semibold text-navy">
                Enquiry details
              </h3>
              <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
                <div className="flex items-center justify-between gap-6 py-3.5">
                  <dt className="text-muted">Mineral</dt>
                  <dd className="text-right font-medium text-navy">
                    {mineral.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-6 py-3.5">
                  <dt className="text-muted">Availability</dt>
                  <dd className="text-right font-medium text-navy">
                    Confirmed on enquiry
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-6 py-3.5">
                  <dt className="text-muted">Pricing</dt>
                  <dd className="text-right font-medium text-navy">
                    Provided by quotation
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-6 py-3.5">
                  <dt className="text-muted">Supply</dt>
                  <dd className="text-right font-medium text-navy">
                    Sourced across East Africa
                  </dd>
                </div>
                {mineral.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-6 py-3.5"
                  >
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="text-right font-medium text-navy">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            </Reveal>

            <Reveal delay={0.24}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ActionLink href={quoteHref(mineral.slug)}>
                Request a Quote
              </ActionLink>
              <ActionLink
                href="/minerals"
                variant="secondaryLight"
                withArrow={false}
              >
                Browse all minerals
              </ActionLink>
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mist py-14 sm:py-20" aria-labelledby="related-heading">
          <div className="ba-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-teal">
                  More minerals
                </p>
                <h2
                  id="related-heading"
                  className="mt-2 text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-navy"
                >
                  Related minerals.
                </h2>
              </div>
              <ActionLink
                href="/minerals"
                variant="secondaryLight"
                className="self-start sm:self-auto"
              >
                View all minerals
              </ActionLink>
            </div>

            <StaggerGroup
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              stagger={0.07}
            >
              {related.map((item) => (
                <StaggerItem key={item.slug} className="h-full">
                  <MineralCard mineral={item} uniform />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}
    </>
  );
}
