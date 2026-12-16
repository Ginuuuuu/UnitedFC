"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const TRIAL_POSITIONS = [
  {
    code: "GK",
    title: "Sweeper Goalkeeper",
    focus:
      "Commanding box sweeps, composed first-touch distribution, and aerial clean claims under high press.",
    window: "Pre-DIVUP 10-Match Block",
    assessment: "11v11 Live Shot-Stopping & Distribution",
  },
  {
    code: "CB",
    title: "Ball-Playing Center Back",
    focus:
      "Maintaining a compact 30m high line, winning 1v1 duels in wide channels, and breaking first-line pressure.",
    window: "Pre-DIVUP 10-Match Block",
    assessment: "Defensive Line Coordination & Progressive Pass",
  },
  {
    code: "HOLDING 6",
    title: "Deep Holding Midfielder",
    focus:
      "Screening central pockets, scanning before reception, and dictating tempo transitions across 90 minutes.",
    window: "Pre-DIVUP 10-Match Block",
    assessment: "Midfield Screening & Half-Turn Switching",
  },
  {
    code: "#9",
    title: "Center Forward",
    focus:
      "Triggering pressing angles up front, pinning both center backs, and finishing decisively inside the six-yard corridor.",
    window: "Pre-DIVUP 10-Match Block",
    assessment: "Pressing Discipline & First-Time Finishing",
  },
];

export function SquadTrialsCorporateSection({ trialsBanner }) {
  const [selectedPosIdx, setSelectedPosIdx] = useState(0);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);
  const currentPos = TRIAL_POSITIONS[selectedPosIdx] ?? TRIAL_POSITIONS[0];

  const handleTabKeyDown = (event, idx, refs = tabRefs) => {
    const len = TRIAL_POSITIONS.length;
    let next = null;
    if (event.key === "ArrowRight") next = (idx + 1) % len;
    else if (event.key === "ArrowLeft") next = (idx - 1 + len) % len;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = len - 1;
    if (next === null) return;
    event.preventDefault();
    setSelectedPosIdx(next);
    refs.current[next]?.focus();
  };

  return (
    <section
      id="trials"
      className="w-full scroll-mt-24 bg-charcoal pt-12 pb-28 text-on-primary lg:py-32"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Mobile & Tablet (< lg): High-Contrast Header + Side-by-Side CTAs + 4-Col Slot Tabs + Crisp White Spec Card */}
        <div className="space-y-4 lg:hidden">
          <div>
            <p className="font-accent text-lg italic tracking-tight text-accent">
              / Open Selection • DIVUP Cycle
            </p>
            <h2 className="mt-1 font-heading text-[1.65rem] font-extrabold leading-[1.08] tracking-tight sm:text-3xl">
              <span className="text-on-primary">Think You Belong in This </span>
              <span className="text-accent">Dressing Room?</span>
            </h2>
            <p className="mt-2 font-body text-xs leading-relaxed text-on-primary/90 sm:text-sm">
              {trialsBanner.description}
            </p>

            {/* Side-by-Side Compact Action Buttons */}
            <div className="mt-4 flex items-center gap-2.5">
              <Link
                href={trialsBanner.ctaHref}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-background px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <span>{trialsBanner.ctaLabel}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>

              <a
                href="#roster"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-on-primary/35 bg-on-primary/15 px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.12em] text-on-primary transition-colors hover:border-maroon hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <span>Inspect Roster</span>
              </a>
            </div>
          </div>

          {/* Priority Selection Header + 4-Column Slot Tabs */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center justify-between gap-2">
              <p className="font-accent text-base italic text-on-primary">
                / Priority Selection Slots
              </p>
              <span className="shrink-0 rounded-full border border-on-primary/30 bg-on-primary/15 px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.08em] text-on-primary">
                Zero Fee • 100% Merit
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Mobile open trial priority positions"
              className="grid grid-cols-4 gap-1.5"
            >
              {TRIAL_POSITIONS.map((pos, idx) => {
                const isSelected = idx === selectedPosIdx;
                return (
                  <button
                    key={`mob-${pos.code}`}
                    ref={(node) => {
                      mobileTabRefs.current[idx] = node;
                    }}
                    id={`mobile-trials-tab-${pos.code}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="mobile-trials-tabpanel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedPosIdx(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx, mobileTabRefs)}
                    className={cn(
                      "flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl px-1 py-2 text-center font-subheading text-[10px] font-bold uppercase leading-tight tracking-[0.05em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring min-[390px]:text-[11px]",
                      isSelected
                        ? "bg-background text-heading shadow-sm"
                        : "border border-on-primary/25 bg-on-primary/12 text-on-primary hover:bg-maroon hover:text-on-primary",
                    )}
                  >
                    {pos.code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Floating White Active Slot Card for High Mobile Visibility */}
          {currentPos ? (
            <div
              id="mobile-trials-tabpanel"
              role="tabpanel"
              aria-labelledby={`mobile-trials-tab-${currentPos.code}`}
              className="rounded-2xl bg-background p-4 text-heading shadow-[0_18px_44px_rgba(0,0,0,0.28)]"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-xl font-extrabold text-heading">
                  {currentPos.title}
                </h3>
                <span className="shrink-0 rounded-full bg-maroon px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-on-primary">
                  {currentPos.code}
                </span>
              </div>
              <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                {currentPos.focus}
              </p>

              <dl className="mt-3.5 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-gradient-to-b from-section to-section/35 p-2.5">
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-maroon">
                    Selection Window
                  </dt>
                  <dd className="mt-1 font-body text-xs font-bold leading-snug text-heading">
                    {currentPos.window}
                  </dd>
                </div>
                <div className="rounded-xl bg-gradient-to-b from-section to-section/35 p-2.5">
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-maroon">
                    Home Complex
                  </dt>
                  <dd className="mt-1 font-body text-xs font-bold leading-snug text-heading">
                    Chennai Grassroots Complex
                  </dd>
                </div>
                <div className="col-span-2 rounded-xl bg-gradient-to-b from-section to-section/35 px-3 py-2.5">
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-maroon">
                    Match Assessment
                  </dt>
                  <dd className="mt-1 font-body text-xs font-bold leading-snug text-heading">
                    {currentPos.assessment}
                  </dd>
                </div>
              </dl>
            </div>
          ) : null}
        </div>

        {/* Desktop (>= lg): Untouched Executive Layout */}
        <div className="hidden lg:block">
          <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Executive CTA Column */}
            <div className="lg:col-span-5">
              <p className="font-accent text-2xl italic tracking-tight text-accent sm:text-[1.75rem]">
                / Open Selection • DIVUP Cycle
              </p>
              <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.35rem]">
                <span className="block text-on-primary">Think You Belong in This</span>
                <span className="block text-accent">Dressing Room?</span>
              </h2>
              <p className="mt-5 max-w-xl font-body text-sm leading-relaxed text-on-primary/75 sm:text-base">
                {trialsBanner.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href={trialsBanner.ctaHref}
                  className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-background px-8 py-3.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span>{trialsBanner.ctaLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>

                <a
                  href="#roster"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap py-3 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-on-primary/80 underline decoration-on-primary/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span>Inspect Squad Roster</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Position Selector + Hairline Trial Ledger */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-on-primary/15 pb-3">
                <p className="font-accent text-xl italic text-on-primary sm:text-2xl">
                  / Priority Selection Slots
                </p>
                <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                  Zero Trial Fee • 100% Merit
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Open trial priority positions"
                className="mt-5 flex flex-wrap gap-2 border-b border-on-primary/15 pb-5"
              >
                {TRIAL_POSITIONS.map((pos, idx) => {
                  const isSelected = idx === selectedPosIdx;
                  return (
                    <button
                      key={pos.code}
                      ref={(node) => {
                        tabRefs.current[idx] = node;
                      }}
                      id={`trials-tab-${pos.code}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="trials-tabpanel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setSelectedPosIdx(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={cn(
                        "inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                        isSelected
                          ? "bg-background text-heading"
                          : "bg-on-primary/10 text-on-primary/80 hover:bg-maroon hover:text-on-primary",
                      )}
                    >
                      {pos.code}
                    </button>
                  );
                })}
              </div>

              {currentPos ? (
                <div
                  id="trials-tabpanel"
                  role="tabpanel"
                  aria-labelledby={`trials-tab-${currentPos.code}`}
                  className="mt-6"
                >
                  <h3 className="font-heading text-2xl font-extrabold text-on-primary sm:text-3xl">
                    {currentPos.title}
                  </h3>
                  <p className="mt-2.5 font-body text-sm leading-relaxed text-on-primary/80 sm:text-base">
                    {currentPos.focus}
                  </p>

                  <dl className="mt-7 divide-y divide-on-primary/15 border-t border-b border-on-primary/15 text-xs sm:text-sm">
                    <div className="flex flex-col gap-1 py-3.5 min-[400px]:flex-row min-[400px]:items-baseline min-[400px]:justify-between min-[400px]:gap-4">
                      <dt className="shrink-0 font-subheading font-bold uppercase tracking-[0.14em] text-accent">
                        Selection Window
                      </dt>
                      <dd className="font-body font-semibold text-on-primary min-[400px]:text-right">
                        {currentPos.window}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3.5 min-[400px]:flex-row min-[400px]:items-baseline min-[400px]:justify-between min-[400px]:gap-4">
                      <dt className="shrink-0 font-subheading font-bold uppercase tracking-[0.14em] text-accent">
                        Match Assessment
                      </dt>
                      <dd className="font-body font-semibold text-on-primary min-[400px]:text-right">
                        {currentPos.assessment}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3.5 min-[400px]:flex-row min-[400px]:items-baseline min-[400px]:justify-between min-[400px]:gap-4">
                      <dt className="shrink-0 font-subheading font-bold uppercase tracking-[0.14em] text-accent">
                        Home Complex
                      </dt>
                      <dd className="font-body font-semibold text-on-primary min-[400px]:text-right">
                        Chennai Grassroots Complex
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : null}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
