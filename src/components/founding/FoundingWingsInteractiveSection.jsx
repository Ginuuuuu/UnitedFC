"use client";

import { ArrowRight, CheckCircle2, Layers, Shield } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function FoundingWingsInteractiveSection({ pillars }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeWingIdx, setActiveWingIdx] = useState(0);
  const wings = pillars?.items ?? [];
  if (wings.length === 0) return null;

  const wing1 = wings[0];
  const wing2 = wings[1];
  const wing3 = wings[2];
  const activeWing = wings[activeWingIdx] ?? wings[0];
  const shortWingTitles = ["Governance", "Football Ops", "Community"];

  return (
    <section id="founding-wings" className="scroll-mt-24 bg-section py-24 md:py-32">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Centered Header Matching Reference Bento Section */}
        <RevealBlock className="mx-auto max-w-3xl text-center">
          <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
            / Operating Structure
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            <span className="text-heading">Seven Seats. Three </span>
            <span className="text-focus-ring">Active Wings.</span>
          </h2>
        </RevealBlock>

        {/* Mobile & Tablet (< lg): Interactive 3-Wing Switcher + Single Compact Bento Card */}
        <div className="mt-8 space-y-4 lg:hidden">
          <div
            role="tablist"
            aria-label="Operating structure wings"
            className="grid grid-cols-3 gap-1.5 rounded-2xl bg-background/70 p-1.5"
          >
            {wings.map((wing, idx) => {
              const isSelected = idx === activeWingIdx;
              return (
                <button
                  key={`${wing.code}-mob-tab`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveWingIdx(idx)}
                  className={cn(
                    "flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-xl px-2 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                    isSelected
                      ? "bg-maroon text-on-primary shadow-[0_6px_18px_rgba(102,20,42,0.18)]"
                      : "text-text hover:text-heading",
                  )}
                >
                  <span
                    className={cn(
                      "font-subheading text-[9px] font-bold uppercase tracking-[0.14em]",
                      isSelected ? "text-on-primary/80" : "text-focus-ring",
                    )}
                  >
                    {wing.code}
                  </span>
                  <span className="mt-0.5 truncate font-subheading text-[11px] font-bold">
                    {shortWingTitles[idx] ?? wing.code}
                  </span>
                </button>
              );
            })}
          </div>

          {prefersReducedMotion ? (
            <MobileWingCard wing={activeWing} wingIdx={activeWingIdx} />
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${activeWing.code}-mob-panel`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <MobileWingCard wing={activeWing} wingIdx={activeWingIdx} />
              </motion.div>
            </AnimatePresence>
          )}

          <div className="flex flex-col gap-3 rounded-2xl bg-gradient-to-b from-background via-background/85 to-transparent p-5">
            <div>
              <h3 className="font-heading text-base font-extrabold text-heading">
                03 Operating Wings &amp; 150/150 Merit Trial Intake
              </h3>
              <p className="mt-1 font-body text-xs leading-relaxed text-text">{pillars.subtitle}</p>
            </div>
            <Link
              href="#founding-principles"
              className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-heading focus-visible:outline-2 focus-visible:outline-focus-ring"
            >
              <span>Explore Club Standards</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Desktop (lg+): Untouched Three Equal Fade-Up Bento Cards + Banner */}
        <div className="hidden lg:block">
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Card 1: Governance & Institutional Backing */}
            {wing1 ? (
              <RevealBlock delay={0.04} className="h-full">
                <div className="flex flex-col justify-between rounded-2xl border-0 bg-gradient-to-b from-background via-background/85 to-transparent p-5 pb-8 sm:min-h-[27rem] sm:p-7 sm:pb-12">
                  <div>
                    <h3 className="font-heading text-lg font-extrabold text-heading sm:text-xl">
                      {wing1.title}
                    </h3>
                    <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                      <EnomotiaText text={wing1.summary} />
                    </p>
                  </div>

                  {/* Inner Corporate Panel */}
                  <div className="mt-6 rounded-xl border-0 bg-gradient-to-b from-section/90 via-section/70 to-transparent p-4 pb-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-heading text-on-primary">
                          <Shield size={13} aria-hidden="true" />
                        </span>
                        <span className="font-subheading text-[11px] font-bold text-heading">
                          {wing1.code}
                        </span>
                      </div>
                      <span className="rounded-md bg-background px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-wider text-maroon">
                        Phase 01
                      </span>
                    </div>

                    <div className="rounded-lg bg-background/85 px-3 py-2">
                      <p className="font-subheading text-[10px] font-bold text-heading">
                        <EnomotiaText text={wing1.seats} />
                      </p>
                    </div>

                    <ul className="mt-3 space-y-2">
                      {wing1.deliverables?.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-body text-[11px] leading-snug text-heading"
                        >
                          <CheckCircle2
                            size={13}
                            className="mt-0.5 shrink-0 text-maroon"
                            aria-hidden="true"
                          />
                          <span>
                            <EnomotiaText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3.5 flex justify-end">
                      <span className="rounded-md bg-maroon px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-wider text-on-primary">
                        {wing1.status}
                      </span>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            ) : null}

            {/* Card 2: Football Ops & Trials Selection */}
            {wing2 ? (
              <RevealBlock delay={0.12} className="h-full">
                <div className="flex flex-col justify-between overflow-hidden rounded-2xl border-0 bg-gradient-to-b from-background via-background/85 to-transparent p-5 pb-8 sm:min-h-[27rem] sm:p-7 sm:pb-12">
                  <div>
                    <h3 className="font-heading text-lg font-extrabold text-heading sm:text-xl">
                      {wing2.title}
                    </h3>
                    <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                      <EnomotiaText text={wing2.summary} />
                    </p>
                  </div>

                  {/* Inner Floating Deliverables Over Soft Radial Dot Field */}
                  <div className="relative mt-6 overflow-hidden rounded-xl border-0 bg-[radial-gradient(circle_at_bottom,rgba(34, 30, 30,0.2),transparent_78%)] px-3 pt-4 pb-6">
                    <p className="mb-3 font-subheading text-[11px] font-bold text-heading">
                      {wing2.code}
                    </p>
                    <div className="space-y-2.5">
                      {wing2.deliverables?.map((item, idx) => (
                        <div
                          key={item}
                          className={cn(
                            "flex items-center justify-between gap-2 rounded-lg bg-background/95 px-3 py-2.5 shadow-[0_6px_18px_rgba(34, 30, 30,0.05)]",
                            idx === 0 && "sm:mr-[0.85rem]",
                            idx === 1 && "sm:ml-[0.85rem]",
                          )}
                        >
                          <span className="min-w-0 font-body text-[11px] font-semibold leading-snug text-heading">
                            <EnomotiaText text={item} />
                          </span>
                          <span className="shrink-0 rounded-full bg-section px-2 py-0.5 font-subheading text-[9px] font-bold uppercase tracking-wider text-success">
                            Live
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealBlock>
            ) : null}

            {/* Card 3: Community, Media & Treasury */}
            {wing3 ? (
              <RevealBlock delay={0.2} className="h-full">
                <div className="flex flex-col justify-between rounded-2xl border-0 bg-gradient-to-b from-background via-background/85 to-transparent p-5 pb-8 sm:min-h-[27rem] sm:p-7 sm:pb-12">
                  <div>
                    <h3 className="font-heading text-lg font-extrabold text-heading sm:text-xl">
                      {wing3.title}
                    </h3>
                    <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                      <EnomotiaText text={wing3.summary} />
                    </p>
                  </div>

                  {/* Inner Progress Stack Panel */}
                  <div className="mt-6 rounded-xl border-0 bg-gradient-to-b from-section/90 via-section/70 to-transparent p-4 pb-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-heading text-on-primary">
                          <Layers size={13} aria-hidden="true" />
                        </span>
                        <span className="font-subheading text-[11px] font-bold text-heading">
                          {wing3.code}
                        </span>
                      </div>
                      <span className="rounded-md bg-background px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-wider text-focus-ring">
                        {wing3.status}
                      </span>
                    </div>

                    <div className="space-y-3 rounded-lg bg-background/85 p-3">
                      {wing3.deliverables?.map((item, idx) => {
                        const widths = ["78%", "58%", "38%"];
                        return (
                          <div key={item}>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="min-w-0 font-body text-[11px] font-semibold leading-snug text-heading">
                                <EnomotiaText text={item} />
                              </span>
                              <span className="shrink-0 font-subheading text-[9px] font-bold uppercase text-focus-ring">
                                P03
                              </span>
                            </div>
                            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-section">
                              <div
                                className="h-full rounded-full bg-maroon"
                                style={{ width: widths[idx % widths.length] }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </RevealBlock>
            ) : null}
          </div>

          {/* Full-Width Bottom Fade-Up Architectural Banner Card */}
          <RevealBlock delay={0.26}>
            <div className="mt-5 flex flex-col justify-between gap-6 rounded-2xl border-0 bg-gradient-to-b from-background via-background/85 to-transparent p-5 pb-8 sm:flex-row sm:items-center sm:p-8 sm:pb-10">
              <div className="max-w-2xl">
                <h3 className="font-heading text-lg font-extrabold text-heading sm:text-xl">
                  03 Operating Wings &amp; 150/150 Merit Trial Intake
                </h3>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-text sm:text-sm">
                  {pillars.subtitle}
                </p>
              </div>

              <Link
                href="#founding-principles"
                className="group inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-maroon px-5 py-3 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:w-auto"
              >
                <span>Explore Club Standards</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

function MobileWingCard({ wing, wingIdx }) {
  return (
    <div
      role="tabpanel"
      className="flex flex-col justify-between rounded-2xl bg-gradient-to-b from-background via-background/90 to-transparent p-5 pb-6"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
            {wing.code}
          </span>
          <span className="rounded-md bg-section px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-wider text-maroon">
            {wing.status}
          </span>
        </div>
        <h3 className="mt-2 font-heading text-lg font-extrabold text-heading">{wing.title}</h3>
        <p className="mt-1.5 font-body text-xs leading-relaxed text-text">
          <EnomotiaText text={wing.summary} />
        </p>
      </div>

      {wingIdx === 0 ? (
        <div className="mt-4 rounded-xl bg-gradient-to-b from-section/90 via-section/70 to-transparent p-4">
          <div className="flex items-center justify-between gap-2 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-heading text-on-primary">
                <Shield size={13} aria-hidden="true" />
              </span>
              <span className="font-subheading text-[11px] font-bold text-heading">
                {wing.seats}
              </span>
            </div>
            <span className="rounded-md bg-background px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-wider text-maroon">
              Phase 01
            </span>
          </div>
          <ul className="space-y-2">
            {wing.deliverables?.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-lg bg-background/85 px-3 py-2 font-body text-[11px] leading-snug text-heading"
              >
                <CheckCircle2
                  size={13}
                  className="mt-0.5 shrink-0 text-maroon"
                  aria-hidden="true"
                />
                <span>
                  <EnomotiaText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : wingIdx === 1 ? (
        <div className="mt-4 space-y-2 rounded-xl bg-[radial-gradient(circle_at_bottom,rgba(34, 30, 30,0.2),transparent_78%)] px-3 py-4">
          {wing.deliverables?.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between gap-2 rounded-lg bg-background/95 px-3 py-2.5 shadow-[0_6px_18px_rgba(34, 30, 30,0.05)]"
            >
              <span className="min-w-0 font-body text-[11px] font-semibold leading-snug text-heading">
                <EnomotiaText text={item} />
              </span>
              <span className="shrink-0 rounded-full bg-section px-2 py-0.5 font-subheading text-[9px] font-bold uppercase tracking-wider text-success">
                Live
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-xl bg-gradient-to-b from-section/90 via-section/70 to-transparent p-4">
          <div className="flex items-center justify-between gap-2 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-heading text-on-primary">
                <Layers size={13} aria-hidden="true" />
              </span>
              <span className="font-subheading text-[11px] font-bold text-heading">
                {wing.seats}
              </span>
            </div>
            <span className="rounded-md bg-background px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-wider text-focus-ring">
              Phase 03
            </span>
          </div>
          <div className="space-y-3 rounded-lg bg-background/85 p-3">
            {wing.deliverables?.map((item, idx) => {
              const widths = ["78%", "58%", "38%"];
              return (
                <div key={item}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="min-w-0 font-body text-[11px] font-semibold leading-snug text-heading">
                      <EnomotiaText text={item} />
                    </span>
                    <span className="shrink-0 font-subheading text-[9px] font-bold uppercase text-focus-ring">
                      P03
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-section">
                    <div
                      className="h-full rounded-full bg-maroon"
                      style={{ width: widths[idx % widths.length] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
