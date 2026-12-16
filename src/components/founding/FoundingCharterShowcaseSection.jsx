"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 4500;

const CHARTER_PLAYER_PAIRS = [
  {
    left: { src: "/images/footer/player-9.png", alt: "UTFC winger attacking forward" },
    right: { src: "/images/footer/player-8.png", alt: "UTFC veteran captain directing play" },
  },
  {
    left: { src: "/images/footer/player-2.png", alt: "UTFC midfielder dribbling with the ball" },
    right: { src: "/images/footer/player-1.png", alt: "UTFC forward celebrating in stride" },
  },
  {
    left: { src: "/images/footer/player-3.png", alt: "UTFC midfielder delivering a pass" },
    right: { src: "/images/footer/player-7.png", alt: "UTFC attacker celebrating jump" },
  },
  {
    left: { src: "/images/footer/player-5.png", alt: "UTFC defender holding structure" },
    right: { src: "/images/footer/player-4.png", alt: "UTFC striker celebrating knee slide" },
  },
  {
    left: { src: "/images/footer/player-6.png", alt: "UTFC goalkeeper commanding the box" },
    right: { src: "/images/footer/player-8.png", alt: "UTFC captain leading on pitch" },
  },
];

export function FoundingCharterShowcaseSection({ thesis }) {
  const prefersReducedMotion = useReducedMotion();
  const isSmUp = useMediaQuery("(min-width: 640px)");

  const items = [
    ...(thesis?.metrics ?? []).map((metric, idx) => ({
      id: `metric-${idx}`,
      number: String(idx + 1).padStart(2, "0"),
      tag: metric.value,
      heading: metric.label,
      summary: metric.detail,
    })),
    ...(thesis?.anchorNote
      ? [
          {
            id: "strategic-backing",
            number: String((thesis?.metrics?.length ?? 0) + 1).padStart(2, "0"),
            tag: "100%",
            heading: thesis.anchorNote.label,
            summary: thesis.anchorNote.text,
          },
        ]
      : []),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || items.length <= 1) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timerId);
  }, [activeIndex, isPaused, items.length, prefersReducedMotion]);

  if (!thesis || items.length === 0) return null;

  const currentItem = items[activeIndex] ?? items[0];
  const currentPlayers = CHARTER_PLAYER_PAIRS[activeIndex % CHARTER_PLAYER_PAIRS.length];

  const handleSelectItem = (idx) => {
    setActiveIndex(idx);
    setIsPaused(true);
  };

  return (
    <section
      id="founding-charter"
      className="scroll-mt-24 overflow-x-clip bg-section py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Centered Header */}
        <RevealBlock className="mx-auto max-w-3xl text-center">
          <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
            / The Founding Charter
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            <span className="text-heading">Seven Founding Seats. </span>
            <span className="text-focus-ring">Partial Rollout Live.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
            <EnomotiaText text={thesis.description} />
          </p>
        </RevealBlock>

        {/* Mobile & Tablet (< lg): Compact Auto-Advancing Selector Dock + Unified Charter Stage */}
        <div className="mt-8 space-y-4 lg:hidden">
          <div className="grid grid-cols-5 gap-1.5" role="tablist" aria-label="Charter milestones">
            {items.map((item, idx) => {
              const isOpen = activeIndex === idx;
              const shortTag = item.tag;

              return (
                <button
                  key={`${item.id}-mob`}
                  type="button"
                  role="tab"
                  aria-selected={isOpen}
                  aria-label={`${item.heading}: ${item.tag}`}
                  onClick={() => handleSelectItem(idx)}
                  className={cn(
                    "relative flex min-h-[52px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl px-1 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isOpen
                      ? "bg-background text-heading shadow-[0_10px_26px_rgba(34, 30, 30,0.07)]"
                      : "bg-background/55 text-muted hover:text-maroon",
                  )}
                >
                  <span
                    className={cn(
                      "font-sports text-xl leading-none tracking-wider tabular-nums",
                      isOpen ? "text-maroon" : "text-heading/70",
                    )}
                  >
                    {shortTag}
                  </span>
                  <span className="mt-1 font-subheading text-[9px] font-bold uppercase tracking-[0.12em]">
                    #{item.number}
                  </span>

                  <span className="absolute inset-x-1.5 bottom-1 h-[2.5px] overflow-hidden rounded-full bg-divider/50">
                    {isOpen ? (
                      prefersReducedMotion || isPaused ? (
                        <span className="block h-full w-full bg-maroon" />
                      ) : (
                        <motion.span
                          key={`${item.id}-mob-${activeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: AUTO_ADVANCE_MS / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left center" }}
                          className="block h-full w-full bg-maroon"
                        />
                      )
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-background via-background/95 to-transparent p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2 rounded-lg bg-section px-3 py-1.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-maroon font-subheading text-[10px] font-bold text-on-primary">
                  {currentItem.number}
                </span>
                <span className="truncate font-subheading text-[11px] font-bold text-heading">
                  {currentItem.heading}
                </span>
              </div>

              {!prefersReducedMotion && items.length > 1 ? (
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-pressed={isPaused}
                  className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center rounded-lg bg-section px-2.5 py-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-focus-ring transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-focus-ring"
                >
                  {isPaused ? "Play" : "Pause"}
                </button>
              ) : null}
            </div>

            {prefersReducedMotion ? (
              <CharterContentBody item={currentItem} thesis={thesis} />
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${currentItem.id}-mob-body`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CharterContentBody item={currentItem} thesis={thesis} />
                </motion.div>
              </AnimatePresence>
            )}

            <div className="mt-5 flex items-end justify-between gap-3 pt-2">
              <div className="relative h-24 w-16 shrink-0">
                <Image
                  src={currentPlayers.left.src}
                  alt={currentPlayers.left.alt}
                  fill
                  sizes="64px"
                  className="object-contain object-bottom"
                />
              </div>
              <span className="pb-2 text-center font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                <EnomotiaText text={currentItem.tag} />
              </span>
              <div className="relative h-24 w-16 shrink-0">
                <Image
                  src={currentPlayers.right.src}
                  alt={currentPlayers.right.alt}
                  fill
                  sizes="64px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop (lg+): Untouched Two-Column Auto-Progressing Layout */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Rail: Auto-Advancing Accordion With Left-to-Right Running Progress Line */}
          <div className="lg:col-span-5">
            <div>
              {items.map((item, idx) => {
                const isOpen = activeIndex === idx;

                return (
                  <div key={item.id} className="relative py-0.5">
                    <button
                      type="button"
                      onClick={() => handleSelectItem(idx)}
                      aria-expanded={isOpen}
                      className="group flex min-h-[44px] w-full cursor-pointer items-baseline justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <span
                        className={cn(
                          "font-heading text-lg font-bold leading-snug transition-colors sm:text-xl",
                          isOpen ? "text-heading" : "text-muted group-hover:text-maroon",
                        )}
                      >
                        {item.heading}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors",
                          isOpen ? "text-maroon" : "text-muted/80 group-hover:text-maroon",
                        )}
                      >
                        {item.tag}
                      </span>
                    </button>

                    {isOpen ? (
                      <div className="hidden pb-4 lg:block">
                        <p className="font-body text-sm leading-relaxed text-text">
                          <EnomotiaText text={item.summary} />
                        </p>
                      </div>
                    ) : null}

                    {/* Running Left-to-Right Progress Line */}
                    <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-divider/50">
                      {isOpen ? (
                        prefersReducedMotion || isPaused ? (
                          <div className="h-full w-full bg-maroon" />
                        ) : (
                          <motion.div
                            key={`${item.id}-${activeIndex}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: AUTO_ADVANCE_MS / 1000,
                              ease: "linear",
                            }}
                            style={{ transformOrigin: "left center" }}
                            className="h-full w-full bg-maroon"
                          />
                        )
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {!prefersReducedMotion && items.length > 1 ? (
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="font-subheading text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {isPaused ? "Auto-advance paused" : "Auto-advancing"}
                </span>
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-pressed={isPaused}
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-3 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-focus-ring transition-colors hover:bg-background/70 hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {isPaused ? "Resume" : "Pause"}
                </button>
              </div>
            ) : null}
          </div>

          {/* Right Stage: Outline-Free Fading-Edge Content Card + Overlapping Left/Right Player PNGs */}
          <div className="relative px-0 sm:px-6 lg:col-span-7 lg:px-12">
            {/* LEFT OVERLAPPING MAROON PLAYER PNG */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-2 z-20 hidden h-[15rem] w-[7.5rem] select-none sm:block md:-left-4 md:h-[19rem] md:w-[9.5rem] lg:-left-6 lg:h-[23rem] lg:w-[11rem]"
            >
              <Image
                src={currentPlayers.left.src}
                alt={currentPlayers.left.alt}
                fill
                sizes="220px"
                className="object-contain object-bottom drop-shadow-[0_12px_24px_rgba(34, 30, 30,0.22)]"
              />
            </div>

            {/* RIGHT OVERLAPPING MAROON PLAYER PNG */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-2 z-20 hidden h-[15.5rem] w-[7.5rem] select-none sm:block md:-right-4 md:h-[19.5rem] md:w-[9.5rem] lg:-right-6 lg:h-[23.5rem] lg:w-[11rem]"
            >
              <Image
                src={currentPlayers.right.src}
                alt={currentPlayers.right.alt}
                fill
                sizes="220px"
                className="object-contain object-bottom drop-shadow-[0_12px_24px_rgba(34, 30, 30,0.22)]"
              />
            </div>

            {/* Outline-Free Content Card With Soft Fading Edges */}
            <div
              className="relative z-10 min-h-[25rem] overflow-hidden rounded-2xl border-0 bg-gradient-to-b from-background via-background/95 to-section/80 px-4 py-8 pb-8 shadow-none sm:min-h-[27rem] sm:via-background/90 sm:to-transparent sm:px-28 sm:py-10 sm:pb-12 lg:px-28"
              style={
                isSmUp
                  ? {
                      maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
                      WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
                    }
                  : undefined
              }
            >
              <div className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-2.5 rounded-lg border-0 bg-section px-3.5 py-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-maroon font-subheading text-[10px] font-bold text-on-primary">
                  {currentItem.number}
                </span>
                <span className="font-subheading text-xs font-bold text-heading">
                  {currentItem.heading}
                </span>
              </div>

              {prefersReducedMotion ? (
                <CharterContentBody item={currentItem} thesis={thesis} />
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentItem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <CharterContentBody item={currentItem} thesis={thesis} />
                  </motion.div>
                </AnimatePresence>
              )}

              {/* Compact Mobile Player Preview Row (< sm) */}
              <div className="mt-6 flex items-end justify-between gap-3 pt-4 sm:hidden">
                <div className="relative h-24 w-16 shrink-0">
                  <Image
                    src={currentPlayers.left.src}
                    alt={currentPlayers.left.alt}
                    fill
                    sizes="64px"
                    className="object-contain object-bottom"
                  />
                </div>
                <span className="pb-2 text-center font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                  <EnomotiaText text={currentItem.tag} />
                </span>
                <div className="relative h-24 w-16 shrink-0">
                  <Image
                    src={currentPlayers.right.src}
                    alt={currentPlayers.right.alt}
                    fill
                    sizes="64px"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CharterContentBody({ item, thesis }) {
  return (
    <div className="mt-6 text-center">
      <p className="font-sports text-[clamp(2.1rem,9vw,3.75rem)] leading-none tracking-wider text-maroon sm:text-6xl">
        <EnomotiaText text={item.tag} />
      </p>

      <p className="mt-3 font-body text-xs leading-relaxed text-text sm:text-sm">
        <EnomotiaText text={item.summary} />
      </p>

      <div className="mt-6 space-y-2 pt-4 text-left">
        {(thesis.anchorNote?.highlights ?? []).map((highlight, idx) => (
          <div key={highlight} className="flex items-start gap-2.5">
            <span className="font-sports text-base leading-none text-maroon">0{idx + 1}</span>
            <p className="font-body text-xs font-medium leading-snug text-heading">
              <EnomotiaText text={highlight} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
