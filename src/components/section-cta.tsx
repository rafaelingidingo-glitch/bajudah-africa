import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/motion";
import { quoteHref } from "@/lib/site-data";

export function SectionCta({
  title = "Discuss your mineral requirements.",
  description = "Tell us which mineral, quantity and unit you need. We will follow up to discuss your enquiry and next steps.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="ba-container py-16 sm:py-20" aria-labelledby="cta-heading">
      <div className="relative overflow-hidden rounded-[20px] border border-white/10 bg-navy px-6 py-14 text-center sm:px-12 sm:py-16">
        <div className="ba-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-2xl">
          <Reveal>
            <h2
              id="cta-heading"
              className="text-balance text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white"
            >
              {title}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-xl text-base leading-[1.68] text-white/70">
              {description}
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-7 flex justify-center">
              <ActionLink href={quoteHref()} variant="primary">
                Request a Quote
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
