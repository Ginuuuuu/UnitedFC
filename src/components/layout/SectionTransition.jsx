"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import styles from "./SectionTransition.module.css";

export function SectionTransitionPair({ firstSection, secondSection }) {
  const secondRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: secondRef,
    offset: ["start end", "start start"],
  });

  const blackOverlayOpacity = useTransform(scrollYProgress, [0, 0.78], [0, 1]);

  return (
    <div className={styles.pairContainer}>
      <div className={styles.firstSectionWrapper}>
        {firstSection}
        <motion.div
          className={styles.blackOverlay}
          style={reduceMotion ? { opacity: 0 } : { opacity: blackOverlayOpacity }}
          aria-hidden="true"
        />
      </div>

      <div ref={secondRef} className={styles.secondSectionWrapper}>
        {secondSection}
      </div>
    </div>
  );
}

export function HoveringGradientSection({ children }) {
  return <div className={styles.storySecondSection}>{children}</div>;
}
