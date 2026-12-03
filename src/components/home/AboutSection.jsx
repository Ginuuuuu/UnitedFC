"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import ParallaxStripSlider from "@/components/ui/parallax-strip-slider";
import { ABOUT_SLIDES } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./HomeSections.module.css";

const SLIDER_ITEMS = ABOUT_SLIDES.map((item) => ({
  src: item.src,
  title: item.title,
}));

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ABOUT_SLIDES[activeIndex] ?? ABOUT_SLIDES[0];

  return (
    <section
      className="relative grid min-h-[100svh] w-full grid-cols-1 items-stretch bg-surface lg:grid-cols-2"
      style={{
        background:
          "linear-gradient(180deg, rgba(30, 30, 34, 0) 0%, rgba(30, 30, 34, 0.92) 180px, #1e1e22 250px, #1e1e22 100%)",
      }}
    >
      <div className="relative z-10 flex items-center px-[var(--section-padding-x)] pt-[clamp(6.5rem,13vh,10rem)] pb-[var(--section-padding-y)] lg:pr-12">
        <div className="w-full max-w-[34rem] lg:ml-auto lg:mr-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-accent">
                {current.eyebrow}
              </p>

              <h2 className={`mt-4 font-heading font-bold text-heading ${styles.sectionTitle}`}>
                {current.title}
              </h2>

              <p className={`mt-4 font-body text-text ${styles.bodyText}`}>{current.description}</p>

              <div className="mt-6">
                <Link
                  href={current.ctaHref}
                  className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-accent transition-opacity hover:opacity-80 focus:outline-none"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative min-h-[55svh] w-full overflow-hidden lg:h-full lg:min-h-[100svh]">
        <ParallaxStripSlider
          slides={SLIDER_ITEMS}
          autoplay
          showProgressBar={false}
          showCounter={false}
          showControls={false}
          onSlideChange={setActiveIndex}
        />
      </div>
    </section>
  );
}
