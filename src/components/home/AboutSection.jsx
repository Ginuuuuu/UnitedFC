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
    <section className={`relative flex-col lg:flex-row ${styles.secondSectionGraphite}`}>
      <div className={`${styles.container} relative z-10 w-full`}>
        <div className="w-full lg:w-1/2 lg:pr-12">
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

      <div
        className={`${styles.editorialMedia} relative mt-10 aspect-[4/3] w-full lg:mt-0 lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2`}
      >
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
