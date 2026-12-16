"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FOOTBALL_SPONSORS, JOURNEY_DATA } from "@/data/home";
import { cn } from "@/lib/utils";
import styles from "./HomeSections.module.css";

const KEY_FIGURES = [
  {
    value: "2026",
    label: "Founded",
    fullLabel: "Founded in Chennai",
    detail: "Established in Chennai with a long-horizon Project 2047 roadmap.",
  },
  {
    value: "5 Tiers",
    label: "DIVUP",
    fullLabel: "DIVUP Progression",
    detail: "Merit-based climb across five structured divisions from grassroots up.",
  },
  {
    value: "100%",
    label: "Fan-Owned",
    fullLabel: "Supporter-Owned",
    detail: "Member-governed constitution where supporters shape key club votes.",
  },
];

export function JourneySection() {
  const [selectedMetricIdx, setSelectedMetricIdx] = useState(0);
  const activeFigure = KEY_FIGURES[selectedMetricIdx] ?? KEY_FIGURES[0];

  return (
    <section
      aria-labelledby="home-journey-heading"
      className="relative overflow-x-clip bg-gradient-to-b from-background via-section/30 to-background pt-14 pb-6 md:pt-28 md:pb-8 lg:pt-32 lg:pb-10"
    >
      {/* Mobile Only (< md): Compact Floating Card + 3-Up Interactive Metric Strip */}
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] md:hidden">
        <div className="rounded-2xl bg-background p-5 shadow-[0_16px_44px_rgba(34, 30, 30,0.07)]">
          <div className="flex items-center justify-between gap-2">
            <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              {JOURNEY_DATA.eyebrow}
            </p>
            <span className="rounded-[6px] bg-section px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-text">
              Est. 2026
            </span>
          </div>

          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight text-heading">
            {JOURNEY_DATA.titleLines[0]}{" "}
            <span className="text-primary">{JOURNEY_DATA.titleLines[1]}</span>
          </h2>

          <p className="mt-3 font-body text-sm leading-relaxed text-text">
            {JOURNEY_DATA.description}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2" role="tablist" aria-label="Club highlights">
            {KEY_FIGURES.map((item, idx) => {
              const isSelected = idx === selectedMetricIdx;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedMetricIdx(idx)}
                  className={cn(
                    "flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-xl bg-gradient-to-b from-section to-section/30 px-2 py-2.5 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isSelected
                      ? "ring-1 ring-primary/35 shadow-[0_8px_20px_rgba(34, 30, 30,0.06)]"
                      : "opacity-80 hover:opacity-100",
                  )}
                >
                  <span className="font-sports text-xl leading-none tracking-wide text-primary tabular-nums">
                    {item.value}
                  </span>
                  <span className="mt-1 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-heading">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            role="tabpanel"
            className="mt-3 rounded-xl bg-gradient-to-b from-section/80 to-section/25 px-3.5 py-2.5 font-body text-xs leading-snug text-text"
          >
            <span className="font-semibold text-heading">{activeFigure.fullLabel}:</span>{" "}
            {activeFigure.detail}
          </p>

          <div className="mt-5">
            <Link
              href={JOURNEY_DATA.ctaHref}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>{JOURNEY_DATA.ctaLabel}</span>
              <ArrowRight size={15} className="text-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Tapered Partner Lead-In */}
        <div className="mt-10 flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-divider" />
          <p className="shrink-0 font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-text/75">
            {FOOTBALL_SPONSORS.eyebrow}
          </p>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-divider" />
        </div>
      </div>

      {/* Desktop & Tablet (md+): Untouched Corporate Section */}
      <div className={`${styles.container} hidden md:block`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
            {JOURNEY_DATA.eyebrow}
          </p>

          <h2
            id="home-journey-heading"
            className="mt-4 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-heading sm:text-5xl lg:text-[clamp(2.85rem,4.4vw,4.25rem)]"
          >
            {JOURNEY_DATA.titleLines[0]}{" "}
            <span className="text-primary">{JOURNEY_DATA.titleLines[1]}</span>
          </h2>

          <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-text sm:text-lg">
            {JOURNEY_DATA.description}
          </p>

          <div className="mt-8">
            <Link
              href={JOURNEY_DATA.ctaHref}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-primary px-8 py-3.5 font-subheading text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:text-base"
            >
              <span>{JOURNEY_DATA.ctaLabel}</span>
              <ArrowRight size={17} className="text-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Minimal Corporate Metrics Row */}
        <div className="mx-auto mt-14 max-w-3xl sm:mt-16">
          <div className="grid grid-cols-1 gap-6 rounded-2xl bg-section/70 px-6 py-7 sm:grid-cols-3 sm:gap-8 sm:px-10 sm:py-8">
            {KEY_FIGURES.map((item) => (
              <div key={item.label} className="text-center">
                <p className="font-heading text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                  {item.fullLabel}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet Partner Marquee Lead-In */}
        <div className="mt-16 text-center sm:mt-20">
          <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.22em] text-text/75">
            {FOOTBALL_SPONSORS.eyebrow}
          </p>
        </div>
      </div>
    </section>
  );
}
