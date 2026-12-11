"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import {
  ClubEcosystemCanvas,
  ClubEcosystemMobileFlow,
} from "@/components/home/ClubEcosystemSection";
import InkReveal from "@/components/ui/ink-reveal";
import ShutterText from "@/components/ui/shutter-text";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSection() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const shutterOpacity = useTransform(smoothProgress, [0.06, 0.24], [1, 0]);
  const shutterY = useTransform(smoothProgress, [0.06, 0.24], [0, -48]);
  const inkPointerEvents = useTransform(smoothProgress, (v) => (v > 0.2 ? "none" : "auto"));

  const ecosystemOpacity = useTransform(smoothProgress, [0.2, 0.38], [0, 1]);
  const ecosystemY = useTransform(smoothProgress, [0.2, 0.38], [36, 0]);
  const ecosystemPointerEvents = useTransform(smoothProgress, (v) => (v > 0.2 ? "auto" : "none"));
  const collapseProgress = useTransform(smoothProgress, [0.64, 0.94], [0, 1]);

  return (
    <section
      ref={heroRef}
      aria-label="United Thamizhagam FC home hero"
      className={`hero-original-typography relative -mt-[var(--navbar-height)] w-full bg-background ${
        prefersReducedMotion ? "min-h-[100svh]" : "lg:h-[260svh]"
      }`}
    >
      {/* Desktop Sticky Scroll Choreography: UNITED / THAMIZHAGAM -> Scattered Crest Collage -> Collapse */}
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
                <p className="relative z-10 pl-[0.3vw] text-left font-heading text-2xl font-extrabold uppercase leading-[0.72] tracking-[0.22em] text-heading xl:text-3xl 2xl:text-4xl">
                  UNITED
                </p>
                <ShutterText
                  text="THAMIZHAGAM"
                  trigger="auto"
                  textClassName="text-primary"
                  className="-mt-[0.3em] uppercase text-[clamp(2.4rem,10.8vw,13rem)]"
                />
              </div>
            </motion.div>

            {/* Scroll Reveal inside Hero: Scattered Crest Ecosystem -> Collapses Into Crest */}
            <motion.div
              style={{
                opacity: ecosystemOpacity,
                y: ecosystemY,
                pointerEvents: ecosystemPointerEvents,
              }}
              className="relative z-20 h-full w-full"
            >
              <ClubEcosystemCanvas collapseProgress={collapseProgress} />
            </motion.div>
          </>
        )}
      </div>

      {/* Tablet & Mobile Flow */}
      <div className="lg:hidden">
        <div className="flex min-h-[100svh] w-full items-center justify-center px-[var(--section-padding-x)]">
          <div className="inline-flex flex-col items-start">
            <p className="relative z-10 pl-[0.3vw] text-left font-heading text-base font-extrabold uppercase leading-[0.72] tracking-[0.2em] text-heading sm:text-xl">
              UNITED
            </p>
            <ShutterText
              text="THAMIZHAGAM"
              trigger="auto"
              textClassName="text-primary"
              className="-mt-[0.28em] uppercase text-[clamp(1.9rem,10.6vw,4.4rem)]"
            />
          </div>
        </div>
        <ClubEcosystemMobileFlow />
      </div>
    </section>
  );
}
