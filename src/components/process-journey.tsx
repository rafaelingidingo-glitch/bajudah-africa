"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { EASE_OUT } from "@/components/motion";
import { HOW_WE_WORK } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const STEPS = HOW_WE_WORK;
const LAST = STEPS.length - 1;

/** Decorative signal mark for each stage. Each one has its own hover/active micro-interaction. */
function StageGlyph({ step, active }: { step: number; active: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-active={active ? "true" : "false"}
      className={cn(
        "ba-process-glyph flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-white transition-all duration-500 sm:h-11 sm:w-11",
        active
          ? "border-gold/60 text-navy shadow-[0_6px_18px_rgba(15,28,56,0.07)]"
          : "border-line text-navy/55 group-hover:border-gold/50 group-hover:text-navy"
      )}
    >
      {step === 0 && (
        <svg
          viewBox="0 0 24 24"
          className="h-[22px] w-[22px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path className="ba-glyph-strata-1" d="M4.5 16.5h15" />
          <path className="ba-glyph-strata-2" d="M7 12h10" />
          <path className="ba-glyph-strata-3" d="M10 7.5h4" />
          <circle cx="12" cy="20" r="1.1" fill="#fa932c" stroke="none" />
        </svg>
      )}

      {step === 1 && (
        <svg
          viewBox="0 0 24 24"
          className="h-[22px] w-[22px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <circle
            className="ba-glyph-node-l"
            cx="5"
            cy="12"
            r="1.8"
            fill="currentColor"
            stroke="none"
          />
          <circle
            className="ba-glyph-node-r"
            cx="19"
            cy="12"
            r="1.8"
            fill="currentColor"
            stroke="none"
          />
          <path className="ba-glyph-bridge" d="M7 12h10" stroke="#fa932c" />
        </svg>
      )}

      {step === 2 && (
        <svg
          viewBox="0 0 24 24"
          className="h-[22px] w-[22px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path className="ba-glyph-line ba-glyph-line-1" d="M5 7h14" />
          <path className="ba-glyph-line ba-glyph-line-2" d="M5 11.5h9" />
          <path className="ba-glyph-line ba-glyph-line-3" d="M5 16h5" />
          <path
            className="ba-glyph-send"
            d="M13.5 16h5M18.5 16l-2.2-2.2M18.5 16l-2.2 2.2"
            stroke="#fa932c"
          />
        </svg>
      )}

      {step === 3 && (
        <svg
          viewBox="0 0 24 24"
          className="h-[22px] w-[22px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="ba-glyph-frame"
            d="M5 8.5V5h3.5M19 8.5V5h-3.5M5 15.5V19h3.5M19 15.5V19h-3.5"
          />
          <circle
            className="ba-glyph-core"
            cx="12"
            cy="12"
            r="2"
            fill="#fa932c"
            stroke="none"
          />
        </svg>
      )}
    </span>
  );
}

function ProcessNode({
  reached,
  active,
  reduce,
  className,
}: {
  reached: boolean;
  active: boolean;
  reduce: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative flex h-7 w-7 items-center justify-center rounded-full border bg-white transition-colors duration-500",
        reached ? "border-gold/70" : "border-navy/15",
        className
      )}
    >
      {active && !reduce && (
        <span className="ba-process-pulse pointer-events-none absolute inset-0 rounded-full border border-gold/70" />
      )}
      <span
        className={cn(
          "relative h-2 w-2 rounded-full transition-all duration-500",
          reached ? "scale-100 bg-gold" : "scale-[0.7] bg-navy/20"
        )}
      />
    </span>
  );
}

/** Vertical gold draw between two mobile nodes. */
function MobileConnector({
  progress,
  index,
  reduce,
}: {
  progress: MotionValue<number>;
  index: number;
  reduce: boolean;
}) {
  const fill = useTransform(progress, (value) =>
    Math.max(0, Math.min(1, value * STEPS.length - index))
  );

  return (
    <span
      aria-hidden="true"
      className="absolute left-[13.5px] top-[23px] h-full w-px bg-navy/10"
    >
      <motion.span
        className="block h-full w-full origin-top bg-gradient-to-b from-gold/70 to-gold"
        style={{ scaleY: reduce ? 1 : fill }}
      />
    </span>
  );
}

export function ProcessJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() === true;
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 55%"],
  });

  // The line reaches nodes 2, 3 and 4 as the active stage changes.
  const rawLine = useTransform(scrollYProgress, (value) =>
    Math.min(1, Math.max(0, (value * STEPS.length) / LAST))
  );
  const lineScale = useSpring(rawLine, {
    stiffness: 110,
    damping: 28,
    mass: 0.35,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      LAST,
      Math.max(0, Math.floor(value * STEPS.length))
    );
    setActive((current) => (current === next ? current : next));
  });

  useEffect(() => {
    const value = scrollYProgress.get();
    setActive(
      Math.min(LAST, Math.max(0, Math.floor(value * STEPS.length)))
    );
  }, [scrollYProgress]);

  return (
    <div ref={ref} className="relative mt-10 sm:mt-12">
      {/* Desktop horizontal journey */}
      <div className="hidden lg:block">
        <div className="relative h-7" aria-hidden="true">
          <div className="absolute left-0 right-[25%] top-1/2 h-px -translate-y-1/2 bg-navy/10" />
          <div className="absolute left-0 right-[25%] top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full">
            <motion.span
              className="block h-full w-full origin-left rounded-full bg-gradient-to-r from-gold/70 via-gold to-gold-soft"
              style={{ scaleX: reduce ? 1 : lineScale }}
            />
          </div>

          <div className="grid h-full grid-cols-4">
            {STEPS.map((step, index) => {
              const reached = reduce || active >= index;
              const isActive = active === index;
              return (
                <div key={step.index} className="relative h-full">
                  <ProcessNode
                    reached={reached}
                    active={isActive}
                    reduce={reduce}
                    className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <ol className="mt-8 grid grid-cols-4">
          {STEPS.map((step, index) => {
            const isActive = active === index;
            const reached = reduce || active >= index;

            return (
              <motion.li
                key={step.index}
                data-reveal
                data-active={isActive ? "true" : "false"}
                className={cn(
                  "group relative pr-6 xl:pr-10",
                  index % 2 === 1 && "pt-10"
                )}
                initial={reduce ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: EASE_OUT,
                }}
              >
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-4">
                    <motion.span
                      initial={false}
                      animate={
                        reduce
                          ? undefined
                          : {
                              y: isActive ? 0 : 5,
                              opacity: isActive ? 1 : 0.9,
                            }
                      }
                      transition={{ duration: 0.55, ease: EASE_OUT }}
                      className={cn(
                        "block select-none text-[clamp(4rem,5.4vw,5.25rem)] font-semibold leading-[0.82] tracking-[-0.06em] transition-colors duration-500",
                        isActive
                          ? "text-gold"
                          : reached
                            ? "text-navy/30"
                            : "text-navy/[0.12] group-hover:text-navy/25"
                      )}
                    >
                      {step.index}
                    </motion.span>
                    <StageGlyph step={index} active={isActive} />
                  </div>

                  <div className="mt-7 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-px shrink-0 transition-all duration-500",
                        isActive
                          ? "w-9 bg-gold"
                          : reached
                            ? "w-6 bg-gold/45"
                            : "w-5 bg-navy/15 group-hover:w-8 group-hover:bg-gold/60"
                      )}
                    />
                    <h3
                      className={cn(
                        "text-[1.5rem] font-semibold leading-none tracking-[-0.02em] transition-colors duration-300 xl:text-[1.65rem]",
                        isActive
                          ? "text-navy"
                          : "text-navy/75 group-hover:text-navy"
                      )}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <p
                    className={cn(
                      "mt-4 max-w-[17rem] text-[15px] leading-[1.72] text-muted transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-90 group-hover:opacity-100"
                    )}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>

      {/* Mobile vertical timeline */}
      <ol className="relative max-w-md lg:hidden">
        {STEPS.map((step, index) => {
          const isActive = active === index;
          const reached = reduce || active >= index;

          return (
            <motion.li
              key={step.index}
              data-reveal
              data-active={isActive ? "true" : "false"}
              className="group relative pb-10 pl-12 last:pb-0"
              initial={reduce ? false : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              {index < LAST && (
                <MobileConnector
                  progress={scrollYProgress}
                  index={index}
                  reduce={reduce}
                />
              )}

              <ProcessNode
                reached={reached}
                active={isActive}
                reduce={reduce}
                className="absolute left-0 top-[9px]"
              />

              <div className="flex items-start justify-between gap-4">
                <motion.span
                  initial={false}
                  animate={
                    reduce
                      ? undefined
                      : { y: isActive ? 0 : 4, opacity: isActive ? 1 : 0.9 }
                  }
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className={cn(
                    "block select-none text-[3.5rem] font-semibold leading-[0.82] tracking-[-0.06em] transition-colors duration-500 sm:text-[4rem]",
                    isActive
                      ? "text-gold"
                      : reached
                        ? "text-navy/30"
                        : "text-navy/[0.12]"
                  )}
                >
                  {step.index}
                </motion.span>
                <StageGlyph step={index} active={isActive} />
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px shrink-0 transition-all duration-500",
                    isActive
                      ? "w-8 bg-gold"
                      : reached
                        ? "w-6 bg-gold/45"
                        : "w-5 bg-navy/15"
                  )}
                />
                <h3
                  className={cn(
                    "text-[1.45rem] font-semibold leading-none tracking-[-0.02em] transition-colors duration-300",
                    isActive ? "text-navy" : "text-navy/75"
                  )}
                >
                  {step.title}
                </h3>
              </div>

              <p
                className={cn(
                  "mt-3 max-w-md text-[15px] leading-[1.72] text-muted transition-opacity duration-300",
                  isActive ? "opacity-100" : "opacity-90"
                )}
              >
                {step.description}
              </p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
