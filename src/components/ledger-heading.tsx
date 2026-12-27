"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/components/motion";

export function LedgerHeading({
  id,
  label,
  title,
  description,
  dark = false,
  align = "left",
  stacked = false,
  as: Tag = "h2",
  className,
}: {
  id?: string;
  label?: string;
  title: ReactNode;
  description?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  /** Keep title and description stacked when the heading sits in a narrow column */
  stacked?: boolean;
  as?: "h2" | "h3";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const centered = align === "center";

  return (
    <div className={cn(centered && "mx-auto text-center", className)}>
      {label && (
        <div className="flex items-center gap-4">
          <span
            className={cn(
              "shrink-0 text-[11px] font-medium uppercase tracking-[0.22em]",
              dark ? "text-gold" : "text-teal"
            )}
          >
            {label}
          </span>
          <motion.span
            aria-hidden="true"
            className={cn(
              "h-px flex-1 origin-left",
              dark ? "bg-white/15" : "bg-line"
            )}
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={reduce ? undefined : { scaleX: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
          />
        </div>
      )}

      <div
        className={cn(
          "grid gap-4",
          label && "mt-5",
          !centered &&
            !stacked &&
            description &&
            "lg:grid-cols-[1.12fr_0.88fr] lg:items-end lg:gap-12"
        )}
      >
        <Tag
          id={id}
          className={cn(
            "text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em]",
            dark ? "text-white" : "text-navy"
          )}
        >
          {title}
        </Tag>
        {description && (
          <p
            className={cn(
              "text-base leading-[1.68]",
              dark ? "text-white/70" : "text-muted",
              centered ? "mx-auto max-w-2xl" : "max-w-xl"
            )}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
