"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { createContext, useContext, useRef } from "react";
import { cn } from "@/lib/utils";
import styles from "./SectionTransition.module.css";

const SectionTransitionContext = createContext(null);

export function useSectionTransition() {
  return useContext(SectionTransitionContext);
}

export function FirstSectionFadeUp({ children, className = "" }) {
  const scrollYProgress = useSectionTransition();
  const reduceMotion = useReducedMotion();

  if (!scrollYProgress || reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <FirstSectionFadeUpInner scrollYProgress={scrollYProgress} className={className}>
      {children}
    </FirstSectionFadeUpInner>
  );
}

function FirstSectionFadeUpInner({ scrollYProgress, className, children }) {
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.72], [0, -64]);

  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}

export function SectionTransitionPair({ firstSection, secondSection, overlayTone = "background" }) {
  const secondRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Reaches 1 exactly when the top of the second section sits 40% up from the bottom of the screen.
  const { scrollYProgress } = useScroll({
    target: secondRef,
    offset: ["start end", "start 60%"],
  });

  const blackOverlayOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const overlayToneClass =
    overlayTone === "secondary"
      ? styles.overlaySecondary
      : overlayTone === "primary"
        ? styles.overlayPrimary
        : "";

  return (
    <SectionTransitionContext.Provider value={scrollYProgress}>
      <div className={styles.pairContainer}>
        <div className={styles.firstSectionWrapper}>
          {firstSection}
          <motion.div
            className={cn(styles.blackOverlay, overlayToneClass)}
            style={reduceMotion ? { opacity: 0 } : { opacity: blackOverlayOpacity }}
            aria-hidden="true"
          />
        </div>

        <div ref={secondRef} className={styles.secondSectionWrapper}>
          {secondSection}
        </div>
      </div>
    </SectionTransitionContext.Provider>
  );
}
