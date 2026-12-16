"use client";

import { CheckCircle2, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const ROLLOUT_LOOP_MS = 3800;

const TIMELINE_VISUALS = [
  {
    upperPlayer: { src: "/images/footer/player-8.png", alt: "UTFC captain directing play" },
    lowerPlayer: { src: "/images/footer/player-1.png", alt: "Mirrored UTFC forward celebrating" },
  },
  {
    upperPlayer: { src: "/images/footer/player-2.png", alt: "UTFC midfielder dribbling" },
    lowerPlayer: { src: "/images/footer/player-4.png", alt: "Mirrored UTFC striker knee slide" },
  },
  {
    upperPlayer: { src: "/images/footer/player-9.png", alt: "UTFC winger driving attack" },
    lowerPlayer: {
      src: "/images/footer/player-3.png",
      alt: "Mirrored UTFC midfielder passing",
    },
  },
  {
    upperPlayer: {
      src: "/images/footer/player-7.png",
      alt: "UTFC attacker leaping in celebration",
    },
    lowerPlayer: {
      src: "/images/footer/player-5.png",
      alt: "Mirrored UTFC defender holding the line",
    },
  },
];

function TimelineEditorialEntry({ item, index, isSelected, onSelect }) {
  return (
    <div className="block w-full text-left">
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-pressed={isSelected}
        className="group block min-h-[44px] w-full cursor-pointer py-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        <div className="flex items-baseline gap-2">
          <span
            className={cn(
              "font-subheading text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
              isSelected ? "text-maroon" : "text-focus-ring group-hover:text-maroon",
            )}
          >
            {item.code}
          </span>
          <span className="font-subheading text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            • {item.seats}
          </span>
        </div>

        <h3
          className={cn(
            "mt-1 font-heading text-base font-extrabold leading-snug transition-colors sm:text-[17px]",
            isSelected ? "text-heading" : "text-heading/85 group-hover:text-maroon",
          )}
        >
          {item.title}
        </h3>
      </button>

      <p className="mt-1.5 font-body text-xs leading-relaxed text-text">
        <EnomotiaText text={item.summary} />
      </p>

      {isSelected && item.deliverables?.length ? (
        <ul className="mt-2 space-y-1 border-l border-maroon pl-2.5">
          {item.deliverables.map((deliverable) => (
            <li key={deliverable} className="font-body text-[11px] leading-snug text-heading">
              <EnomotiaText text={deliverable} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function FoundingMilestonesTimelineSection({ milestones }) {
  const prefersReducedMotion = useReducedMotion();
  const items = milestones?.items ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoopPaused, setIsLoopPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isLoopPaused || items.length <= 1) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, ROLLOUT_LOOP_MS);

    return () => window.clearTimeout(timerId);
  }, [activeIndex, isLoopPaused, items.length, prefersReducedMotion]);

  if (items.length === 0) return null;

  const activeItem = items[activeIndex] ?? items[0];

  const handleSelectMobilePhase = (idx) => {
    setActiveIndex(idx);
  };

  return (
    <section
      id="founding-milestones"
      className="scroll-mt-24 overflow-x-clip bg-section pt-14 pb-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Clean Borderless Corporate Header */}
        <RevealBlock className="max-w-3xl">
          <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
            / Rollout Sequence
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
            <span className="text-heading">Project 2047 Institutional Rollout </span>
            <span className="text-focus-ring">Milestones.</span>
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
            {milestones.subtitle}
          </p>
        </RevealBlock>

        {/* Desktop / Large Open Background Horizontal Player-Cutout Timeline (Auto-Looping, Upright Players Only, Solid Black Axis) */}
        <div className="mt-14 hidden lg:block">
          {/* UPPER HALF: Phase 01 & Phase 03 Borderless Entries + All 4 Upright Playing Poses */}
          <div className="grid grid-cols-4 items-end gap-6">
            {items.map((item, idx) => {
              const visual = TIMELINE_VISUALS[idx % TIMELINE_VISUALS.length];
              const isUpperEntry = idx % 2 === 0;
              const isSelected = activeIndex === idx;

              return (
                <div
                  key={`${item.code}-upper`}
                  className="relative flex min-h-[16rem] flex-col justify-end"
                >
                  {isUpperEntry ? (
                    <div className="grid grid-cols-[1fr_6rem] items-end gap-2">
                      <div className="flex flex-col items-start">
                        <div className="pb-2">
                          <TimelineEditorialEntry
                            item={item}
                            index={idx}
                            isSelected={isSelected}
                            onSelect={setActiveIndex}
                          />
                        </div>
                        {/* Crisp vertical connector stem straight down into the black centerline */}
                        <div
                          className={cn(
                            "ml-3 h-10 w-[1.5px] transition-colors",
                            isSelected ? "bg-maroon" : "bg-secondary",
                          )}
                          aria-hidden="true"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Select ${item.title}`}
                        className={cn(
                          "relative h-44 w-24 shrink-0 cursor-pointer select-none transition-all duration-300 focus-visible:outline-2 focus-visible:outline-focus-ring",
                          isSelected
                            ? "scale-105 opacity-100 drop-shadow-[0_10px_18px_rgba(102,20,42,0.2)]"
                            : "opacity-45 grayscale-[35%] hover:opacity-80",
                        )}
                      >
                        <Image
                          src={visual.upperPlayer.src}
                          alt={visual.upperPlayer.alt}
                          fill
                          sizes="96px"
                          className="object-contain object-bottom drop-shadow-[0_6px_12px_rgba(34, 30, 30,0.14)]"
                        />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-end">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Select ${item.title}`}
                        className={cn(
                          "relative h-48 w-28 shrink-0 cursor-pointer select-none transition-all duration-300 focus-visible:outline-2 focus-visible:outline-focus-ring",
                          isSelected
                            ? "scale-105 opacity-100 drop-shadow-[0_10px_18px_rgba(102,20,42,0.2)]"
                            : "opacity-45 grayscale-[35%] hover:opacity-80",
                        )}
                      >
                        <Image
                          src={visual.upperPlayer.src}
                          alt={visual.upperPlayer.alt}
                          fill
                          sizes="112px"
                          className="object-contain object-bottom drop-shadow-[0_6px_12px_rgba(34, 30, 30,0.14)]"
                        />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CENTER HORIZONTAL SOLID BLACK LINE WITH ANIMATED MAROON AUTO-LOOP PROGRESS */}
          <div className="relative z-20 grid h-4 grid-cols-4 overflow-visible rounded-full bg-secondary">
            {!prefersReducedMotion ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
              >
                <motion.div
                  key={`desktop-loop-bar-${activeIndex}`}
                  initial={{ scaleX: activeIndex / items.length }}
                  animate={{ scaleX: (activeIndex + 1) / items.length }}
                  transition={{ duration: ROLLOUT_LOOP_MS / 1000, ease: "linear" }}
                  style={{ transformOrigin: "left center" }}
                  className="h-full w-full bg-maroon"
                />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-maroon transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / items.length) * 100}%` }}
              />
            )}

            {items.map((item, idx) => {
              const isSelected = activeIndex === idx;

              return (
                <div
                  key={`${item.code}-black-axis`}
                  className="relative flex items-center justify-center"
                >
                  {/* Interactive Timeline Node on the Black Line */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Inspect ${item.title}`}
                    className={cn(
                      "relative z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 font-subheading text-[11px] font-extrabold tracking-wider transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                      isSelected
                        ? "scale-115 border-maroon bg-maroon text-on-primary ring-4 ring-maroon/15"
                        : "border-secondary bg-section text-secondary hover:scale-110 hover:border-maroon hover:text-maroon",
                    )}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                </div>
              );
            })}
          </div>

          {/* LOWER HALF: Phase 02 & Phase 04 Borderless Entries (No Upside-Down Player Images) */}
          <div className="grid grid-cols-4 items-start gap-6">
            {items.map((item, idx) => {
              const isLowerEntry = idx % 2 === 1;
              const isSelected = activeIndex === idx;

              return (
                <div key={`${item.code}-lower`} className="relative flex flex-col">
                  {isLowerEntry ? (
                    <div className="flex flex-col items-start pr-4">
                      {/* Crisp vertical connector stem rising from the underside of the black centerline */}
                      <div
                        className={cn(
                          "ml-3 h-10 w-[1.5px] transition-colors",
                          isSelected ? "bg-maroon" : "bg-secondary",
                        )}
                        aria-hidden="true"
                      />
                      <div className="pt-2">
                        <TimelineEditorialEntry
                          item={item}
                          index={idx}
                          isSelected={isSelected}
                          onSelect={setActiveIndex}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet (< lg): Clear Auto-Looping Mirrored Silhouette Timeline + Compact Phase Card */}
        <div className="mt-8 flex flex-col lg:hidden">
          {/* Upper Upright Players */}
          <div className="grid grid-cols-4 items-end gap-2">
            {TIMELINE_VISUALS.map((visual, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <button
                  key={visual.upperPlayer.src}
                  type="button"
                  onClick={() => handleSelectMobilePhase(idx)}
                  aria-label={`Select phase ${idx + 1}`}
                  className={cn(
                    "relative mx-auto flex h-24 w-16 cursor-pointer flex-col items-center justify-end transition-all duration-300 focus-visible:outline-2 focus-visible:outline-focus-ring sm:h-32 sm:w-20",
                    isSelected
                      ? "scale-105 opacity-100 drop-shadow-[0_8px_16px_rgba(102,20,42,0.22)]"
                      : "opacity-35 grayscale-[45%] hover:opacity-75",
                  )}
                >
                  <Image
                    src={visual.upperPlayer.src}
                    alt={visual.upperPlayer.alt}
                    fill
                    sizes="(max-width: 639px) 64px, 80px"
                    className="object-contain object-bottom"
                  />
                  <span className="sr-only">Phase {idx + 1}</span>
                </button>
              );
            })}
          </div>

          {/* Solid Black Horizontal Timeline Bar with Animated Maroon Loop Progress + 01-04 Nodes */}
          <div className="relative z-20 grid h-3 grid-cols-4 items-center overflow-visible rounded-full bg-heading">
            {/* Animated Loop Progress Segment */}
            {!prefersReducedMotion && !isLoopPaused ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
              >
                <motion.div
                  key={`loop-bar-${activeIndex}`}
                  initial={{ scaleX: activeIndex / items.length }}
                  animate={{ scaleX: (activeIndex + 1) / items.length }}
                  transition={{ duration: ROLLOUT_LOOP_MS / 1000, ease: "linear" }}
                  style={{ transformOrigin: "left center" }}
                  className="h-full w-full bg-maroon"
                />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-maroon transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / items.length) * 100}%` }}
              />
            )}

            {items.map((item, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <div key={`${item.code}-mob-node`} className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => handleSelectMobilePhase(idx)}
                    aria-label={`Inspect ${item.title}`}
                    aria-pressed={isSelected}
                    className="relative z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full border-2 font-sports text-xs font-bold tracking-wider tabular-nums transition-all duration-200",
                        isSelected
                          ? "scale-115 border-maroon bg-maroon text-on-primary ring-4 ring-maroon/20"
                          : "border-heading bg-background text-heading",
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Lower Mirrored Reflections with Soft Fade-Out Mask so Edges Never Clash With Card Below */}
          <div
            className="grid grid-cols-4 items-start gap-2"
            style={{
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 90%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 90%)",
            }}
          >
            {TIMELINE_VISUALS.map((visual, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <div
                  key={visual.lowerPlayer.src}
                  className={cn(
                    "relative mx-auto h-16 w-14 transition-all duration-300 sm:h-24 sm:w-20",
                    isSelected ? "scale-105 opacity-75" : "opacity-25 grayscale-[50%]",
                  )}
                >
                  <Image
                    src={visual.lowerPlayer.src}
                    alt={visual.lowerPlayer.alt}
                    fill
                    sizes="(max-width: 639px) 56px, 80px"
                    className="-scale-y-100 object-contain object-bottom"
                  />
                </div>
              );
            })}
          </div>

          {/* Crisp Single Active Phase Card Synced With Auto-Loop */}
          {activeItem ? (
            <div
              aria-live="polite"
              className="mt-3 rounded-2xl bg-background p-5 text-heading shadow-[0_18px_46px_rgba(34, 30, 30,0.08)]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <span className="rounded-md bg-maroon px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                    {activeItem.code}
                  </span>
                  <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-focus-ring">
                    {activeItem.seats}
                  </span>
                </div>

                {!prefersReducedMotion ? (
                  <button
                    type="button"
                    onClick={() => setIsLoopPaused((prev) => !prev)}
                    aria-pressed={isLoopPaused}
                    aria-label={isLoopPaused ? "Resume rollout loop" : "Pause rollout loop"}
                    className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-section px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
                  >
                    {isLoopPaused ? (
                      <>
                        <Play size={11} aria-hidden="true" />
                        <span>Play</span>
                      </>
                    ) : (
                      <>
                        <Pause size={11} aria-hidden="true" />
                        <span>Looping</span>
                      </>
                    )}
                  </button>
                ) : null}
              </div>

              {prefersReducedMotion ? (
                <MobileLoopPhaseBody item={activeItem} />
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${activeItem.code}-mob-loop-body`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <MobileLoopPhaseBody item={activeItem} />
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function MobileLoopPhaseBody({ item }) {
  return (
    <div className="mt-3">
      <h3 className="font-heading text-lg font-extrabold leading-snug text-heading">
        {item.title}
      </h3>
      <p className="mt-1.5 font-body text-xs leading-relaxed text-text">
        <EnomotiaText text={item.summary} />
      </p>
      {item.deliverables?.length ? (
        <ul className="mt-3.5 space-y-2">
          {item.deliverables.map((deliverable) => (
            <li
              key={deliverable}
              className="flex items-start gap-2 rounded-xl bg-gradient-to-b from-section to-section/35 px-3 py-2.5 font-body text-[11px] font-medium leading-snug text-heading"
            >
              <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-maroon" aria-hidden="true" />
              <span>
                <EnomotiaText text={deliverable} />
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
