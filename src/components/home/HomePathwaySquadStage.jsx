"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SquadShowcaseSection } from "./SquadShowcaseSection";
import { StatsSection } from "./StatsSection";

export function HomePathwaySquadStage() {
  const stageRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimateStage = !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Previous section stays pinned while its contents gradually fade upward as Squad contents hover over
  const pathwayOpacity = useTransform(scrollYProgress, [0.18, 0.56], [1, 0]);
  const pathwayY = useTransform(scrollYProgress, [0.18, 0.56], [0, -76]);

  return (
    <div ref={stageRef} className="relative bg-background">
      {/* Previous Section: Pinned Sticky Layer That Gradually Fades Up on Scroll */}
      <div className="sticky top-0 z-10 flex min-h-[100svh] items-center justify-center">
        {!shouldAnimateStage ? (
          <div className="w-full">
            <StatsSection />
          </div>
        ) : (
          <motion.div
            style={{ opacity: pathwayOpacity, y: pathwayY }}
            className="w-full will-change-transform"
          >
            <StatsSection />
          </motion.div>
        )}
      </div>

      {/* Next Section: Only Contents Hover Over Previous Section Across Mobile & Desktop */}
      <div className="relative z-30 -mt-[10svh] sm:-mt-[14svh] lg:-mt-[16svh]">
        <SquadShowcaseSection />
      </div>
    </div>
  );
}
