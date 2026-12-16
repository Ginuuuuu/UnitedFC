"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ENOMOTIA_URL } from "@/constants";
import { CLUB_VOICES } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const AUTO_ADVANCE_MS = 5500;

export function ClubVoicesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pointerStartRef = useRef(null);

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

  const handlePointerDown = (e) => {
    if (e.pointerType === "touch") {
      setPaused(true);
    }
    pointerStartRef.current = { x: e.clientX, y: e.clientY, pointerType: e.pointerType };
  };

  const handlePointerUp = (e) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (e.pointerType === "touch") {
      setPaused(false);
    }
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      setActiveIndex((prev) =>
        dx < 0
          ? (prev + 1) % CLUB_VOICES.length
          : (prev - 1 + CLUB_VOICES.length) % CLUB_VOICES.length,
      );
    }
  };

  const handlePointerCancel = (e) => {
    pointerStartRef.current = null;
    if (e.pointerType === "touch") {
      setPaused(false);
    }
  };

  return (
    <section
      aria-label="Club squad testimonials"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") setPaused(false);
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="relative z-20 flex min-h-[82svh] w-full touch-pan-y flex-col items-center justify-center bg-section px-[var(--section-padding-x)] py-20"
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
            {/* Left: Transparent studio PNG portrait blending cleanly into soft blush background */}
            <div className="relative aspect-[3/4] w-[220px] shrink-0 sm:w-[270px] [mask-image:radial-gradient(ellipse_86%_90%_at_50%_42%,black_64%,transparent_100%)]">
              <Image
                src={current.image}
                alt={`${current.name} — ${current.role}`}
                fill
                unoptimized
                sizes="(max-width: 640px) 220px, 270px"
                className="object-contain object-center"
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
              {current.mark.toLowerCase() === "enomotia" ? (
                <p className="mt-0.5">
                  <a
                    href={ENOMOTIA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-md py-2 font-heading text-2xl font-extrabold lowercase tracking-tight text-primary transition-opacity hover:opacity-80 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    {current.mark}
                  </a>
                </p>
              ) : (
                <p className="mt-0.5 font-heading text-2xl font-extrabold lowercase tracking-tight text-heading">
                  {current.mark}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Minimalist 4-dot slide indicator */}
        <div
          role="tablist"
          aria-label="Select club voice"
          className="mt-14 flex items-center justify-center gap-1 sm:gap-2"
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
                className="group flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <span
                  aria-hidden="true"
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "w-5 bg-primary" : "w-1.5 bg-text/35 group-hover:bg-primary/70"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
