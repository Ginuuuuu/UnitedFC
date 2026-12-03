"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CLUB_VOICES } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const AUTO_ADVANCE_MS = 5500;

export function ClubVoicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || prefersReducedMotion) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CLUB_VOICES.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timerId);
  }, [paused, prefersReducedMotion]);

  const current = CLUB_VOICES[activeIndex];

  return (
    <section
      aria-label="Club squad testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex min-h-[82svh] w-full flex-col items-center justify-center bg-background px-[var(--section-padding-x)] py-20"
    >
      <div className="mx-auto w-full max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center gap-10 md:flex-row md:gap-16"
          >
            {/* Left: Softly vignetted studio portrait blending directly into #0B0B0C */}
            <div
              className="relative aspect-[4/5] w-[220px] shrink-0 overflow-hidden sm:w-[260px]"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 72% at 50% 44%, #000 32%, rgba(0,0,0,0.55) 66%, transparent 96%)",
                maskImage:
                  "radial-gradient(ellipse 68% 72% at 50% 44%, #000 32%, rgba(0,0,0,0.55) 66%, transparent 96%)",
              }}
            >
              <Image
                src={current.image}
                alt={`${current.name} — ${current.role}`}
                fill
                sizes="(max-width: 640px) 220px, 260px"
                className="object-cover object-top"
              />
            </div>

            {/* Right: Dual-contrast typographic statement & 3-line attribution */}
            <div className="max-w-lg text-left">
              <blockquote className="font-heading text-2xl font-bold leading-[1.2] tracking-tight sm:text-3xl">
                {current.segments.map((segment, idx) => (
                  <span key={idx} className={segment.highlight ? "text-heading" : "text-text"}>
                    {segment.text}
                  </span>
                ))}
              </blockquote>

              <p className="mt-8 font-body text-sm font-medium text-heading/90">{current.name}</p>
              <p className="mt-3 font-body text-[11px] font-medium text-text">{current.role}</p>
              <p className="mt-0.5 font-heading text-2xl font-extrabold lowercase tracking-tight text-heading">
                {current.mark}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Minimalist 4-dot slide indicator */}
        <div
          role="tablist"
          aria-label="Select club voice"
          className="mt-14 flex items-center justify-center gap-2"
        >
          {CLUB_VOICES.map((voice, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={voice.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show quote from ${voice.name}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 focus:outline-none ${
                  isActive ? "w-5 bg-heading" : "w-1.5 bg-text/45 hover:bg-text"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
