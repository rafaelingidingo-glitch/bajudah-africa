"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ActionLink } from "@/components/action-link";
import { Reveal, EASE_OUT } from "@/components/motion";
import { quoteHref } from "@/lib/site-data";

function HeroMedia() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [parallaxEnabled, setParallaxEnabled] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 32]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setParallaxEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <motion.div
      ref={ref}
      data-reveal
      className="relative mt-6 overflow-hidden rounded-[16px] border border-white/10 sm:mt-12 sm:rounded-[20px]"
      initial={reduce ? false : { opacity: 0, clipPath: "inset(8% 0% 0% 0%)" }}
      animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT }}
    >
      <div className="relative aspect-[16/8] w-full sm:aspect-[16/7] lg:aspect-[16/6.5]">
        <motion.div
          style={{ y: parallaxEnabled && !reduce ? y : 0 }}
          className="absolute -inset-y-12 inset-x-0 will-change-transform"
        >
          <Image
            src="/images/site/hero-minerals.webp"
            alt="Natural gold ore, copper, tanzanite, rough diamonds and ruby arranged on dark slate"
            fill
            priority
            sizes="(min-width: 1200px) 1120px, 92vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-navy/10"
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const lineOne = "Your Trusted Mineral";
  const lineTwo = "Trading Partner.";

  return (
    <section
      className="relative overflow-hidden bg-navy pb-6 pt-24 sm:pb-14 sm:pt-32"
      aria-labelledby="hero-title"
    >
      <div className="ba-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="ba-container relative">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            id="hero-title"
            className="text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-white"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                data-reveal
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.08, ease: EASE_OUT }}
              >
                {lineOne}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                data-reveal
                className="block text-gold"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT }}
              >
                {lineTwo}
              </motion.span>
            </span>
          </h1>

          <Reveal delay={0.38}>
            <p className="mx-auto mt-4 max-w-xl text-base leading-[1.65] text-white/70 sm:mt-5 sm:text-lg">
              Sourcing quality minerals from East Africa for buyers worldwide.
            </p>
          </Reveal>

          <Reveal delay={0.48}>
            <div className="mt-4 flex flex-col items-stretch justify-center gap-3 sm:mt-7 sm:flex-row sm:items-center">
              <ActionLink href="#minerals" variant="primary">
                Explore Minerals
              </ActionLink>
              <ActionLink href={quoteHref()} variant="secondaryDark">
                Request a Quote
              </ActionLink>
            </div>
          </Reveal>
        </div>

        <HeroMedia />
      </div>
    </section>
  );
}
