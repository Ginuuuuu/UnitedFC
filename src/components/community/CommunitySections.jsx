"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { ROUTES } from "@/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 4500;

const MOBILE_PHASE_LABELS = {
  "01": "Intake",
  "02": "Ops",
  "03": "Tally",
  "04": "Pitch",
};

const MOBILE_WINDOW_TITLES = {
  "WINDOW 01": "Kit & Identity",
  "WINDOW 02": "Matchdays",
  "WINDOW 03": "Open Days",
  "WINDOW 04": "Cycle Review",
};

const MOBILE_WINDOW_CADENCES = {
  "WINDOW 01": "Pre-Season",
  "WINDOW 02": "2–3 Weeks",
  "WINDOW 03": "Quarterly",
  "WINDOW 04": "Post-Cycle",
};

export function CommunityRoutineSection({ communityRoutine }) {
  const prefersReducedMotion = useReducedMotion();
  const steps = communityRoutine?.proposalStandards ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);
  const routinePanelRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const syncCompactPause = () => {
      if (mediaQuery.matches) {
        setIsPaused(true);
      }
    };
    syncCompactPause();
    mediaQuery.addEventListener("change", syncCompactPause);
    return () => mediaQuery.removeEventListener("change", syncCompactPause);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || steps.length <= 1) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
      setCycleKey((prev) => prev + 1);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timerId);
  }, [activeIndex, isPaused, prefersReducedMotion, steps.length]);

  if (!communityRoutine || steps.length === 0) return null;

  const currentStep = steps[activeIndex] ?? steps[0];
  const nextIndex = (activeIndex + 1) % steps.length;
  const nextStep = steps[nextIndex];
  const isAutoPlaying = !prefersReducedMotion && !isPaused;

  const handleSelectStep = (idx, { pause = true, scrollOnMobile = false } = {}) => {
    setActiveIndex(idx);
    setCycleKey((prev) => prev + 1);
    if (pause) {
      setIsPaused(true);
    }
    if (scrollOnMobile && typeof window !== "undefined" && window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        routinePanelRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  const handleTabKeyDown = (event, idx) => {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (idx + 1) % steps.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (idx - 1 + steps.length) % steps.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = steps.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    handleSelectStep(next);
    tabRefs.current[next]?.focus();
  };

  const handleMobileTabKeyDown = (event, idx) => {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (idx + 1) % steps.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (idx - 1 + steps.length) % steps.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = steps.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    handleSelectStep(next);
    mobileTabRefs.current[next]?.focus();
  };

  return (
    <section
      id={communityRoutine.id}
      className="w-full scroll-mt-24 bg-background py-12 text-heading lg:py-28"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Mobile Layout (< lg) */}
        <div className="lg:hidden">
          <div>
            <p className="font-accent text-xl italic tracking-tight text-focus-ring">
              / Community Routine
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight">
              <span className="text-heading">From Open Poll to </span>
              <span className="text-focus-ring">Matchday Execution.</span>
            </h2>
            <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
              <EnomotiaText text={communityRoutine.subtitle} />
            </p>
          </div>

          {/* Segmented 4-Step Stepper Header */}
          <div className="mt-5 flex items-center justify-between gap-2">
            <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
              Proposal Workflow
            </span>
            {!prefersReducedMotion ? (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-section px-3 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                {isPaused ? (
                  <>
                    <Play size={11} aria-hidden="true" />
                    <span>Auto-Play</span>
                  </>
                ) : (
                  <>
                    <Pause size={11} aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            ) : null}
          </div>

          <div
            role="tablist"
            aria-label="Community routine proposal workflow stages"
            className="mt-2 grid grid-cols-4 gap-1.5 rounded-2xl bg-section p-1.5"
          >
            {steps.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              const shortPhase = MOBILE_PHASE_LABELS[item.step] ?? item.phase.split(" ")[0];

              return (
                <button
                  key={item.step}
                  ref={(node) => {
                    mobileTabRefs.current[idx] = node;
                  }}
                  id={`mobile-routine-tab-${item.step}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`mobile-routine-panel-${item.step}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectStep(idx)}
                  onKeyDown={(event) => handleMobileTabKeyDown(event, idx)}
                  className={cn(
                    "flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-xl px-1.5 py-2 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isSelected
                      ? "bg-background text-maroon shadow-[0_6px_18px_rgba(34, 30, 30,0.08)]"
                      : isCompleted
                        ? "bg-transparent text-heading"
                        : "bg-transparent text-text hover:text-heading",
                  )}
                >
                  <span className="font-sports text-lg leading-none tracking-wide tabular-nums">
                    {item.step}
                  </span>
                  <span className="mt-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.06em]">
                    {shortPhase}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Fade-Up Active Detail Panel */}
          <div className="mt-3 rounded-2xl bg-gradient-to-b from-section to-section/30 p-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentStep.step}
                id={`mobile-routine-panel-${currentStep.step}`}
                role="tabpanel"
                aria-labelledby={`mobile-routine-tab-${currentStep.step}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl bg-background p-4 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]"
              >
                <div className="flex items-start gap-3">
                  <span className="font-sports text-4xl leading-none tracking-tight text-maroon tabular-nums">
                    {currentStep.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                      Stage {currentStep.step} / {String(steps.length).padStart(2, "0")} ·{" "}
                      {currentStep.phase}
                    </p>
                    <h3 className="mt-0.5 font-heading text-lg font-extrabold leading-snug text-heading">
                      {currentStep.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 font-body text-sm leading-relaxed text-heading/90">
                  <EnomotiaText text={currentStep.rule} />
                </p>

                {/* 2-Column Metric Chips */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-section p-3">
                    <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                      Standard
                    </p>
                    <p className="mt-1 flex items-start gap-1.5 font-subheading text-xs font-bold leading-snug text-maroon">
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        <EnomotiaText text={currentStep.standard} />
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl bg-section p-3">
                    <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                      Checkpoint
                    </p>
                    <p className="mt-1 font-body text-xs font-medium leading-snug text-heading">
                      {currentStep.phase} — Logged poll to pitch
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-divider/70 pt-3.5">
                  <button
                    type="button"
                    onClick={() => handleSelectStep(nextIndex)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-maroon px-4 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.12em] text-on-primary transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <span>
                      Next: {nextStep.step} {nextStep.phase}
                    </span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>

                  <a
                    href="#seasonal-cadence"
                    className="inline-flex min-h-[44px] items-center px-2 font-subheading text-[11px] font-bold uppercase tracking-[0.12em] text-focus-ring underline decoration-divider underline-offset-4 transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    Windows
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Layout (lg+ untouched verbatim) */}
        <div className="hidden lg:block">
          {/* Top Editorial Header */}
          <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
                / Community Routine
              </p>
              <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                <span className="text-heading">From Open Poll to </span>
                <span className="text-focus-ring">Matchday Execution.</span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="font-body text-sm leading-relaxed text-text sm:text-base">
                <EnomotiaText text={communityRoutine.subtitle} />
              </p>
            </div>
          </RevealBlock>

          {/* Horizontal 4-Step Workflow Conveyor */}
          <div className="mt-12">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                {communityRoutine.eyebrow}
              </span>

              {!prefersReducedMotion ? (
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-pressed={isPaused}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-0 bg-section px-3.5 py-2.5 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {isPaused ? (
                    <>
                      <Play size={11} aria-hidden="true" />
                      <span>Resume Auto-Advance</span>
                    </>
                  ) : (
                    <>
                      <Pause size={11} aria-hidden="true" />
                      <span>Auto-Advance • 4.5s</span>
                    </>
                  )}
                </button>
              ) : null}
            </div>

            {/* Step Tabs Along Conveyor */}
            <div
              role="tablist"
              aria-label="Community routine proposal workflow stages"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
            >
              {steps.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const isCompleted = idx < activeIndex;

                return (
                  <button
                    key={item.step}
                    ref={(node) => {
                      tabRefs.current[idx] = node;
                    }}
                    id={`routine-tab-${item.step}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`routine-panel-${item.step}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectStep(idx, { pause: true, scrollOnMobile: true })}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={cn(
                      "group relative cursor-pointer border-0 pb-4 pt-2 text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                      isSelected ? "opacity-100" : "opacity-65 hover:opacity-100",
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={cn(
                          "font-sports text-2xl leading-none tracking-wide tabular-nums transition-colors",
                          isSelected
                            ? "text-maroon"
                            : isCompleted
                              ? "text-heading"
                              : "text-focus-ring group-hover:text-maroon",
                        )}
                      >
                        {item.step}
                      </span>
                      <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                        {item.phase}
                      </span>
                    </div>

                    <p
                      className={cn(
                        "mt-2 font-heading text-base font-extrabold leading-snug transition-colors",
                        isSelected ? "text-heading" : "text-heading/80 group-hover:text-maroon",
                      )}
                    >
                      {item.title}
                    </p>

                    {/* Left-to-Right Animated Maroon Progress Rule */}
                    <div className="relative mt-3.5 h-[2px] w-full overflow-hidden bg-divider">
                      {isSelected ? (
                        isAutoPlaying ? (
                          <motion.span
                            key={`rule-${activeIndex}-${cycleKey}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                            className="block h-full w-full origin-left bg-maroon"
                          />
                        ) : (
                          <span className="block h-full w-full bg-maroon" />
                        )
                      ) : isCompleted ? (
                        <span className="block h-full w-full bg-heading/45" />
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Display + Cardless Hairline Execution Readout */}
          <div ref={routinePanelRef} className="scroll-mt-[calc(var(--navbar-height)+1rem)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentStep.step}
                id={`routine-panel-${currentStep.step}`}
                role="tabpanel"
                aria-labelledby={`routine-tab-${currentStep.step}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-16"
              >
                {/* Left Stage Headline */}
                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-4">
                    <span className="font-sports text-6xl leading-none tracking-tight text-maroon tabular-nums sm:text-7xl">
                      {currentStep.step}
                    </span>
                    <div>
                      <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                        Stage {currentStep.step} / {String(steps.length).padStart(2, "0")} ·{" "}
                        {currentStep.phase}
                      </p>
                      <h3 className="mt-1.5 font-heading text-2xl font-extrabold leading-tight text-heading sm:text-3xl">
                        {currentStep.title}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleSelectStep(nextIndex)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-0 bg-section px-5 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <span>
                        Next: {nextStep.step} {nextStep.phase}
                      </span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>

                    <a
                      href="#seasonal-cadence"
                      className="inline-flex min-h-[44px] items-center gap-1.5 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring underline decoration-divider underline-offset-4 transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <span>View Seasonal Windows</span>
                    </a>
                  </div>
                </div>

                {/* Right Cardless Hairline Execution Readout */}
                <div className="lg:col-span-7">
                  <dl className="divide-y divide-divider border-t border-b border-divider">
                    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                      <dt className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring sm:col-span-4">
                        Execution Rule
                      </dt>
                      <dd className="font-body text-sm leading-relaxed text-heading sm:col-span-8 sm:text-base">
                        <EnomotiaText text={currentStep.rule} />
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                      <dt className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring sm:col-span-4">
                        Enforced Standard
                      </dt>
                      <dd className="flex items-center gap-2 font-subheading text-sm font-bold text-maroon sm:col-span-8">
                        <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />
                        <span>
                          <EnomotiaText text={currentStep.standard} />
                        </span>
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                      <dt className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring sm:col-span-4">
                        Phase Checkpoint
                      </dt>
                      <dd className="font-body text-sm text-text sm:col-span-8">
                        {currentStep.phase} — Every suggestion logged from poll to pitch
                      </dd>
                    </div>
                  </dl>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SeasonalCadenceSection({ seasonalSchedule }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeWindowIdx, setActiveWindowIdx] = useState(0);
  const windowTabRefs = useRef([]);

  const windows = seasonalSchedule?.windows ?? [];
  if (!seasonalSchedule || windows.length === 0) return null;

  const activeWindow = windows[activeWindowIdx] ?? windows[0];

  const handleWindowKeyDown = (event, idx) => {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (idx + 1) % windows.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (idx - 1 + windows.length) % windows.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = windows.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    setActiveWindowIdx(next);
    windowTabRefs.current[next]?.focus();
  };

  return (
    <section
      id="seasonal-cadence"
      className="w-full scroll-mt-24 bg-section py-12 text-heading lg:py-28"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Mobile Layout (< lg) */}
        <div className="lg:hidden">
          <div>
            <p className="font-accent text-xl italic tracking-tight text-focus-ring">
              / {seasonalSchedule.eyebrow}
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight">
              <span className="text-heading">Recurring Community </span>
              <span className="text-focus-ring">Voting Windows.</span>
            </h2>
            <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
              <EnomotiaText text={seasonalSchedule.note} />
            </p>
          </div>

          {/* 2x2 Window Selector Pills */}
          <div
            role="tablist"
            aria-label="Seasonal community voting windows"
            className="mt-5 grid grid-cols-2 gap-2"
          >
            {windows.map((windowItem, idx) => {
              const isSelected = idx === activeWindowIdx;
              const shortTitle = MOBILE_WINDOW_TITLES[windowItem.code] ?? windowItem.title;
              const shortCadence = MOBILE_WINDOW_CADENCES[windowItem.code] ?? windowItem.cadence;

              return (
                <button
                  key={windowItem.code}
                  ref={(node) => {
                    windowTabRefs.current[idx] = node;
                  }}
                  id={`mobile-window-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`mobile-window-panel-${idx}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveWindowIdx(idx)}
                  onKeyDown={(event) => handleWindowKeyDown(event, idx)}
                  className={cn(
                    "flex min-h-[52px] w-full cursor-pointer flex-col justify-between rounded-xl px-3 py-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isSelected
                      ? "bg-maroon text-on-primary shadow-sm"
                      : "bg-background text-heading shadow-[0_6px_20px_rgba(34, 30, 30,0.04)] hover:bg-background/90",
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-1.5">
                    <span
                      className={cn(
                        "font-sports text-base leading-none tracking-wide tabular-nums",
                        isSelected ? "text-on-primary" : "text-maroon",
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-subheading text-[9px] font-bold uppercase tracking-[0.1em]",
                        isSelected ? "text-on-primary/85" : "text-focus-ring",
                      )}
                    >
                      {shortCadence}
                    </span>
                  </div>
                  <span className="mt-1 truncate font-subheading text-xs font-bold leading-snug">
                    {shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Fade-Up Active Window Floating Card */}
          <div className="mt-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={activeWindow.code}
                id={`mobile-window-panel-${activeWindowIdx}`}
                role="tabpanel"
                aria-labelledby={`mobile-window-tab-${activeWindowIdx}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl bg-gradient-to-b from-background via-background/95 to-background/85 p-4 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-maroon">
                    {activeWindow.code}
                  </span>
                  <span className="rounded-full bg-section px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                    {activeWindow.cadence}
                  </span>
                </div>

                <div className="mt-3 h-[2px] w-8 bg-maroon" aria-hidden="true" />

                <h3 className="mt-3 font-heading text-xl font-extrabold leading-snug text-heading">
                  {activeWindow.title}
                </h3>

                <p className="mt-2 font-body text-sm leading-relaxed text-text">
                  <EnomotiaText text={activeWindow.detail} />
                </p>

                {/* 2-Column Metric Chips */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-section p-3">
                    <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                      Cadence
                    </p>
                    <p className="mt-1 font-subheading text-xs font-bold text-heading">
                      {activeWindow.cadence}
                    </p>
                  </div>
                  <div className="rounded-xl bg-section p-3">
                    <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                      Cycle Scope
                    </p>
                    <p className="mt-1 font-subheading text-xs font-bold text-heading">
                      Cycle 01 · DIVUP5
                    </p>
                  </div>
                </div>

                {/* Window Stepper Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-divider/70 pt-3">
                  <span className="font-sports text-2xl leading-none tracking-wide text-muted tabular-nums">
                    {String(activeWindowIdx + 1).padStart(2, "0")}{" "}
                    <span className="font-subheading text-sm text-focus-ring">
                      / {String(windows.length).padStart(2, "0")}
                    </span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveWindowIdx((prev) => (prev - 1 + windows.length) % windows.length)
                      }
                      aria-label="Previous voting window"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveWindowIdx((prev) => (prev + 1) % windows.length)}
                      aria-label="Next voting window"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Layout (lg+ untouched verbatim) */}
        <div className="hidden lg:block">
          {/* Editorial Header */}
          <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
                / {seasonalSchedule.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                <span className="text-heading">Recurring Community </span>
                <span className="text-focus-ring">Voting Windows.</span>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="font-body text-sm leading-relaxed text-text sm:text-base">
                <EnomotiaText text={seasonalSchedule.note} />
              </p>
            </div>
          </RevealBlock>

          {/* Four-Column Borderless Fade-Up Editorial Strip Layout */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {windows.map((windowItem, idx) => (
              <RevealBlock key={windowItem.code} delay={idx * 0.08} className="h-full">
                <article className="flex h-full min-h-0 flex-col justify-between rounded-2xl border-0 bg-gradient-to-b from-background via-background/85 to-transparent p-5 pb-6 sm:min-h-[18rem] sm:p-7 sm:pb-10 lg:min-h-[21rem]">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-maroon">
                        {windowItem.code}
                      </span>
                      <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                        {windowItem.cadence}
                      </span>
                    </div>

                    <div className="mt-4 h-[2px] w-8 bg-maroon" aria-hidden="true" />

                    <h3 className="mt-5 font-heading text-xl font-extrabold leading-snug text-heading">
                      {windowItem.title}
                    </h3>

                    <p className="mt-3 font-body text-sm leading-relaxed text-text">
                      <EnomotiaText text={windowItem.detail} />
                    </p>
                  </div>

                  <div className="mt-8 flex items-baseline justify-between">
                    <span className="font-sports text-3xl leading-none tracking-wide text-muted/55 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                      Cycle 01
                    </span>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PrivateBallotGateSection({ privateSection }) {
  const [filterMode, setFilterMode] = useState("all");
  const filterTabRefs = useRef([]);
  const mobileFilterTabRefs = useRef([]);

  if (!privateSection) return null;

  const tiers = privateSection.eligibilityTiers ?? [];
  const eligibleTiers = tiers.filter((row) => row.eligible);
  const visibleTiers = filterMode === "eligible" ? eligibleTiers : tiers;

  const filterOptions = [
    { id: "all", label: `All Tiers (${String(tiers.length).padStart(2, "0")})` },
    { id: "eligible", label: `Ballot Eligible (${String(eligibleTiers.length).padStart(2, "0")})` },
  ];

  const handleFilterKeyDown = (event, idx, refList = filterTabRefs) => {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (idx + 1) % filterOptions.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (idx - 1 + filterOptions.length) % filterOptions.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = filterOptions.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    setFilterMode(filterOptions[next].id);
    refList.current[next]?.focus();
  };

  return (
    <section
      id={privateSection.id}
      className="w-full scroll-mt-24 bg-charcoal pt-14 pb-16 text-on-primary lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Mobile Layout (< lg) */}
        <div className="lg:hidden">
          <div>
            <p className="font-accent text-xl italic tracking-tight text-accent">
              / {privateSection.eyebrow}
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight">
              <span className="text-on-primary">Secret Ballot &amp; Election </span>
              <span className="text-accent">Governance.</span>
            </h2>
            <p className="mt-2.5 font-body text-sm leading-relaxed text-on-primary/75">
              <EnomotiaText text={privateSection.subtitle} inverted />
            </p>
          </div>

          {/* Compact Side-by-Side Tier / Lock Summary */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <div
              role="status"
              aria-live="polite"
              className="flex flex-col justify-between rounded-2xl bg-primary/65 p-3.5 ring-1 ring-on-primary/10"
            >
              <div className="flex items-center justify-between gap-1.5">
                <Lock size={13} className="shrink-0 text-accent" aria-hidden="true" />
                <span className="rounded-full bg-maroon px-2 py-0.5 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-on-primary">
                  Draft Gate
                </span>
              </div>
              <div className="mt-2.5">
                <p className="font-heading text-sm font-extrabold leading-snug text-on-primary">
                  {privateSection.gateStatus.label}
                </p>
                <p className="mt-1 font-body text-[11px] leading-snug text-on-primary/70">
                  Opens when entity banking activates.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-primary/65 p-3.5 ring-1 ring-on-primary/10">
              <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                Ballot Tiers
              </span>
              <div className="mt-2">
                <p className="font-sports text-2xl leading-none tracking-wide text-on-primary tabular-nums">
                  {String(eligibleTiers.length).padStart(2, "0")}{" "}
                  <span className="text-base text-accent">
                    / {String(tiers.length).padStart(2, "0")}
                  </span>
                </p>
                <p className="mt-1 font-body text-[11px] leading-snug text-on-primary/75">
                  Eligible from ₹300/yr to ₹50k/yr
                </p>
              </div>
            </div>
          </div>

          {/* Compact Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter membership tiers by secret ballot eligibility"
            className="mt-4 grid grid-cols-2 gap-1.5 rounded-full bg-primary/65 p-1"
          >
            {filterOptions.map((option, idx) => {
              const isActive = filterMode === option.id;
              return (
                <button
                  key={option.id}
                  ref={(node) => {
                    mobileFilterTabRefs.current[idx] = node;
                  }}
                  id={`mobile-tier-filter-${option.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="mobile-tier-eligibility-matrix"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setFilterMode(option.id)}
                  onKeyDown={(event) => handleFilterKeyDown(event, idx, mobileFilterTabRefs)}
                  className={cn(
                    "min-h-[44px] cursor-pointer rounded-full px-3 py-2 text-center font-subheading text-[11px] font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isActive
                      ? "bg-maroon text-on-primary"
                      : "bg-transparent text-on-primary/75 hover:text-on-primary",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Compact Tier Cards */}
          <ul
            id="mobile-tier-eligibility-matrix"
            role="tabpanel"
            aria-labelledby={`mobile-tier-filter-${filterMode}`}
            className="mt-3 space-y-2.5"
          >
            {visibleTiers.map((row) => (
              <li
                key={row.tier}
                className="rounded-2xl bg-primary/50 p-3.5 ring-1 ring-on-primary/10"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-extrabold leading-tight text-on-primary">
                      {row.tier}
                    </h3>
                    <p className="mt-0.5 font-subheading text-xs font-semibold text-on-primary/85 tabular-nums">
                      {row.cost}
                    </p>
                  </div>

                  {row.eligible ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-maroon px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-on-primary">
                      <CheckCircle2 size={11} aria-hidden="true" />
                      <span>Eligible</span>
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center rounded-full bg-on-primary/10 px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-accent">
                      Public Only
                    </span>
                  )}
                </div>

                <dl className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-charcoal/70 px-3 py-2">
                    <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-accent">
                      Ballot Access
                    </dt>
                    <dd className="mt-0.5 font-body text-xs leading-snug text-on-primary/85">
                      <EnomotiaText text={row.voteAccess} inverted />
                    </dd>
                  </div>
                  <div className="rounded-xl bg-charcoal/70 px-3 py-2">
                    <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-accent">
                      Standing
                    </dt>
                    <dd className="mt-0.5 font-body text-xs leading-snug text-on-primary/85">
                      <EnomotiaText text={row.electionAccess} inverted />
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>

          {/* Crisp CTA & Audit Footer */}
          <div className="mt-5 space-y-3">
            <Link
              href={ROUTES.JOIN}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-background px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>Join Voting Tiers</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <p className="text-center font-body text-xs text-on-primary/70">
              ✓ Secret Ballot Audited — Only quorum outcomes publish.
            </p>
          </div>
        </div>

        {/* Desktop Layout (lg+ untouched verbatim) */}
        <div className="hidden lg:block">
          {/* Top Contrast Header + Draft Lock Disclosure Banner */}
          <RevealBlock className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-accent text-2xl italic tracking-tight text-accent sm:text-[1.75rem]">
                / {privateSection.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                <span className="text-on-primary">Secret Ballot &amp; Election </span>
                <span className="text-accent">Governance.</span>
              </h2>
              <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-on-primary/75 sm:text-base">
                <EnomotiaText text={privateSection.subtitle} inverted />
              </p>
            </div>

            {/* Draft Lock Disclosure Banner */}
            <div className="lg:col-span-5">
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border-0 bg-primary/55 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-on-primary">
                    <Lock size={13} className="text-accent" aria-hidden="true" />
                    <span>{privateSection.gateStatus.badge}</span>
                  </span>
                  <span className="rounded-full bg-maroon px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                    Draft Gate
                  </span>
                </div>

                <p className="mt-3 font-heading text-lg font-extrabold text-on-primary">
                  {privateSection.gateStatus.label}
                </p>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-on-primary/75 sm:text-sm">
                  <EnomotiaText text={privateSection.gateStatus.detail} inverted />
                </p>
              </div>
            </div>
          </RevealBlock>

          {/* Inline Filter Toggle Bar */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              / Tier Eligibility &amp; Election Standing
            </p>

            <div
              role="tablist"
              aria-label="Filter membership tiers by secret ballot eligibility"
              className="flex w-full flex-wrap items-center gap-1.5 rounded-2xl bg-primary/60 p-1.5 sm:inline-flex sm:w-auto sm:rounded-full sm:p-1"
            >
              {filterOptions.map((option, idx) => {
                const isActive = filterMode === option.id;
                return (
                  <button
                    key={option.id}
                    ref={(node) => {
                      filterTabRefs.current[idx] = node;
                    }}
                    id={`tier-filter-${option.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="tier-eligibility-matrix"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setFilterMode(option.id)}
                    onKeyDown={(event) => handleFilterKeyDown(event, idx)}
                    className={cn(
                      "min-h-[44px] flex-1 cursor-pointer rounded-full border-0 px-3 py-2.5 text-center font-subheading text-[11px] font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:flex-initial sm:px-4 sm:tracking-[0.14em]",
                      isActive
                        ? "bg-maroon text-on-primary"
                        : "bg-transparent text-on-primary/70 hover:text-on-primary",
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Hairline Comparison Matrix */}
          <div
            id="tier-eligibility-matrix"
            role="tabpanel"
            aria-labelledby={`tier-filter-${filterMode}`}
            className="mt-5 border-t border-b border-on-primary/15"
          >
            {/* Mobile Tier Card List (< md) */}
            <ul className="divide-y divide-on-primary/15 md:hidden">
              {visibleTiers.map((row) => (
                <li key={row.tier} className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-lg font-extrabold text-on-primary">
                        {row.tier}
                      </h3>
                      <p className="mt-0.5 font-subheading text-xs font-semibold text-on-primary/90 tabular-nums">
                        {row.cost}
                      </p>
                    </div>
                    {row.eligible ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                        <CheckCircle2 size={12} aria-hidden="true" />
                        <span>Eligible</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-on-primary/10 px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                        Public Only
                      </span>
                    )}
                  </div>

                  <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-on-primary/10 pt-3">
                    <div>
                      <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                        Ballot Access
                      </dt>
                      <dd className="mt-1 font-body text-sm text-on-primary/80">
                        <EnomotiaText text={row.voteAccess} inverted />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                        Election Standing
                      </dt>
                      <dd className="mt-1 font-body text-sm text-on-primary/80">
                        <EnomotiaText text={row.electionAccess} inverted />
                      </dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>

            {/* Desktop Comparison Table (md+) */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-on-primary/15 font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                    <th scope="col" className="py-4 pr-6">
                      Membership Tier
                    </th>
                    <th scope="col" className="px-4 py-4">
                      Annual Contribution
                    </th>
                    <th scope="col" className="px-4 py-4">
                      Ballot Access
                    </th>
                    <th scope="col" className="px-4 py-4">
                      Election Standing
                    </th>
                    <th scope="col" className="py-4 pl-4 text-right">
                      Secret Ballot
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-on-primary/15">
                  {visibleTiers.map((row) => (
                    <tr key={row.tier} className="transition-colors hover:bg-primary/25">
                      <th
                        scope="row"
                        className="py-5 pr-6 font-heading text-lg font-extrabold text-on-primary"
                      >
                        {row.tier}
                      </th>
                      <td className="px-4 py-5 font-subheading text-sm font-semibold text-on-primary/90 tabular-nums">
                        {row.cost}
                      </td>
                      <td className="px-4 py-5 font-body text-sm text-on-primary/80">
                        <EnomotiaText text={row.voteAccess} inverted />
                      </td>
                      <td className="px-4 py-5 font-body text-sm text-on-primary/80">
                        <EnomotiaText text={row.electionAccess} inverted />
                      </td>
                      <td className="py-5 pl-4 text-right">
                        {row.eligible ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                            <CheckCircle2 size={12} aria-hidden="true" />
                            <span>Eligible</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-on-primary/10 px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                            Public Only
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Governance Footer + Primary CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <p className="font-body text-xs text-on-primary/70 sm:text-sm">
              ✓ Secret Ballot Audited — Individual ballots stay private; only quorum outcomes
              publish.
            </p>

            <Link
              href={ROUTES.JOIN}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-background px-8 py-3.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>Join Voting Tiers</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
