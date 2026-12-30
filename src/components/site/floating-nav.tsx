"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { COMPANY, NAV_LINKS, quoteHref } from "@/lib/site-data";
import { Logo } from "@/components/logo";
import { EASE_OUT } from "@/components/motion";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function FloatingNav() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const first = panelRef.current?.querySelector<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      first?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const items = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        ) ?? []
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <nav
        aria-label="Primary"
        className={cn(
          "relative mx-auto flex w-full max-w-[1160px] items-center justify-between gap-2 rounded-full border border-white/10 bg-navy/95 pl-4 pr-2 backdrop-blur-md transition-all duration-300 supports-[backdrop-filter]:bg-navy/90",
          scrolled
            ? "py-1.5 shadow-[0_12px_40px_rgba(15,28,56,0.28)]"
            : "py-2 shadow-[0_8px_30px_rgba(15,28,56,0.18)]"
        )}
      >
        <Link
          href="/"
          aria-label="BAJUDAH AFRICA — Home"
          className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
        >
          <Logo variant="dark" className="h-7 sm:h-8" priority />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                    active
                      ? "text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 320, damping: 30 }
                      }
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href={quoteHref()}
            aria-label="Request a Quote"
            className="group inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-gold px-3.5 py-2 text-xs font-medium leading-none text-navy transition-all duration-200 hover:bg-gold-soft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Request a Quote</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={reduce ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }}
            className="admin-scroll fixed inset-0 z-[70] overflow-y-auto bg-navy text-white lg:hidden"
          >
            <div className="ba-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="ba-container relative flex min-h-full flex-col pb-10 pt-5">
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  aria-label="BAJUDAH AFRICA — Home"
                  className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Logo variant="dark" className="h-8" />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-12">
                <ul>
                  {NAV_LINKS.map((link) => {
                    const active = isActive(pathname, link.href);
                    return (
                      <li key={link.href} className="border-b border-white/10">
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className="flex min-h-[68px] items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          <span
                            className={cn(
                              "text-[1.7rem] font-semibold leading-none tracking-[-0.02em]",
                              active ? "text-white" : "text-white/80"
                            )}
                          >
                            {link.label}
                          </span>
                          <ArrowUpRight
                            className={cn(
                              "h-5 w-5",
                              active ? "text-gold" : "text-white/40"
                            )}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-10 space-y-5 text-sm text-white/70">
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
                    Kenya office
                  </span>
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="mt-1 flex min-h-11 items-center gap-3 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                    {COMPANY.phone}
                  </a>
                  <p className="leading-relaxed">{COMPANY.address.full}</p>
                </div>
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
                    Tanzania office
                  </span>
                  <a
                    href={`tel:${COMPANY.tanzania.phoneRaw}`}
                    className="mt-1 flex min-h-11 items-center gap-3 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                    {COMPANY.tanzania.phone}
                  </a>
                  <p className="leading-relaxed">
                    {COMPANY.tanzania.address.full}
                  </p>
                </div>
              </div>

              <div className="mt-auto pt-10">
                <Link
                  href={quoteHref()}
                  onClick={() => setOpen(false)}
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 text-[0.9375rem] font-medium leading-none text-navy transition-all duration-200 hover:bg-gold-soft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                >
                  Request a Quote
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
