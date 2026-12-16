"use client";

import { useRef, useState } from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const TACTICAL_PHASES = [
  {
    code: "01",
    label: "Build-Up",
    zone: "Defensive Third • 3+2 Pivot",
    summary:
      "The goalkeeper and two center backs split wide while the holding #6 drops between channels to bait the first pressing wave cleanly before punching progressive vertical passes.",
    units: "GK • Center Backs • Deep Pivot #6",
    trigger: "Ball-side fullback inverts inside half-space",
  },
  {
    code: "02",
    label: "Pressing",
    zone: "Middle Third • 4-3-3 Trap",
    summary:
      "The #9 curves runs to cut off backward center-back switches while interior eights lock onto opposing midfield receivers, forcing rushed diagonal balls near the touchline.",
    units: "Striker #9 • Box-to-Box #8 • Interior #10",
    trigger: "Lateral pass toward opposing fullback triggers lock",
  },
  {
    code: "03",
    label: "Transition",
    zone: "Half-Space • Attacking Third",
    summary:
      "Once possession turns over in midfield, wide forwards attack the shoulder immediately while the #10 arrives on the half-turn to thread behind the back line within three passes.",
    units: "Wingers #7 & #11 • Playmaker #10",
    trigger: "Direct vertical forward run within 4 seconds of win",
  },
  {
    code: "04",
    label: "Set Rest",
    zone: "Defensive Transition • Compact Block",
    summary:
      "Even while sustaining final-third pressure, three defenders and the holding #6 hold rest-defense spacing at 30 meters to neutralize long clearances immediately.",
    units: "Back Four • Sweeper Keeper • #6",
    trigger: "Constant 2-over-1 cover on opposing center forward",
  },
];

export function SquadTacticalCorporateSection({ system }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);
  const currentPhase = TACTICAL_PHASES[activeIdx] ?? TACTICAL_PHASES[0];

  const handleTabKeyDown = (event, idx, refs = tabRefs) => {
    const len = TACTICAL_PHASES.length;
    let next = null;
    if (event.key === "ArrowRight") next = (idx + 1) % len;
    else if (event.key === "ArrowLeft") next = (idx - 1 + len) % len;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = len - 1;
    if (next === null) return;
    event.preventDefault();
    setActiveIdx(next);
    refs.current[next]?.focus();
  };

  return (
    <section className="w-full bg-charcoal py-12 text-on-primary lg:py-28">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Mobile & Tablet (< lg): High-Contrast Header + Crisp White KPIs & Active Phase Card */}
        <div className="space-y-4 lg:hidden">
          <div>
            <p className="font-accent text-lg italic tracking-tight text-accent">
              / Tactical Identity
            </p>
            <h2 className="mt-1 font-heading text-[1.65rem] font-extrabold leading-[1.08] tracking-tight sm:text-3xl">
              <span className="text-on-primary">How United Thamizhagam FC </span>
              <span className="text-accent">Sets Up on Matchday.</span>
            </h2>
            <p className="mt-2 font-body text-xs leading-relaxed text-on-primary/90 sm:text-sm">
              {system.description}
            </p>
          </div>

          {/* 2x2 High-Contrast White KPI Grid */}
          <dl className="grid grid-cols-2 gap-2.5">
            {system.specs.map((spec) => (
              <div
                key={`mob-${spec.label}`}
                className="rounded-2xl bg-background px-3.5 py-3 text-heading shadow-[0_14px_38px_rgba(0,0,0,0.22)]"
              >
                <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
                  {spec.label}
                </dt>
                <dd className="mt-1 font-heading text-lg font-extrabold leading-tight tracking-tight text-heading sm:text-xl">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* 4-Column Compact Phase Selector */}
          <div
            role="tablist"
            aria-label="Mobile matchday tactical phases"
            className="grid grid-cols-4 gap-1.5"
          >
            {TACTICAL_PHASES.map((phase, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={`mob-${phase.code}`}
                  ref={(node) => {
                    mobileTabRefs.current[idx] = node;
                  }}
                  id={`mobile-tactical-tab-${phase.code}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="mobile-tactical-tabpanel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx, mobileTabRefs)}
                  className={cn(
                    "flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-xl px-1 py-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                    isSelected
                      ? "bg-background text-heading shadow-sm"
                      : "border border-on-primary/25 bg-on-primary/12 text-on-primary hover:bg-maroon hover:text-on-primary",
                  )}
                >
                  <span className="font-subheading text-[10px] font-bold tabular-nums opacity-85">
                    {phase.code}
                  </span>
                  <span className="mt-0.5 font-subheading text-[10px] font-bold uppercase leading-tight tracking-[0.04em]">
                    {phase.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Crisp Floating White Active Phase Detail Card */}
          {currentPhase ? (
            <div
              id="mobile-tactical-tabpanel"
              role="tabpanel"
              aria-labelledby={`mobile-tactical-tab-${currentPhase.code}`}
              className="rounded-2xl bg-background p-4 text-heading shadow-[0_18px_44px_rgba(0,0,0,0.28)]"
            >
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon">
                Phase {currentPhase.code} • {currentPhase.zone}
              </p>
              <h3 className="mt-1.5 font-heading text-xl font-extrabold text-heading">
                {currentPhase.label} Execution
              </h3>
              <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                {currentPhase.summary}
              </p>

              <dl className="mt-3.5 grid grid-cols-1 gap-2 min-[390px]:grid-cols-2">
                <div className="rounded-xl bg-gradient-to-b from-section to-section/35 p-2.5">
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
                    Key Pitch Units
                  </dt>
                  <dd className="mt-1 font-body text-xs font-bold leading-snug text-heading">
                    {currentPhase.units}
                  </dd>
                </div>
                <div className="rounded-xl bg-gradient-to-b from-section to-section/35 p-2.5">
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
                    Tactical Trigger
                  </dt>
                  <dd className="mt-1 font-body text-xs font-bold leading-snug text-heading">
                    {currentPhase.trigger}
                  </dd>
                </div>
              </dl>
            </div>
          ) : null}
        </div>

        {/* Desktop (>= lg): Untouched Executive Split */}
        <div className="hidden lg:block">
          {/* Top Executive Header */}
          <RevealBlock className="grid grid-cols-1 items-end gap-8 border-b border-on-primary/15 pb-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-accent text-2xl italic tracking-tight text-accent sm:text-[1.75rem]">
                / Tactical Identity
              </p>
              <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
                <span className="block text-on-primary">How United Thamizhagam FC</span>
                <span className="block text-accent">Sets Up on Matchday.</span>
              </h2>
            </div>

            <p className="font-body text-sm leading-relaxed text-on-primary/75 sm:text-base lg:col-span-5 lg:col-start-8">
              {system.description}
            </p>
          </RevealBlock>

          {/* Corporate Split: Left Key System Metrics + Right Interactive Tactical Phase Tabs */}
          <RevealBlock
            delay={0.05}
            className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
          >
            {/* Left Hairline Metrics Ledger */}
            <dl className="divide-y divide-on-primary/15 border-b border-on-primary/15 lg:col-span-5">
              {system.specs.map((spec) => (
                <div key={spec.label} className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="shrink-0 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-accent">
                    {spec.label}
                  </dt>
                  <dd className="text-right font-heading text-xl font-extrabold tracking-tight text-on-primary sm:text-3xl">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Right Interactive Tactical Playbook Selector */}
            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="Matchday tactical phases"
                className="flex flex-wrap gap-2 border-b border-on-primary/15 pb-5"
              >
                {TACTICAL_PHASES.map((phase, idx) => {
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={phase.code}
                      ref={(node) => {
                        tabRefs.current[idx] = node;
                      }}
                      id={`tactical-tab-${phase.code}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="tactical-tabpanel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveIdx(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={cn(
                        "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                        isSelected
                          ? "bg-background text-heading"
                          : "bg-on-primary/10 text-on-primary/80 hover:bg-maroon hover:text-on-primary",
                      )}
                    >
                      <span className="tabular-nums opacity-70">{phase.code}</span>
                      <span>{phase.label}</span>
                    </button>
                  );
                })}
              </div>

              {currentPhase ? (
                <div
                  id="tactical-tabpanel"
                  role="tabpanel"
                  aria-labelledby={`tactical-tab-${currentPhase.code}`}
                  className="mt-6"
                >
                  <p className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-accent">
                    Phase {currentPhase.code} • {currentPhase.zone}
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold text-on-primary sm:text-3xl">
                    {currentPhase.label} Execution
                  </h3>
                  <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-on-primary/80 sm:text-base">
                    {currentPhase.summary}
                  </p>

                  <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-on-primary/15 pt-5 sm:grid-cols-2">
                    <div>
                      <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                        Key Pitch Units
                      </dt>
                      <dd className="mt-1 font-body text-xs font-semibold text-on-primary sm:text-sm">
                        {currentPhase.units}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                        Tactical Trigger
                      </dt>
                      <dd className="mt-1 font-body text-xs font-semibold text-on-primary sm:text-sm">
                        {currentPhase.trigger}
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
