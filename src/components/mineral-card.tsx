import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { MineralView } from "@/lib/minerals";
import { quoteHref } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function MineralCard({
  mineral,
  feature = false,
  uniform = false,
}: {
  mineral: MineralView;
  /** Larger asymmetric card used for the first two minerals on the homepage */
  feature?: boolean;
  /** Consistent 4:3 image crop used on the catalogue grid */
  uniform?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card focus-within:-translate-y-1 focus-within:shadow-card sm:rounded-[16px]"
      )}
    >
      <Link
        href={`/minerals/${mineral.slug}`}
        aria-label={`View ${mineral.name} details`}
        className="relative block overflow-hidden bg-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
      >
        <div
          className={cn(
            "relative w-full",
            uniform
              ? "aspect-[4/3]"
              : feature
                ? "aspect-[4/3] sm:aspect-[16/11]"
                : "aspect-[4/3] sm:aspect-[4/5]"
          )}
        >
          <Image
            src={mineral.image}
            alt={mineral.imageAlt || `${mineral.name} mineral specimen`}
            fill
            sizes={
              feature
                ? "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 92vw"
                : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 92vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-5 xl:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[1.35rem] font-semibold leading-tight tracking-[-0.01em] text-navy">
            <Link
              href={`/minerals/${mineral.slug}`}
              className="rounded-sm transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {mineral.name}
            </Link>
          </h3>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-teal transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-[1.65] text-muted">
          {mineral.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line pt-4 sm:flex-nowrap sm:gap-x-1.5">
          <Link
            href={`/minerals/${mineral.slug}`}
            className="group/link inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-teal transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            View details
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            href={quoteHref(mineral.slug)}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-3.5 text-xs font-medium leading-none text-navy transition-all duration-200 hover:bg-gold-soft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 xl:px-4"
          >
            Request a Quote
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
