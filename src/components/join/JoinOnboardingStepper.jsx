"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const MOBILE_STEP_TAGS = {
  "01": "Preview",
  "02": "Intent",
  "03": "Gateway",
  "04": "Ballot",
};

export function JoinOnboardingStepper({ steps }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef([]);
  const current = steps[activeIdx] ?? steps[0];

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % steps.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + steps.length) % steps.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = steps.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIdx(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="onboarding" className="scroll-mt-24 bg-background py-14 text-heading lg:py-28">
      {/* Compact Mobile Stepper (< lg) */}
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:hidden">
        <p className="font-accent text-lg italic tracking-tight text-focus-ring">
          / Pre-Launch Onboarding
        </p>
        <h2 className="mt-1.5 font-heading text-[1.75rem] font-extrabold leading-[1.08] tracking-tight">
          <span className="block text-heading">Four Steps From Tier Interest</span>
          <span className="block text-focus-ring">to Verified Ballot.</span>
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-divider/50 bg-section/70 px-3.5 py-2.5">
            <p className="font-heading text-xl font-extrabold tracking-tight text-focus-ring">
              04 Steps
            </p>
            <p className="mt-0.5 font-body text-[11px] leading-snug text-text">
              Pre-gateway onboarding
            </p>
          </div>
          <div className="rounded-2xl border border-divider/50 bg-section/70 px-3.5 py-2.5">
            <p className="font-heading text-xl font-extrabold tracking-tight text-focus-ring">
              ₹0 Early
            </p>
            <p className="mt-0.5 font-body text-[11px] leading-snug text-text">
              Zero pre-launch charging
            </p>
          </div>
        </div>

        {/* Horizontal Numbered Step Pills 01..04 */}
        <div
          role="tablist"
          aria-label="Pre-launch onboarding stages"
          className="mt-5 grid grid-cols-4 gap-1.5"
        >
          {steps.map((step, idx) => {
            const isSelected = idx === activeIdx;
            const shortTag = MOBILE_STEP_TAGS[step.number] ?? step.phase;
            return (
              <button
                key={step.number}
                id={`mobile-onboarding-tab-${step.number}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`mobile-onboarding-panel-${step.number}`}
                aria-label={`Stage ${step.number}: ${step.title}`}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-2xl border px-1.5 py-2 text-center transition-all focus-visible:outline-2 focus-visible:outline-focus-ring",
                  isSelected
                    ? "border-primary bg-primary text-on-primary shadow-[0_10px_24px_rgba(34, 30, 30,0.16)]"
                    : "border-divider/60 bg-section/70 text-text hover:text-heading",
                )}
              >
                <span className="font-sports text-sm font-extrabold leading-none tabular-nums">
                  {step.number}
                </span>
                <span
                  className={cn(
                    "mt-1 font-subheading text-[9.5px] font-bold uppercase tracking-[0.06em]",
                    isSelected ? "text-on-primary/90" : "text-muted",
                  )}
                >
                  {shortTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Instant Active Step Fade-Up Card */}
        {current ? (
          <div className="mt-3.5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.number}
                id={`mobile-onboarding-panel-${current.number}`}
                role="tabpanel"
                aria-labelledby={`mobile-onboarding-tab-${current.number}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-divider/60 bg-gradient-to-b from-section via-section/50 to-background p-5 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-focus-ring shadow-xs">
                    Stage {current.number} • {current.phase}
                  </span>
                  <span className="font-subheading text-[11px] font-bold tabular-nums text-muted">
                    {activeIdx + 1} / {steps.length}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-extrabold leading-snug text-heading">
                  {current.title}
                </h3>
                <p className="mt-2 font-body text-xs leading-relaxed text-text">
                  {current.description}
                </p>

                <div className="mt-3.5 rounded-xl bg-background/90 px-3.5 py-2.5">
                  <p className="font-body text-[11.5px] font-semibold leading-snug text-heading">
                    <span className="mr-1.5 font-subheading text-[10px] uppercase tracking-[0.12em] text-focus-ring">
                      Note:
                    </span>
                    <EnomotiaText text={current.note} />
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIdx((prev) => (prev - 1 + steps.length) % steps.length)
                      }
                      aria-label="Previous onboarding step"
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-divider/60 bg-background text-heading transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-focus-ring"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((prev) => (prev + 1) % steps.length)}
                      aria-label="Next onboarding step"
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-divider/60 bg-background text-heading transition-colors hover:bg-section focus-visible:outline-2 focus-visible:outline-focus-ring"
                    >
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <a
                    href="#join-registration"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-focus-ring px-4 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.12em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-focus-ring"
                  >
                    <span>Proceed to Sign-Up</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : null}
      </div>

      {/* Desktop Layout (lg+) — Unchanged */}
      <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid lg:grid-cols-12 lg:gap-16">
        {/* Left Corporate Header & Key Metrics */}
        <div className="lg:col-span-5">
          <RevealBlock>
            <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
              / Pre-Launch Onboarding
            </p>
            <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              <span className="block text-heading">Four Steps From Tier Interest</span>
              <span className="block text-focus-ring">to Verified Ballot.</span>
            </h2>
            <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
              Provisional supporter sign-up records your tier preference without charging a single
              rupee early — switching seamlessly to live membership activation once entity banking
              and payment gateway onboarding complete.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <dt className="font-heading text-3xl font-extrabold tracking-tight text-focus-ring sm:text-4xl">
                  04 Steps
                </dt>
                <dd className="mt-1.5 font-body text-xs leading-snug text-text">
                  Structured pre-gateway onboarding sequence
                </dd>
              </div>
              <div>
                <dt className="font-heading text-3xl font-extrabold tracking-tight text-focus-ring sm:text-4xl">
                  ₹0 Early
                </dt>
                <dd className="mt-1.5 font-body text-xs leading-snug text-text">
                  Zero online charging before legal activation
                </dd>
              </div>
            </dl>
          </RevealBlock>
        </div>

        {/* Right Interactive Stepper & Hairline Milestone Dossier */}
        <div className="lg:col-span-7">
          <RevealBlock delay={0.05}>
            {/* Step Selector Pills */}
            <div
              role="tablist"
              aria-label="Pre-launch onboarding stages"
              className="flex flex-wrap gap-2 border-b border-divider pb-5"
            >
              {steps.map((step, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={step.number}
                    ref={(node) => {
                      tabRefs.current[idx] = node;
                    }}
                    id={`onboarding-tab-${step.number}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`onboarding-panel-${step.number}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={cn(
                      "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                      isSelected
                        ? "bg-primary text-on-primary"
                        : "bg-section text-text hover:text-maroon",
                    )}
                  >
                    <span className="tabular-nums opacity-75">{step.number}</span>
                    <span>{step.phase}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Spotlight + Full Sequential Overview */}
            {current ? (
              <div
                id={`onboarding-panel-${current.number}`}
                role="tabpanel"
                aria-labelledby={`onboarding-tab-${current.number}`}
                className="mt-6 border-b border-divider pb-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-subheading text-xs font-bold uppercase tracking-[0.16em] text-focus-ring">
                    Stage {current.number} • {current.phase}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-2xl font-extrabold text-heading sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                  {current.description}
                </p>
                <p className="mt-4 font-body text-xs font-semibold text-heading">
                  <span className="mr-1.5 font-subheading text-[10px] uppercase tracking-[0.14em] text-focus-ring">
                    Compliance Note:
                  </span>
                  <EnomotiaText text={current.note} />
                </p>
              </div>
            ) : null}

            {/* Hairline All-Steps Sequence List */}
            <div className="divide-y divide-divider">
              {steps.map((step, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="group grid min-h-[44px] w-full cursor-pointer grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-3 gap-y-1 py-3.5 text-left transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:grid-cols-[2.5rem_1fr_auto] sm:items-center sm:gap-4"
                  >
                    <span
                      className={cn(
                        "pt-0.5 font-subheading text-xs font-bold tabular-nums sm:pt-0",
                        isSelected ? "text-focus-ring" : "text-muted group-hover:text-maroon",
                      )}
                    >
                      {step.number}
                    </span>
                    <span
                      className={cn(
                        "min-w-0 font-heading text-sm font-bold sm:text-base",
                        isSelected ? "text-heading" : "text-text/75 group-hover:text-maroon",
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="col-start-2 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-muted sm:col-start-auto">
                      {step.phase}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <a
                href="#join-registration"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-focus-ring px-6 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-focus-ring sm:w-auto"
              >
                <span>Proceed to Registration</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <p className="font-accent text-sm italic text-focus-ring">✓ Zero Early Billing</p>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
