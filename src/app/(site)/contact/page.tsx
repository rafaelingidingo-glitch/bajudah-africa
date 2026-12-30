import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion";
import { getPublishedMinerals } from "@/lib/minerals";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact BAJUDAH AFRICA in Nairobi, Kenya or Dar es Salaam, Tanzania, or request a quote for East African gold, copper, tanzanite, diamond and ruby.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ mineral?: string | string[]; type?: string | string[] }>;
}) {
  const params = await searchParams;
  const minerals = await getPublishedMinerals();
  const mineralParam = Array.isArray(params.mineral)
    ? params.mineral[0]
    : params.mineral;
  const typeParam = Array.isArray(params.type) ? params.type[0] : params.type;

  const initialType = typeParam === "general" ? "general" : "quote";
  const initialMineral =
    mineralParam &&
    (mineralParam === "multiple" ||
      minerals.some((mineral) => mineral.slug === mineralParam))
      ? mineralParam
      : "gold";

  return (
    <>
      <h1 className="sr-only">Contact BAJUDAH AFRICA</h1>

      <section
        id="quote"
        className="ba-container scroll-mt-24 pb-12 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36"
        aria-label="Contact and quote request"
      >
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <aside className="order-2 space-y-5 lg:order-1" aria-label="Contact details">
            <Reveal>
            <div className="rounded-[18px] bg-navy p-6 text-white sm:p-7">
              <h2 className="text-[clamp(1.5rem,2.4vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em]">
                Talk to BAJUDAH AFRICA.
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] text-white/70">
                Reach our team directly by phone or email, or use the enquiry
                form to request a quote.
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                      Kenya office
                    </span>
                    <address className="mt-1 not-italic leading-[1.7] text-white/80">
                      {COMPANY.address.line1}
                      <br />
                      {COMPANY.address.line2}
                      <br />
                      {COMPANY.address.city}, {COMPANY.address.country}
                    </address>
                    <a
                      href={`tel:${COMPANY.phoneRaw}`}
                      className="mt-1 inline-flex min-h-10 items-center font-medium text-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <Phone
                        className="mr-2 h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      {COMPANY.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                      Tanzania office
                    </span>
                    <address className="mt-1 not-italic leading-[1.7] text-white/80">
                      {COMPANY.tanzania.address.line1}
                      <br />
                      {COMPANY.tanzania.address.line2}
                      <br />
                      {COMPANY.tanzania.address.city}, {COMPANY.tanzania.address.country}
                    </address>
                    <a
                      href={`tel:${COMPANY.tanzania.phoneRaw}`}
                      className="mt-1 inline-flex min-h-10 items-center font-medium text-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <Phone
                        className="mr-2 h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      {COMPANY.tanzania.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/50">
                      Email
                    </span>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="mt-1 inline-flex min-h-10 items-center break-all font-medium text-white transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            </Reveal>

            <Reveal delay={0.1}>
            <div className="rounded-[18px] border border-line bg-white p-6 sm:p-7">
              <h2 className="text-sm font-semibold text-navy">
                What happens next?
              </h2>
              <ol className="mt-4 space-y-4 text-sm leading-[1.7] text-muted">
                <li className="flex gap-3">
                  <span className="tabular shrink-0 text-xs font-medium text-gold">
                    01
                  </span>
                  <span>
                    Tell us the mineral, quantity and unit you need, or send a
                    general enquiry.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="tabular shrink-0 text-xs font-medium text-gold">
                    02
                  </span>
                  <span>
                    We review your enquiry and follow up by email or phone.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="tabular shrink-0 text-xs font-medium text-gold">
                    03
                  </span>
                  <span>
                    We discuss specifications, availability and next steps
                    with you directly.
                  </span>
                </li>
              </ol>
            </div>
            </Reveal>
          </aside>

          <div className="order-1 lg:order-2">
            <ContactForm
              minerals={minerals.map((mineral) => ({
                slug: mineral.slug,
                name: mineral.name,
              }))}
              initialType={initialType}
              initialMineral={initialMineral}
            />
          </div>
        </div>
      </section>
    </>
  );
}
