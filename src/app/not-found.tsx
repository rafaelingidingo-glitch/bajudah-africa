import Link from "next/link";
import { Logo } from "@/components/logo";
import { FloatingNav } from "@/components/site/floating-nav";
import { Footer } from "@/components/site/footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <FloatingNav />
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-navy px-5 pb-20 pt-36 text-center text-white">
        <div className="ba-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <Link
            href="/"
            aria-label="BAJUDAH AFRICA — Home"
            className="inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Logo variant="dark" className="h-10" priority />
          </Link>
          <p className="mt-10 text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
            Page not found
          </p>
          <h1 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            This page is not available.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-[1.65] text-white/70">
            The page may have moved or the address may be incorrect. Explore
            our minerals or return to the homepage.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-medium text-navy transition-colors hover:bg-gold-soft"
            >
              Back to home
            </Link>
            <Link
              href="/minerals"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Explore minerals
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
