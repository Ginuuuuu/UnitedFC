"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

function buildWordGroups(text) {
  let runningIndex = 0;
  return text.split(" ").map((word, wordIdx, words) => {
    const chars = word.split("").map((char) => {
      const idx = runningIndex;
      runningIndex += 1;
      return { char, idx };
    });
    const hasTrailingSpace = wordIdx < words.length - 1;
    const spaceIdx = hasTrailingSpace ? runningIndex++ : null;
    return { word, chars, hasTrailingSpace, spaceIdx };
  });
}

export default function ShutterText({
  text = "United Thamizhagam FC",
  trigger = "auto",
  textClassName = "text-heading",
  className = "",
  ...props
}) {
  const [count, setCount] = useState(0);
  const [animating, setAnimating] = useState(trigger === "auto");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const wordGroups = buildWordGroups(text);

  useEffect(() => {
    if (trigger !== "scroll") {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      if (isInView) {
        setAnimating(true);
        setCount((prev) => prev + 1);
      } else {
        setAnimating(false);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [trigger, isInView]);

  const handleClick = useCallback(() => {
    if (trigger === "click") {
      setAnimating(true);
      setCount((prev) => prev + 1);
    }
  }, [trigger]);

  const handleMouseEnter = useCallback(() => {
    if (trigger === "hover") {
      setAnimating(true);
      setCount((prev) => prev + 1);
    }
  }, [trigger]);

  const handleMouseLeave = useCallback(() => {
    if (trigger === "hover") {
      setAnimating(false);
    }
  }, [trigger]);

  return (
    <div
      ref={ref}
      role={trigger === "click" ? "button" : undefined}
      tabIndex={trigger === "click" ? 0 : undefined}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex flex-wrap items-center justify-center ${className}`}
      {...props}
    >
      <AnimatePresence mode="wait">
        {animating ? (
          <motion.span key={count} className="flex flex-wrap items-center justify-center">
            {wordGroups.map((group, groupIdx) => (
              <span key={`${group.word}-${groupIdx}`} className="inline-flex whitespace-nowrap">
                {group.chars.map(({ char, idx }) => (
                  <span key={idx} className="relative inline-block overflow-hidden px-[0.1vw]">
                    {/* Main Character */}
                    <motion.span
                      initial={{ opacity: 0, filter: "blur(10px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      transition={{ delay: idx * 0.04 + 0.3, duration: 0.8 }}
                      className={`inline-block font-heading font-extrabold leading-none tracking-tight ${textClassName}`}
                    >
                      {char}
                    </motion.span>

                    {/* Top Slice Layer */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: "-100%", opacity: 0 }}
                      animate={{ x: "100%", opacity: [0, 1, 0] }}
                      transition={{
                        duration: 0.7,
                        delay: idx * 0.04,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-0 z-10 inline-block font-heading font-extrabold leading-none tracking-tight text-accent"
                      style={{ clipPath: "polygon(0 0, 100% 0, 100% 35%, 0 35%)" }}
                    >
                      {char}
                    </motion.span>

                    {/* Middle Slice Layer */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: "100%", opacity: 0 }}
                      animate={{ x: "-100%", opacity: [0, 1, 0] }}
                      transition={{
                        duration: 0.7,
                        delay: idx * 0.04 + 0.1,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-0 z-10 inline-block font-heading font-extrabold leading-none tracking-tight text-heading"
                      style={{
                        clipPath: "polygon(0 35%, 100% 35%, 100% 65%, 0 65%)",
                      }}
                    >
                      {char}
                    </motion.span>

                    {/* Bottom Slice Layer */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: "-100%", opacity: 0 }}
                      animate={{ x: "100%", opacity: [0, 1, 0] }}
                      transition={{
                        duration: 0.7,
                        delay: idx * 0.04 + 0.2,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-0 z-10 inline-block font-heading font-extrabold leading-none tracking-tight text-accent"
                      style={{
                        clipPath: "polygon(0 65%, 100% 65%, 100% 100%, 0 100%)",
                      }}
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
                {group.hasTrailingSpace ? (
                  <span
                    key={group.spaceIdx}
                    className="relative inline-block overflow-hidden px-[0.1vw]"
                  >
                    <span
                      className={`inline-block font-heading font-extrabold leading-none tracking-tight ${textClassName}`}
                    >
                      {"\u00A0"}
                    </span>
                  </span>
                ) : null}
              </span>
            ))}
          </motion.span>
        ) : (
          <span className="flex flex-wrap items-center justify-center">
            {wordGroups.map((group, groupIdx) => (
              <span key={`${group.word}-${groupIdx}`} className="inline-flex whitespace-nowrap">
                {group.chars.map(({ char, idx }) => (
                  <span key={idx} className="relative inline-block overflow-hidden px-[0.1vw]">
                    <span
                      className={`inline-block font-heading font-extrabold leading-none tracking-tight ${textClassName}`}
                    >
                      {char}
                    </span>
                  </span>
                ))}
                {group.hasTrailingSpace ? (
                  <span
                    key={group.spaceIdx}
                    className="relative inline-block overflow-hidden px-[0.1vw]"
                  >
                    <span
                      className={`inline-block font-heading font-extrabold leading-none tracking-tight ${textClassName}`}
                    >
                      {"\u00A0"}
                    </span>
                  </span>
                ) : null}
              </span>
            ))}
          </span>
        )}
      </AnimatePresence>
    </div>
  );
}
