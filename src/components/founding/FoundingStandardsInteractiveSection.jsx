"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const STANDARD_METADATA = {
  "STD-01": {
    tag: "Transparency Ledger",
    scope: "Public Seats, Scores & Financial Stubs",
  },
  "STD-02": {
    tag: "Meritocratic Trials",
    scope: "150/150 Player Evaluations & DIVUP5",
  },
  "STD-03": {
    tag: "Supporter Democracy",
    scope: "Secret Ballots & Audited Annual Reports",
  },
  "STD-04": {
    tag: "Open Club Pathways",
    scope: "Sponsorship, Membership, Players & Crew",
  },
};

export function FoundingStandardsInteractiveSection({ principles }) {
  const prefersReducedMotion = useReducedMotion();
  const items = principles?.items ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const panelRef = useRef(null);

  if (items.length === 0) return null;

  const currentItem = items[activeIndex] ?? items[0];
  const currentMeta = STANDARD_METADATA[currentItem.code] ?? {
    tag: "Club Standard",
    scope: "Institutional Charter Governance",
  };

  const handleSelectStandard = (idx) => {
    setActiveIndex(idx);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  const handleStep = (direction) => {
    setActiveIndex((prev) => (prev + direction + items.length) % items.length);
  };

  const handleTabKeyDown = (event, idx) => {
    let next = null;
    if (event.key === "ArrowRight") next = (idx + 1) % items.length;
    else if (event.key === "ArrowLeft") next = (idx - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="founding-principles"
      className="scroll-mt-24 overflow-x-clip bg-background py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Mobile & Tablet (< lg): Side-by-Side Metrics + 4-Pill Deck + Instant Enforcement Stage */}
        <div className="space-y-5 lg:hidden">
          <div>
            <p className="font-subheading text-base italic tracking-wide text-focus-ring">
              / Guardrail Architecture
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight">
              <span className="text-heading">Standards Inside the </span>
              <span className="text-focus-ring">Crest.</span>
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-text">
              {principles.subtitle}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-gradient-to-b from-section via-section/90 to-transparent px-4 py-3.5 text-center">
                <p className="font-heading text-3xl font-extrabold leading-none tracking-tight text-maroon">
                  04
                </p>
                <p className="mt-1.5 font-body text-[11px] font-medium text-muted">
                  Non-Negotiable Rules
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-b from-section via-section/90 to-transparent px-4 py-3.5 text-center">
                <p className="font-heading text-3xl font-extrabold leading-none tracking-tight text-heading">
                  2047
                </p>
                <p className="mt-1.5 font-body text-[11px] font-medium text-muted">
                  Institutional Horizon
                </p>
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Mobile enforced institutional standards"
            className="grid grid-cols-4 gap-1.5"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`${item.code}-mob-tab`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "relative flex min-h-[48px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl px-1 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                    isSelected
                      ? "bg-gradient-to-b from-charcoal to-charcoal/90 text-on-primary"
                      : "bg-gradient-to-b from-section via-section/85 to-transparent text-heading",
                  )}
                >
                  <span
                    className={cn(
                      "font-subheading text-[11px] font-bold uppercase tracking-[0.1em]",
                      isSelected ? "text-on-primary" : "text-maroon",
                    )}
                  >
                    {item.code}
                  </span>
                  <ShieldCheck
                    size={12}
                    aria-hidden="true"
                    className={cn("mt-1", isSelected ? "text-on-primary/80" : "text-focus-ring")}
                  />
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl bg-gradient-to-b from-section via-section/90 to-transparent p-5 pb-6"
          >
            {prefersReducedMotion ? (
              <MobileStandardStage
                item={currentItem}
                meta={currentMeta}
                index={activeIndex}
                total={items.length}
                onStep={handleStep}
              />
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${currentItem.code}-mob-stage`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <MobileStandardStage
                    item={currentItem}
                    meta={currentMeta}
                    index={activeIndex}
                    total={items.length}
                    onStep={handleStep}
                  />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Desktop (lg+): Untouched Header + 4-Column Deck + Enforcement Stage */}
        <div className="hidden lg:block">
          {/* Top Executive Header With Outline-Free Soft Tonal Metrics */}
          <RevealBlock className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
                / Guardrail Architecture
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
                <span className="text-heading">Standards Inside the </span>
                <span className="text-focus-ring">Crest.</span>
              </h2>
              <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                {principles.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5">
              <div className="rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent px-6 py-4">
                <p className="font-heading text-3xl font-extrabold tracking-tight text-maroon sm:text-4xl">
                  04
                </p>
                <p className="mt-1 font-body text-xs text-muted">Non-Negotiable Rules</p>
              </div>
              <div className="rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent px-6 py-4">
                <p className="font-heading text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
                  2047
                </p>
                <p className="mt-1 font-body text-xs text-muted">Institutional Horizon</p>
              </div>
            </div>
          </RevealBlock>

          {/* 4-Column Interactive Corporate Guardrail Deck (Outline-Free Fading Cards) */}
          <div
            role="tablist"
            aria-label="Enforced institutional standards"
            className="mt-11 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const meta = STANDARD_METADATA[item.code] ?? { tag: "Standard", scope: "" };

              return (
                <button
                  key={item.code}
                  ref={(node) => {
                    tabRefs.current[idx] = node;
                  }}
                  id={`std-tab-${item.code}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="std-enforcement-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectStandard(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "group relative flex min-h-[7.5rem] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-0 p-4 text-left shadow-none transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:min-h-[10rem] sm:p-5 lg:min-h-[11.5rem] lg:p-6",
                    isSelected
                      ? "bg-gradient-to-b from-charcoal via-charcoal to-charcoal/85 text-on-primary"
                      : "bg-gradient-to-b from-section via-section/90 to-transparent text-heading hover:from-surface/75",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 right-0 left-0 h-[3px] transition-opacity duration-200",
                      isSelected
                        ? "bg-maroon opacity-100"
                        : "bg-maroon/40 opacity-0 group-hover:opacity-100",
                    )}
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-subheading text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em]",
                        isSelected ? "text-on-primary/80" : "text-maroon",
                      )}
                    >
                      {item.code}
                    </span>
                    <ShieldCheck
                      size={15}
                      aria-hidden="true"
                      className={isSelected ? "text-on-primary/90" : "text-focus-ring"}
                    />
                  </div>

                  <div className="mt-3 sm:mt-4">
                    <h3
                      className={cn(
                        "font-heading text-sm font-extrabold leading-snug sm:text-lg lg:text-xl",
                        isSelected ? "text-on-primary" : "text-heading group-hover:text-maroon",
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-1.5 font-body text-[11px] sm:mt-2 sm:text-xs",
                        isSelected ? "text-on-primary/75" : "text-text",
                      )}
                    >
                      {meta.tag}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Lower Outline-Free Fading Executive Enforcement Stage */}
          <div
            ref={panelRef}
            id="std-enforcement-panel"
            role="tabpanel"
            aria-labelledby={`std-tab-${currentItem.code}`}
            aria-live="polite"
            className="mt-5 scroll-mt-24 rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent p-6 pb-10 shadow-none sm:p-10"
          >
            {prefersReducedMotion ? (
              <StandardStageContent
                item={currentItem}
                meta={currentMeta}
                index={activeIndex}
                total={items.length}
                onStep={handleStep}
              />
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentItem.code}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <StandardStageContent
                    item={currentItem}
                    meta={currentMeta}
                    index={activeIndex}
                    total={items.length}
                    onStep={handleStep}
                  />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileStandardStage({ item, meta, index, total, onStep }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 rounded-md bg-maroon px-2 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
            {item.code}
          </span>
          <span className="truncate font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-focus-ring">
            {meta.tag}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous institutional standard"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-background/90 text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={14} aria-hidden="true" />
          </button>
          <span className="min-w-[2.5rem] text-center font-sports text-base tracking-wider text-heading tabular-nums">
            {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next institutional standard"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-background/90 text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
          >
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div>
        <h3 className="font-heading text-xl font-extrabold leading-snug text-heading">
          {item.title}
        </h3>
        <p className="mt-2 font-body text-xs leading-relaxed text-text">{item.detail}</p>
      </div>

      <div className="rounded-2xl bg-gradient-to-b from-background/95 via-background/85 to-background/40 p-4">
        <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon">
          Verification &amp; Enforcement Protocol
        </p>
        <div className="mt-2.5 flex items-start gap-2">
          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-maroon" aria-hidden="true" />
          <p className="font-body text-xs font-bold leading-relaxed text-heading">
            <EnomotiaText text={item.enforcement} />
          </p>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2">
          <div className="rounded-xl bg-section/70 px-3 py-2.5">
            <p className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-focus-ring">
              Applicable Scope
            </p>
            <p className="mt-0.5 font-body text-[11px] font-semibold text-heading">{meta.scope}</p>
          </div>
          <div className="rounded-xl bg-section/70 px-3 py-2.5">
            <p className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-focus-ring">
              Compliance Status
            </p>
            <p className="mt-0.5 font-body text-[11px] font-semibold text-success">
              Active Charter Guardrail • Zero Exemptions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StandardStageContent({ item, meta, index, total, onStep }) {
  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left Rule Specification */}
      <div className="flex flex-col justify-between lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-maroon px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-on-primary">
              {item.code}
            </span>
            <span className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-focus-ring">
              {meta.tag} • Enforced Standard
            </span>
          </div>

          <h3 className="mt-5 font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
            {item.title}
          </h3>

          <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
            {item.detail}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 sm:justify-start sm:gap-4">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous institutional standard"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border-0 bg-background/85 px-3.5 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:px-4"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Prev</span>
          </button>

          <span className="font-sports text-xl tracking-wider text-heading tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next institutional standard"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border-0 bg-background/85 px-3.5 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:px-4"
          >
            <span>Next</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Right Enforcement Mechanism Panel (Outline-Free) */}
      <div className="rounded-2xl border-0 bg-gradient-to-b from-background/95 via-background/85 to-background/40 p-6 pb-8 lg:col-span-5">
        <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-maroon">
          Verification &amp; Enforcement Protocol
        </p>

        <div className="mt-3 flex items-start gap-2.5">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-maroon" aria-hidden="true" />
          <p className="font-body text-sm font-bold leading-relaxed text-heading sm:text-base">
            <EnomotiaText text={item.enforcement} />
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-2.5 pt-2">
          <div className="rounded-xl bg-section/70 px-4 py-3">
            <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
              Applicable Scope
            </p>
            <p className="mt-1 font-body text-xs font-semibold text-heading">{meta.scope}</p>
          </div>
          <div className="rounded-xl bg-section/70 px-4 py-3">
            <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
              Compliance Status
            </p>
            <p className="mt-1 font-body text-xs font-semibold text-success">
              Active Charter Guardrail • Zero Exemptions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
