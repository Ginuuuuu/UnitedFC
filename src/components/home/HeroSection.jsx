"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import {
  ClubEcosystemCanvas,
  ClubEcosystemMobileFlow,
} from "@/components/home/ClubEcosystemSection";
import InkReveal from "@/components/ui/ink-reveal";
import ShutterText from "@/components/ui/shutter-text";
import { CLUB_MOTTO, CLUB_TAGLINE } from "@/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSection() {
  const heroRef = useRef(null);
  const mobileEcoRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isEcosystemVisible, setIsEcosystemVisible] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: mobileEcoProgress } = useScroll({
    target: mobileEcoRef,
    offset: ["start end", "start 25%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest >= 0.34) {
      setIsEcosystemVisible(true);
    } else if (latest <= 0.08) {
      setIsEcosystemVisible(false);
    }
  });

  const shutterOpacity = useTransform(smoothProgress, [0.06, 0.26], [1, 0]);
  const shutterY = useTransform(smoothProgress, [0.06, 0.26], [0, -48]);
  const mobileShutterOpacity = useTransform(mobileEcoProgress, [0, 0.8], [1, 0]);
  const mobileShutterY = useTransform(mobileEcoProgress, [0, 0.8], [0, -40]);
  const inkPointerEvents = useTransform(smoothProgress, (v) => (v > 0.22 ? "none" : "auto"));

  const ecosystemOpacity = useTransform(smoothProgress, [0.2, 0.38], [0, 1]);
  const ecosystemY = useTransform(smoothProgress, [0.2, 0.38], [36, 0]);
  const ecosystemPointerEvents = useTransform(smoothProgress, (v) => (v > 0.22 ? "auto" : "none"));

  return (
    <section
      ref={heroRef}
      aria-label="United Thamizhagam FC home hero"
      className={`hero-original-typography relative -mt-[var(--navbar-height)] w-full bg-background ${
        prefersReducedMotion ? "min-h-[100svh]" : "lg:h-[195svh]"
      }`}
    >
      {/* Desktop Sticky Scroll Choreography: UNITED / THAMIZHAGAM -> Scattered Crest Collage */}
      <div
        className={`hidden w-full items-center justify-center overflow-hidden bg-background pt-[var(--navbar-height)] lg:flex ${
          prefersReducedMotion ? "h-[100svh]" : "sticky top-0 h-[100svh]"
        }`}
      >
        {prefersReducedMotion ? (
          <ClubEcosystemCanvas />
        ) : (
          <>
            {/* Initial Screen Reveal Layer: Club Crest Backdrop + InkReveal Mask */}
            <motion.div
              style={{
                opacity: shutterOpacity,
                pointerEvents: inkPointerEvents,
              }}
              className="absolute inset-0 z-10 overflow-hidden"
            >
              <Image
                src="/images/hero-crest-reveal.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="pointer-events-none select-none object-cover object-center"
              />
              <div className="absolute inset-0">
                <InkReveal
                  maskColor={[251, 247, 246]}
                  brushSize={135}
                  lifetime={1700}
                  stampStep={10}
                />
              </div>
            </motion.div>

            {/* Initial Screen: "UNITED" tucked closely on left straight above centered "THAMIZHAGAM" */}
            <motion.div
              style={{ opacity: shutterOpacity, y: shutterY }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-[var(--section-padding-x)]"
            >
              <div className="inline-flex flex-col items-start">
                <p className="relative z-10 pl-[0.3vw] text-left font-heading text-2xl font-extrabold uppercase leading-[0.72] tracking-[0.22em] text-charcoal xl:text-3xl 2xl:text-4xl">
                  UNITED
                </p>
                <ShutterText
                  text="THAMIZHAGAM"
                  trigger="auto"
                  textClassName="text-maroon"
                  className="-mt-[0.3em] uppercase text-[clamp(2.4rem,10.8vw,13rem)]"
                />
                <div className="mt-2 flex w-full items-baseline justify-between gap-6 px-[0.3vw]">
                  <p className="font-subheading text-xs font-extrabold uppercase tracking-[0.22em] text-heading xl:text-sm">
                    {CLUB_MOTTO}
                  </p>
                  <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-maroon xl:text-xs">
                    {CLUB_TAGLINE}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Scroll Reveal inside Hero: Nodes Visible -> Lines Reveal Toward Crest -> Crest Reveals */}
            <motion.div
              style={{
                opacity: ecosystemOpacity,
                y: ecosystemY,
                pointerEvents: ecosystemPointerEvents,
              }}
              className="relative z-20 h-full w-full"
            >
              <ClubEcosystemCanvas isVisible={isEcosystemVisible} />
            </motion.div>
          </>
        )}
      </div>

      {/* Tablet & Mobile Flow */}
      <div className="relative lg:hidden">
        <div
          className={`${
            prefersReducedMotion ? "flex min-h-[100svh]" : "sticky top-0 z-10 flex h-[100svh]"
          } relative w-full items-center justify-center overflow-hidden bg-background px-[var(--section-padding-x)] pt-[var(--navbar-height)]`}
        >
          {/* Touch / Hover Reveal Layer Matching Desktop Hero */}
          <motion.div
            style={prefersReducedMotion ? undefined : { opacity: mobileShutterOpacity }}
            className="absolute inset-0 z-10 overflow-hidden"
          >
            <Image
              src="/images/hero-crest-reveal.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="pointer-events-none select-none object-cover object-center"
            />
            <div className="absolute inset-0">
              <InkReveal
                maskColor={[251, 247, 246]}
                brushSize={96}
                lifetime={1700}
                stampStep={10}
              />
            </div>
          </motion.div>

          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { opacity: mobileShutterOpacity, y: mobileShutterY }
            }
            className="pointer-events-none relative z-30 inline-flex flex-col items-start"
          >
            <p className="relative z-10 pl-[0.3vw] text-left font-heading text-base font-extrabold uppercase leading-[0.72] tracking-[0.2em] text-charcoal sm:text-xl">
              UNITED
            </p>
            <ShutterText
              text="THAMIZHAGAM"
              trigger="auto"
              textClassName="text-maroon"
              className="-mt-[0.28em] uppercase text-[clamp(1.65rem,9.4vw,4.4rem)]"
            />
            <div className="mt-2 flex w-full flex-col gap-0.5 pl-[0.3vw] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[0.18em] text-heading sm:text-xs">
                {CLUB_MOTTO}
              </p>
              <p className="font-subheading text-[9px] font-bold uppercase tracking-[0.18em] text-maroon sm:text-[10px]">
                {CLUB_TAGLINE}
              </p>
            </div>
          </motion.div>
        </div>
        <div ref={mobileEcoRef} className="relative z-20 bg-background">
          <ClubEcosystemMobileFlow />
        </div>
      </div>
    </section>
  );
}
