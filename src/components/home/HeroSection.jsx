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

  const shutterOpacity = useTransform(smoothProgress, [0.08, 0.3], [1, 0]);
  const shutterY = useTransform(smoothProgress, [0.08, 0.3], [0, -48]);
  const inkPointerEvents = useTransform(smoothProgress, (v) => (v > 0.22 ? "none" : "auto"));

  const ecosystemOpacity = useTransform(smoothProgress, [0.24, 0.48], [0, 1]);
  const ecosystemY = useTransform(smoothProgress, [0.24, 0.48], [36, 0]);
  const ecosystemPointerEvents = useTransform(smoothProgress, (v) => (v > 0.22 ? "auto" : "none"));

  return (
    <section
      ref={heroRef}
      aria-label="UnitedFC home hero"
      className={`relative -mt-[var(--navbar-height)] w-full bg-background ${
        prefersReducedMotion ? "min-h-[100svh]" : "lg:h-[225svh]"
      }`}
    >
      {/* Desktop Sticky Scroll Choreography: unitedFC ShutterText -> Club Ecosystem Diagram */}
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

            {/* Initial Screen: ONLY "UNITEDFC" ShutterText (always crisp & unchanged on hover) */}
            <motion.div
              style={{ opacity: shutterOpacity, y: shutterY }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-[var(--section-padding-x)] pt-[var(--navbar-height)]"
            >
              <ShutterText
                text="UNITEDFC"
                trigger="auto"
                textClassName="text-primary"
                className="uppercase text-[clamp(4.2rem,16.5vw,20rem)]"
              />
            </motion.div>

            {/* Scroll Reveal inside Hero: Club Ecosystem Diagram */}
            <motion.div
              style={{
                opacity: ecosystemOpacity,
                y: ecosystemY,
                pointerEvents: ecosystemPointerEvents,
              }}
              className="relative z-20 h-full w-full"
            >
              <ClubEcosystemCanvas />
            </motion.div>
          </>
        )}
      </div>

      {/* Tablet & Mobile Flow */}
      <div className="lg:hidden">
        <div className="flex min-h-[100svh] w-full items-center justify-center px-[var(--section-padding-x)] pt-[var(--navbar-height)]">
          <ShutterText
            text="UNITEDFC"
            trigger="auto"
            textClassName="text-primary"
            className="uppercase text-[clamp(3.4rem,16.5vw,6.5rem)]"
          />
        </div>
        <ClubEcosystemMobileFlow />
      </div>
    </section>
  );
}
