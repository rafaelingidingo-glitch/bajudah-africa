import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { COMPANY, NAV_LINKS, quoteHref } from "@/lib/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="h-px w-full bg-gold/70" aria-hidden="true" />
      <div className="ba-container py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.65fr_1fr_1.2fr] lg:gap-10">
          <div>
            <Logo variant="dark" className="h-9" />
            <p className="mt-4 max-w-xs text-sm leading-[1.7] text-white/70">
              {COMPANY.description}
            </p>
            <Link
              href={quoteHref()}
              className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Request a Quote
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
              Explore
            </h2>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-sm text-white/70 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
                    Kenya office
                  </span>
                  <address className="mt-1 not-italic leading-[1.65]">
                    {COMPANY.address.line1}
                    <br />
                    {COMPANY.address.line2}
                    <br />
                    {COMPANY.address.city}, {COMPANY.address.country}
                  </address>
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="mt-1 inline-flex min-h-10 items-center gap-3 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    {COMPANY.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
                    Tanzania office
                  </span>
                  <address className="mt-1 not-italic leading-[1.65]">
                    {COMPANY.tanzania.address.line1}
                    <br />
                    {COMPANY.tanzania.address.line2}
                    <br />
                    {COMPANY.tanzania.address.city}, {COMPANY.tanzania.address.country}
                  </address>
                  <a
                    href={`tel:${COMPANY.tanzania.phoneRaw}`}
                    className="mt-1 inline-flex min-h-10 items-center gap-3 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    {COMPANY.tanzania.phone}
                  </a>
                </div>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex min-h-10 items-center gap-3 break-all transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
              Newsletter
            </h2>
            <p className="mt-4 text-sm leading-[1.65] text-white/70">
              Occasional updates from BAJUDAH AFRICA, sent to your inbox.
            </p>
            <NewsletterForm variant="dark" className="mt-4" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} BAJUDAH AFRICA. All rights reserved.</p>
          <p>
            {COMPANY.address.city}, {COMPANY.address.country} ·{" "}
            {COMPANY.tanzania.address.city}, {COMPANY.tanzania.address.country}
          </p>
          <p>
            Website developed by{" "}
            <a
              href="https://www.rwextech.co.tz/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              rwextech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
