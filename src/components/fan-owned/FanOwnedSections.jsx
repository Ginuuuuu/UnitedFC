"use client";

import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function splitEditorialTitle(title) {
  const words = String(title ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length <= 2) {
    return words.length === 2 ? [words[0], words[1]] : words;
  }
  const splitAt = Math.max(1, Math.ceil(words.length * 0.65));
  return [words.slice(0, splitAt).join(" "), words.slice(splitAt).join(" ")];
}

function handleTabListKeyDown(event, count, currentIndex, onSelect, tabRefs) {
  let nextIndex = null;

  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % count;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    nextIndex = (currentIndex - 1 + count) % count;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = count - 1;
  }

  if (nextIndex !== null) {
    event.preventDefault();
    onSelect(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }
}

/**
 * Section 1: Plain-Language Guide
 * Uses the Policies-page sticky scrollspy architecture with left clause index,
 * expanding maroon active line indicator, stats, smooth jump scroll, and
 * active-opacity hairline clauses on the right.
 */
export function PlainLanguageGuideSection({ explainer, nextSectionId = "safeguards" }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobilePointIdx, setMobilePointIdx] = useState(0);
  const [isMobileIndexOpen, setIsMobileIndexOpen] = useState(false);
  const clauseRefs = useRef([]);
  const mobileTabRefs = useRef([]);

  const { id, eyebrow, title, subtitle, summaryCard, points } = explainer;
  const titleLines = splitEditorialTitle(title);
  const lastTitleIdx = titleLines.length - 1;
  const activeMobilePoint = points[mobilePointIdx] ?? points[0];

  useEffect(() => {
    clauseRefs.current = clauseRefs.current.slice(0, points.length);
    let rafId = null;

    const updateActiveClause = () => {
      if (window.innerWidth < 1024) {
        rafId = null;
        return;
      }

      const triggerY = window.innerHeight * 0.42;
      let activeIdx = 0;

      clauseRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        if (rect.top <= triggerY) {
          activeIdx = idx;
        }
      });

      setActiveIndex(activeIdx);
      rafId = null;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveClause);
      }
    };

    updateActiveClause();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [points.length]);

  const scrollToClause = (idx) => {
    const node = clauseRefs.current[idx];
    if (!node) return;
    node.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveIndex(idx);
  };

  return (
    <section
      id={id}
      className="w-full scroll-mt-[calc(var(--navbar-height)+1rem)] bg-section pt-12 pb-16 text-heading lg:pt-24 lg:pb-32"
    >
      {/* Mobile Redesign (< lg): Compact Metrics + Numbered Pill Switcher + Active Guide Card */}
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:hidden">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-maroon">
          {eyebrow}
        </p>

        <h2 className="mt-2 font-heading text-[1.85rem] font-extrabold leading-[1.04] tracking-tight sm:text-4xl">
          {titleLines.map((line, idx) => (
            <span
              key={`mobile-guide-${line}-${idx}`}
              className={cn("block", idx === lastTitleIdx ? "text-maroon" : "text-heading")}
            >
              {line}
            </span>
          ))}
        </h2>

        <p className="mt-2.5 font-body text-xs leading-relaxed text-text sm:text-sm">
          <EnomotiaText text={subtitle} />
        </p>

        {/* Compact 2-Up Metric Chips */}
        <dl className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-background px-3.5 py-3 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]">
            <dt className="font-heading text-xl font-extrabold tracking-tight text-heading tabular-nums sm:text-2xl">
              100%
            </dt>
            <dd className="mt-0.5 font-body text-[11px] leading-snug text-text">
              Supporter-owned club constitution
            </dd>
          </div>
          <div className="rounded-2xl bg-background px-3.5 py-3 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]">
            <dt className="font-heading text-xl font-extrabold tracking-tight text-maroon tabular-nums sm:text-2xl">
              ₹300/yr
            </dt>
            <dd className="mt-0.5 font-body text-[11px] leading-snug text-text">
              Starting private voting membership
            </dd>
          </div>
        </dl>

        {/* Interactive Numbered Pill Bar (01..06) + Collapsible Quick-Index */}
        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
              Guide Point {activeMobilePoint.number} of {String(points.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              aria-expanded={isMobileIndexOpen}
              aria-controls="mobile-guide-quick-index"
              onClick={() => setIsMobileIndexOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>{isMobileIndexOpen ? "Hide Index" : "All 6 Topics"}</span>
              <ChevronDown
                size={13}
                aria-hidden="true"
                className={cn(
                  "transition-transform duration-200",
                  isMobileIndexOpen && "rotate-180",
                )}
              />
            </button>
          </div>

          {isMobileIndexOpen ? (
            <div
              id="mobile-guide-quick-index"
              className="mb-3 rounded-2xl bg-background p-2.5 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]"
            >
              <ul className="divide-y divide-divider">
                {points.map((point, idx) => {
                  const isActive = idx === mobilePointIdx;
                  return (
                    <li key={`quick-${point.number}`}>
                      <button
                        type="button"
                        onClick={() => {
                          setMobilePointIdx(idx);
                          setIsMobileIndexOpen(false);
                        }}
                        className={cn(
                          "flex min-h-[44px] w-full cursor-pointer items-center gap-3 px-2 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                          isActive ? "text-maroon" : "text-heading hover:text-maroon",
                        )}
                      >
                        <span className="shrink-0 font-subheading text-[11px] font-bold tracking-[0.14em] tabular-nums text-maroon">
                          {point.number}
                        </span>
                        <span className="min-w-0 flex-1 font-heading text-xs font-bold leading-snug">
                          {point.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          <div
            role="tablist"
            aria-label="Plain-language guide points"
            className="grid grid-cols-6 gap-1.5"
          >
            {points.map((point, idx) => {
              const isActive = idx === mobilePointIdx;
              return (
                <button
                  key={`mobile-pill-${point.number}`}
                  ref={(el) => {
                    mobileTabRefs.current[idx] = el;
                  }}
                  id={`mobile-guide-tab-${point.number}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="mobile-guide-panel"
                  aria-label={`Point ${point.number}: ${point.title}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setMobilePointIdx(idx)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(e, points.length, idx, setMobilePointIdx, mobileTabRefs)
                  }
                  className={cn(
                    "flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl font-subheading text-xs font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isActive
                      ? "bg-maroon text-on-primary shadow-[0_8px_20px_rgba(102,20,42,0.22)]"
                      : "bg-background text-heading hover:text-maroon",
                  )}
                >
                  {point.number}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Plain-Language Card */}
        <motion.article
          key={activeMobilePoint.number}
          id="mobile-guide-panel"
          role="tabpanel"
          aria-labelledby={`mobile-guide-tab-${activeMobilePoint.number}`}
          tabIndex={0}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 rounded-2xl bg-background p-5 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-maroon tabular-nums">
              {activeMobilePoint.number} · {activeMobilePoint.tag}
            </span>
            <span className="rounded-full bg-section px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-muted tabular-nums">
              {mobilePointIdx + 1}/{points.length}
            </span>
          </div>

          <h3 className="mt-2.5 font-heading text-xl font-extrabold leading-[1.14] tracking-tight text-heading">
            <EnomotiaText text={activeMobilePoint.title} />
          </h3>

          <p className="mt-3 font-body text-[13px] leading-[1.68] text-text">
            <EnomotiaText text={activeMobilePoint.detail} />
          </p>

          <div className="mt-4 rounded-xl bg-gradient-to-b from-section via-section/85 to-section/30 px-3.5 py-3">
            <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
              In Practice
            </p>
            <p className="mt-0.5 font-body text-xs font-semibold leading-relaxed text-heading">
              <EnomotiaText text={activeMobilePoint.practice} />
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-divider pt-3">
            <button
              type="button"
              onClick={() => setMobilePointIdx((prev) => Math.max(0, prev - 1))}
              disabled={mobilePointIdx === 0}
              aria-label="Previous guide point"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-section px-4 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <ArrowLeft size={12} aria-hidden="true" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => setMobilePointIdx((prev) => Math.min(points.length - 1, prev + 1))}
              disabled={mobilePointIdx === points.length - 1}
              aria-label="Next guide point"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-section px-4 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>Next</span>
              <ArrowRight size={12} aria-hidden="true" />
            </button>
          </div>
        </motion.article>

        {summaryCard ? (
          <div className="mt-4 rounded-2xl bg-gradient-to-b from-background via-background/90 to-transparent px-4 py-3.5">
            <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon">
              {summaryCard.label}
            </p>
            <p className="mt-0.5 font-heading text-xs font-extrabold text-heading">
              <EnomotiaText text={summaryCard.title} />
            </p>
            <p className="mt-1 font-body text-[11px] leading-relaxed text-text">
              <EnomotiaText text={summaryCard.detail} />
            </p>
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={`#${nextSectionId}`}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-heading px-5 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>Read Four Safeguards</span>
            <ArrowRight size={13} aria-hidden="true" />
          </a>
          <p className="font-accent text-xs italic text-maroon">✓ Never Up for Private Sale</p>
        </div>
      </div>

      {/* Desktop Layout (>= lg): Untouched Sticky Scrollspy */}
      <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Unboxed Guide Index (Compact Height Above Global Score Bar) */}
        <aside className="text-heading lg:sticky lg:top-[calc(var(--navbar-height)+1.25rem)] lg:col-span-5 xl:col-span-4">
          <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-maroon">
            {eyebrow}
          </p>

          <h2 className="mt-2 font-heading text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-4xl xl:text-[2.65rem]">
            {titleLines.map((line, idx) => (
              <span
                key={`${line}-${idx}`}
                className={cn("block", idx === lastTitleIdx ? "text-maroon" : "text-heading")}
              >
                {line}
              </span>
            ))}
          </h2>

          <p className="mt-3 max-w-md font-body text-xs leading-relaxed text-text sm:text-[13px]">
            <EnomotiaText text={subtitle} />
          </p>

          {summaryCard ? (
            <div className="mt-4 max-w-md border-t border-divider pt-3">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon">
                {summaryCard.label}
              </p>
              <p className="mt-0.5 font-heading text-xs font-extrabold text-heading sm:text-sm">
                <EnomotiaText text={summaryCard.title} />
              </p>
              <p className="mt-0.5 font-body text-[11px] leading-relaxed text-text sm:text-xs">
                <EnomotiaText text={summaryCard.detail} />
              </p>
            </div>
          ) : null}

          <dl className="mt-4 grid max-w-md grid-cols-2 gap-5 border-t border-divider pt-3.5">
            <div>
              <dt className="font-heading text-2xl font-extrabold tracking-tight text-heading tabular-nums sm:text-3xl">
                100%
              </dt>
              <dd className="mt-0.5 font-body text-[11px] leading-snug text-text">
                Supporter-owned club constitution
              </dd>
            </div>
            <div>
              <dt className="font-heading text-2xl font-extrabold tracking-tight text-maroon tabular-nums sm:text-3xl">
                ₹300/yr
              </dt>
              <dd className="mt-0.5 font-body text-[11px] leading-snug text-text">
                Starting private voting membership
              </dd>
            </div>
          </dl>

          {/* Scroll-Synced Numbered Clause Index */}
          <nav aria-label="Plain-language guide sections" className="mt-4 space-y-1">
            {points.map((point, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={point.number}
                  type="button"
                  onClick={() => scrollToClause(idx)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group flex min-h-[44px] w-full cursor-pointer items-center gap-3 py-2 text-left font-subheading text-[11px] uppercase tracking-[0.14em] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring lg:min-h-0 lg:py-0.5",
                    !prefersReducedMotion && "transition-colors duration-200",
                    isActive
                      ? "font-bold text-heading"
                      : "font-medium text-muted hover:text-maroon",
                  )}
                >
                  <span
                    className={cn(
                      "shrink-0 tabular-nums",
                      !prefersReducedMotion && "transition-colors duration-200",
                      isActive ? "text-maroon" : "text-muted group-hover:text-maroon",
                    )}
                  >
                    {point.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-px shrink-0",
                      !prefersReducedMotion && "transition-all duration-300",
                      isActive
                        ? "w-5 bg-maroon lg:w-8"
                        : "w-3 bg-divider group-hover:w-5 group-hover:bg-maroon",
                    )}
                  />
                  <span className="min-w-0 whitespace-normal leading-snug lg:truncate">
                    {point.title}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={`#${nextSectionId}`}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-heading px-5 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>Read Four Safeguards</span>
              <ArrowRight size={13} aria-hidden="true" />
            </a>
            <p className="font-accent text-xs italic text-maroon sm:text-sm">
              ✓ Never Up for Private Sale
            </p>
          </div>
        </aside>

        {/* Right Open Hairline Clauses with Active Focus Fade */}
        <div className="space-y-14 md:space-y-20 lg:col-span-7 xl:col-span-7 xl:col-start-6">
          {points.map((point, idx) => {
            const isActive = idx === activeIndex;

            return (
              <article
                key={point.number}
                id={`guide-${point.number}`}
                ref={(el) => {
                  clauseRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (!isActive && typeof window !== "undefined" && window.innerWidth >= 1024) {
                    scrollToClause(idx);
                  }
                }}
                className={cn(
                  "scroll-mt-[calc(var(--navbar-height)+2rem)] border-t border-divider pt-8 md:pt-10",
                  !prefersReducedMotion && "transition-opacity duration-500",
                  isActive
                    ? "opacity-100"
                    : "opacity-100 lg:cursor-pointer lg:opacity-25 lg:hover:opacity-65",
                )}
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "font-subheading text-[11px] font-bold uppercase tracking-[0.16em] tabular-nums",
                      isActive ? "text-maroon" : "text-muted",
                    )}
                  >
                    {point.number} · {point.tag}
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-3xl md:text-[2.15rem]">
                  <EnomotiaText text={point.title} />
                </h3>

                <p className="mt-5 max-w-2xl font-body text-sm leading-[1.78] text-text sm:text-[15px]">
                  <EnomotiaText text={point.detail} />
                </p>

                <p className="mt-4 max-w-2xl font-body text-xs font-semibold leading-relaxed text-heading sm:text-[13px]">
                  <span className="mr-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
                    In Practice:
                  </span>
                  <EnomotiaText text={point.practice} />
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 2: Structural Safeguards
 * 4-column interactive bento grid of outline-free gradient-fading cards
 * opening the selected rule in an open Enforcement Dossier strip below.
 */
export function StructuralSafeguardsSection({ safeguards, nextSectionId = "governance-cycle" }) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);
  const dossierRef = useRef(null);

  const { id, eyebrow, title, subtitle, charterNote, rules } = safeguards;
  const titleLines = splitEditorialTitle(title);
  const lastTitleIdx = titleLines.length - 1;
  const activeRule = rules[selectedIdx] ?? rules[0];

  const handleSelectRule = (idx) => {
    setSelectedIdx(idx);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        dossierRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <section
      id={id}
      className="w-full scroll-mt-[calc(var(--navbar-height)+1rem)] bg-background py-12 text-heading lg:py-28"
    >
      {/* Mobile Redesign (< lg): Horizontal 4-Pill Selector + Single Enforcement Dossier Card */}
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:hidden">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring">
          {eyebrow}
        </p>

        <h2 className="mt-2 font-heading text-[1.85rem] font-extrabold leading-[1.04] tracking-tight sm:text-4xl">
          {titleLines.map((line, idx) => (
            <span
              key={`mobile-safeguard-${line}-${idx}`}
              className={cn("block", idx === lastTitleIdx ? "text-focus-ring" : "text-heading")}
            >
              {line}
            </span>
          ))}
        </h2>

        <p className="mt-2.5 font-body text-xs leading-relaxed text-text sm:text-sm">
          <EnomotiaText text={subtitle} />
        </p>

        <div
          role="tablist"
          aria-label="Structural safeguards rules"
          className="mt-5 grid grid-cols-4 gap-2"
        >
          {rules.map((rule, idx) => {
            const isSelected = idx === selectedIdx;
            const ruleNumber = String(idx + 1).padStart(2, "0");

            return (
              <button
                key={`mobile-rule-${rule.code}`}
                ref={(el) => {
                  mobileTabRefs.current[idx] = el;
                }}
                id={`mobile-safeguard-tab-${ruleNumber}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="mobile-safeguard-dossier-panel"
                aria-label={`${rule.code}: ${rule.title}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIdx(idx)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(e, rules.length, idx, setSelectedIdx, mobileTabRefs)
                }
                className={cn(
                  "flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-2xl px-2 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                  isSelected
                    ? "bg-maroon text-on-primary shadow-[0_10px_24px_rgba(102,20,42,0.22)]"
                    : "bg-section text-heading hover:text-maroon",
                )}
              >
                <span
                  className={cn(
                    "font-subheading text-[9px] font-bold uppercase tracking-[0.14em]",
                    isSelected ? "text-on-primary/80" : "text-muted",
                  )}
                >
                  Rule
                </span>
                <span className="font-heading text-base font-extrabold leading-tight tabular-nums">
                  {ruleNumber}
                </span>
              </button>
            );
          })}
        </div>

        {/* Single Animated Fade-Up Enforcement Dossier Card */}
        <motion.div
          key={activeRule.code}
          id="mobile-safeguard-dossier-panel"
          role="tabpanel"
          aria-labelledby={`mobile-safeguard-tab-${String(selectedIdx + 1).padStart(2, "0")}`}
          tabIndex={0}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 rounded-2xl bg-gradient-to-b from-section via-section/90 to-section/30 p-5 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon">
              ENFORCEMENT DOSSIER · {activeRule.code}
            </span>
            <span className="rounded-full bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-heading">
              {activeRule.threshold}
            </span>
          </div>

          <p className="mt-3 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
            {activeRule.category}
          </p>

          <h3 className="mt-1 font-heading text-xl font-extrabold leading-snug text-heading">
            <EnomotiaText text={activeRule.title} />
          </h3>

          <p className="mt-2.5 font-body text-[13px] leading-[1.68] text-text">
            <EnomotiaText text={activeRule.detail} />
          </p>

          <div className="mt-4 rounded-xl bg-background/95 px-3.5 py-3">
            <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
              Enforcement
            </p>
            <p className="mt-0.5 font-body text-xs font-semibold leading-relaxed text-heading">
              <EnomotiaText text={activeRule.enforcement} />
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-divider pt-3">
            <button
              type="button"
              onClick={() => setSelectedIdx((prev) => Math.max(0, prev - 1))}
              disabled={selectedIdx === 0}
              aria-label="Previous safeguard rule"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-background px-4 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <ArrowLeft size={12} aria-hidden="true" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedIdx((prev) => Math.min(rules.length - 1, prev + 1))}
              disabled={selectedIdx === rules.length - 1}
              aria-label="Next safeguard rule"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-background px-4 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>Next</span>
              <ArrowRight size={12} aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <div className="mt-4 rounded-2xl bg-section/60 px-4 py-3.5">
          <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
            {charterNote.label}
          </p>
          <p className="mt-1 font-body text-xs leading-relaxed text-text">
            <EnomotiaText text={charterNote.text} />
          </p>
        </div>

        <div className="mt-4">
          <a
            href={`#${nextSectionId}`}
            className="inline-flex min-h-[44px] items-center gap-2 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>Explore Governance Cadence</span>
            <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Desktop Layout (>= lg): Untouched 4-Column Bento + Open Enforcement Dossier */}
      <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:block">
        <RevealBlock>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                {eyebrow}
              </p>

              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                {titleLines.map((line, idx) => (
                  <span
                    key={`${line}-${idx}`}
                    className={cn(
                      "block",
                      idx === lastTitleIdx ? "text-focus-ring" : "text-heading",
                    )}
                  >
                    {line}
                  </span>
                ))}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="font-body text-sm leading-relaxed text-text sm:text-base">
                <EnomotiaText text={subtitle} />
              </p>
            </div>
          </div>
        </RevealBlock>

        {/* 4-Column Bento Grid of Outline-Free Fade-Up Cards */}
        <div
          role="tablist"
          aria-label="Structural safeguards rules"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {rules.map((rule, idx) => {
            const isSelected = idx === selectedIdx;
            const tabId = `safeguard-tab-${rule.code.toLowerCase().replace(/\s+/g, "-")}`;

            return (
              <RevealBlock key={rule.code} delay={idx * 0.06} className="h-full">
                <button
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="safeguard-dossier-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectRule(idx)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(e, rules.length, idx, setSelectedIdx, tabRefs)
                  }
                  className={cn(
                    "group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent p-5 text-left shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:p-6",
                    !prefersReducedMotion &&
                      "transition-transform duration-300 hover:-translate-y-1",
                  )}
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block h-0.5",
                        !prefersReducedMotion && "transition-all duration-300",
                        isSelected
                          ? "w-12 bg-maroon"
                          : "w-5 bg-divider group-hover:w-8 group-hover:bg-maroon",
                      )}
                    />

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <span
                        className={cn(
                          "font-subheading text-[11px] font-bold uppercase tracking-[0.16em]",
                          isSelected ? "text-maroon" : "text-focus-ring",
                        )}
                      >
                        {rule.code}
                      </span>
                      <span className="font-subheading text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {rule.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-xl font-extrabold leading-snug text-heading">
                      <EnomotiaText text={rule.title} />
                    </h3>

                    <p className="mt-2 font-subheading text-xs font-bold uppercase tracking-[0.12em] text-focus-ring">
                      {rule.threshold}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 pt-3">
                    <span
                      className={cn(
                        "font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                        isSelected ? "text-maroon" : "text-text group-hover:text-maroon",
                      )}
                    >
                      {isSelected ? "Active in Dossier" : "Inspect Rule"}
                    </span>
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className={cn(
                        isSelected
                          ? "text-maroon"
                          : "text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-maroon",
                      )}
                    />
                  </div>
                </button>
              </RevealBlock>
            );
          })}
        </div>

        {/* Open Enforcement Dossier Strip */}
        <div
          id="safeguard-dossier-panel"
          ref={dossierRef}
          role="tabpanel"
          aria-labelledby={`safeguard-tab-${activeRule.code.toLowerCase().replace(/\s+/g, "-")}`}
          tabIndex={0}
          className="mt-10 scroll-mt-[calc(var(--navbar-height)+1rem)] border-t border-divider pt-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring md:pt-10"
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-maroon">
                  ENFORCEMENT DOSSIER · {activeRule.code}
                </span>
                <span className="rounded-full bg-section px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading">
                  {activeRule.threshold}
                </span>
              </div>

              <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-heading sm:text-3xl">
                <EnomotiaText text={activeRule.title} />
              </h3>

              <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-[15px]">
                <EnomotiaText text={activeRule.detail} />
              </p>

              <p className="mt-4 font-body text-xs font-semibold leading-relaxed text-heading sm:text-sm">
                <span className="mr-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
                  Enforcement:
                </span>
                <EnomotiaText text={activeRule.enforcement} />
              </p>
            </div>

            <div className="border-t border-divider pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                {charterNote.label}
              </p>
              <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                <EnomotiaText text={charterNote.text} />
              </p>

              <div className="mt-6">
                <a
                  href={`#${nextSectionId}`}
                  className="inline-flex min-h-[44px] items-center gap-2 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span>Explore Governance Cadence</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const MOBILE_CADENCE_SHORT_LABELS = {
  "01": "Q1–Q4",
  "02": "Pre-DIVUP",
  "03": "Annual",
  "04": "Year-End",
};

/**
 * Section 3: Governance Cadence
 * Cardless interactive horizontal 4-stage year stepper (01..04) along a
 * timeline axis with clickable round nodes & stage pills revealing active
 * deliverable details open on the canvas.
 */
export function GovernanceCadenceSection({
  governanceCycle,
  nextSectionId = "transparency-report",
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);
  const stagePanelRef = useRef(null);

  const { id, eyebrow, title, subtitle, cadenceNote, stages } = governanceCycle;
  const titleLines = splitEditorialTitle(title);
  const lastTitleIdx = titleLines.length - 1;
  const activeStage = stages[activeStageIdx] ?? stages[0];
  const progressWidthPct = stages.length > 1 ? (activeStageIdx / (stages.length - 1)) * 100 : 0;

  const handleSelectStage = (idx) => {
    setActiveStageIdx(idx);
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      window.requestAnimationFrame(() => {
        stagePanelRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <section
      id={id}
      className="w-full scroll-mt-[calc(var(--navbar-height)+1rem)] bg-section py-12 text-heading lg:py-28"
    >
      {/* Mobile Redesign (< lg): Compact Horizontal Stepper Rail + Active Stage Card */}
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:hidden">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring">
          {eyebrow}
        </p>

        <h2 className="mt-2 font-heading text-[1.85rem] font-extrabold leading-[1.04] tracking-tight sm:text-4xl">
          {titleLines.map((line, idx) => (
            <span
              key={`mobile-cadence-${line}-${idx}`}
              className={cn("block", idx === lastTitleIdx ? "text-focus-ring" : "text-heading")}
            >
              {line}
            </span>
          ))}
        </h2>

        <p className="mt-2.5 font-body text-xs leading-relaxed text-text sm:text-sm">
          <EnomotiaText text={subtitle} />
        </p>

        {/* Compact Horizontal 4-Stage Rail (Q1–Q4 / 01–04) */}
        <div className="relative mt-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[22px] right-[12.5%] left-[12.5%] h-px bg-divider"
          >
            <div
              className={cn(
                "h-full bg-maroon",
                !prefersReducedMotion && "transition-all duration-300",
              )}
              style={{ width: `${progressWidthPct}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Annual governance cycle stages"
            className="grid grid-cols-4 gap-1.5"
          >
            {stages.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              const isCompleted = idx < activeStageIdx;
              const shortLabel = MOBILE_CADENCE_SHORT_LABELS[stage.step] ?? stage.cadence;

              return (
                <button
                  key={`mobile-stage-${stage.step}`}
                  ref={(el) => {
                    mobileTabRefs.current[idx] = el;
                  }}
                  id={`mobile-cadence-tab-${stage.step}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="mobile-governance-stage-panel"
                  aria-label={`Stage ${stage.step}: ${stage.title}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveStageIdx(idx)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(e, stages.length, idx, setActiveStageIdx, mobileTabRefs)
                  }
                  className="group relative flex min-h-[44px] cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span
                    className={cn(
                      "relative z-10 flex h-11 w-11 items-center justify-center rounded-full font-subheading text-xs font-bold tabular-nums transition-colors duration-200",
                      isActive
                        ? "bg-maroon text-on-primary shadow-[0_8px_20px_rgba(102,20,42,0.24)]"
                        : isCompleted
                          ? "bg-charcoal text-on-primary"
                          : "bg-background text-heading group-hover:text-maroon",
                    )}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={cn(
                      "mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.08em]",
                      isActive ? "text-maroon" : "text-text",
                    )}
                  >
                    {shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Governance Stage Card */}
        <motion.div
          key={activeStage.step}
          id="mobile-governance-stage-panel"
          role="tabpanel"
          aria-labelledby={`mobile-cadence-tab-${activeStage.step}`}
          tabIndex={0}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 rounded-2xl bg-background p-5 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-section px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
              {activeStage.cadence}
            </span>
            <span className="font-heading text-lg font-extrabold text-maroon tabular-nums">
              {activeStage.step} / {String(stages.length).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-3 font-heading text-xl font-extrabold leading-snug text-heading">
            <EnomotiaText text={activeStage.title} />
          </h3>

          <p className="mt-2.5 font-body text-[13px] leading-[1.68] text-text">
            <EnomotiaText text={activeStage.detail} />
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-gradient-to-b from-section via-section/85 to-section/30 p-3.5">
            <div>
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                Member Access
              </dt>
              <dd className="mt-1 font-heading text-xs font-extrabold leading-snug text-heading">
                <EnomotiaText text={activeStage.access} />
              </dd>
            </div>
            <div>
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                Deliverable
              </dt>
              <dd className="mt-1 font-heading text-xs font-extrabold leading-snug text-maroon">
                <EnomotiaText text={activeStage.deliverable} />
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-divider pt-3">
            <button
              type="button"
              onClick={() => setActiveStageIdx((prev) => Math.max(0, prev - 1))}
              disabled={activeStageIdx === 0}
              aria-label="Previous governance stage"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-section px-4 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <ArrowLeft size={12} aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStageIdx((prev) => Math.min(stages.length - 1, prev + 1))}
              disabled={activeStageIdx === stages.length - 1}
              aria-label="Next governance stage"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-section px-4 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>Next</span>
              <ArrowRight size={12} aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <div className="mt-4 rounded-2xl bg-gradient-to-b from-background via-background/90 to-transparent px-4 py-3.5">
          <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
            {cadenceNote.label}
          </p>
          <p className="mt-1 font-body text-xs leading-relaxed text-text">
            <EnomotiaText text={cadenceNote.text} />
          </p>
        </div>

        <div className="mt-3">
          <a
            href={`#${nextSectionId}`}
            className="inline-flex min-h-[44px] items-center gap-2 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>Open Year 01 Ledger</span>
            <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Desktop Layout (>= lg): Untouched Cardless 4-Stage Stepper */}
      <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:block">
        <RevealBlock>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                {eyebrow}
              </p>

              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                {titleLines.map((line, idx) => (
                  <span
                    key={`${line}-${idx}`}
                    className={cn(
                      "block",
                      idx === lastTitleIdx ? "text-focus-ring" : "text-heading",
                    )}
                  >
                    {line}
                  </span>
                ))}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="font-body text-sm leading-relaxed text-text sm:text-base">
                <EnomotiaText text={subtitle} />
              </p>
            </div>
          </div>
        </RevealBlock>

        {/* Cardless Horizontal 4-Stage Timeline Stepper */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[22px] right-[12.5%] left-[12.5%] hidden h-px bg-divider md:block"
          >
            <div
              className={cn(
                "h-full bg-maroon",
                !prefersReducedMotion && "transition-all duration-300",
              )}
              style={{ width: `${progressWidthPct}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Annual governance cycle stages"
            className="grid grid-cols-1 gap-5 md:grid-cols-4 md:gap-4"
          >
            {stages.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              const isCompleted = idx < activeStageIdx;
              const hasNextStage = idx < stages.length - 1;

              return (
                <button
                  key={stage.step}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`cadence-tab-${stage.step}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="governance-stage-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleSelectStage(idx)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(e, stages.length, idx, setActiveStageIdx, tabRefs)
                  }
                  className="group relative flex min-h-[44px] cursor-pointer flex-row items-start gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring md:min-h-0 md:flex-col md:items-center md:gap-0 md:text-center"
                >
                  {hasNextStage ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute top-11 -bottom-5 left-[22px] w-px -translate-x-1/2 md:hidden",
                        !prefersReducedMotion && "transition-colors duration-300",
                        isCompleted ? "bg-maroon" : "bg-divider",
                      )}
                    />
                  ) : null}

                  <span
                    className={cn(
                      "relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-subheading text-xs font-bold tabular-nums",
                      !prefersReducedMotion && "transition-colors duration-200",
                      isActive
                        ? "bg-maroon text-on-primary"
                        : isCompleted
                          ? "bg-charcoal text-on-primary"
                          : "bg-background text-heading group-hover:text-maroon",
                    )}
                  >
                    {stage.step}
                  </span>

                  <div className="min-w-0 flex-1 pt-0.5 md:mt-3 md:flex-none md:pt-0">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                        !prefersReducedMotion && "transition-colors duration-200",
                        isActive
                          ? "bg-charcoal text-on-primary"
                          : "bg-background text-text group-hover:text-maroon",
                      )}
                    >
                      {stage.cadence}
                    </span>

                    <span
                      className={cn(
                        "mt-2 block font-heading text-base font-extrabold leading-snug sm:text-lg md:mt-2.5",
                        isActive ? "text-heading" : "text-heading/75 group-hover:text-heading",
                      )}
                    >
                      <EnomotiaText text={stage.title} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Canvas Stage Deliverable Reveal (No Card Containers) */}
        <div
          id="governance-stage-panel"
          ref={stagePanelRef}
          role="tabpanel"
          aria-labelledby={`cadence-tab-${activeStage.step}`}
          tabIndex={0}
          className="mt-10 scroll-mt-[calc(var(--navbar-height)+1rem)] border-t border-divider pt-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring md:pt-10"
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="flex items-baseline gap-4">
                <span className="font-heading text-5xl font-extrabold tracking-tight text-maroon tabular-nums sm:text-6xl">
                  {activeStage.step}
                </span>
                <div>
                  <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                    {activeStage.cadence}
                  </p>
                  <h3 className="mt-1 font-heading text-2xl font-extrabold leading-tight text-heading sm:text-3xl">
                    <EnomotiaText text={activeStage.title} />
                  </h3>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStageIdx((prev) => Math.max(0, prev - 1))}
                  disabled={activeStageIdx === 0}
                  aria-label="Previous governance stage"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-background px-4 py-2.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <ArrowLeft size={12} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStageIdx((prev) => Math.min(stages.length - 1, prev + 1))}
                  disabled={activeStageIdx === stages.length - 1}
                  aria-label="Next governance stage"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-background px-4 py-2.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span>Next</span>
                  <ArrowRight size={12} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-body text-sm leading-relaxed text-text sm:text-base">
                <EnomotiaText text={activeStage.detail} />
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-6 border-t border-divider pt-6 sm:grid-cols-2">
                <div>
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                    Member Access
                  </dt>
                  <dd className="mt-1 font-heading text-base font-extrabold text-heading">
                    <EnomotiaText text={activeStage.access} />
                  </dd>
                </div>
                <div>
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                    Stage Deliverable
                  </dt>
                  <dd className="mt-1 font-heading text-base font-extrabold text-maroon">
                    <EnomotiaText text={activeStage.deliverable} />
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-divider pt-5">
                <div className="max-w-xl">
                  <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                    {cadenceNote.label}
                  </p>
                  <p className="mt-1 font-body text-xs leading-relaxed text-text">
                    <EnomotiaText text={cadenceNote.text} />
                  </p>
                </div>

                <a
                  href={`#${nextSectionId}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span>Open Year 01 Ledger</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const LEDGER_FILTERS = [
  { id: "ALL", label: "ALL LINES", matches: () => true },
  { id: "INFLOW", label: "INFLOW", matches: (row) => row.category === "INFLOW" },
  { id: "SPORTING", label: "SPORTING", matches: (row) => row.category === "SPORTING" },
  {
    id: "GOVERNANCE_RESERVE",
    label: "GOVERNANCE & RESERVE",
    matches: (row) => row.category === "GOVERNANCE" || row.category === "RESERVE",
  },
];

/**
 * Section 4: Annual Transparency Report
 * Interactive open Accounting Statement ledger with filter tabs paired beside
 * 3 outline-free gradient-fading Methodology cards + Join & Vote links.
 */
export function TransparencyReportSection({ transparencyReport }) {
  const [activeFilterIdx, setActiveFilterIdx] = useState(0);
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);

  const { id, eyebrow, title, statusNote, statusPanel, ledgerRows, methodology, ctas } =
    transparencyReport;

  const titleLines = splitEditorialTitle(title);
  const lastTitleIdx = titleLines.length - 1;
  const activeFilter = LEDGER_FILTERS[activeFilterIdx] ?? LEDGER_FILTERS[0];
  const filteredRows = ledgerRows.filter(activeFilter.matches);

  return (
    <section
      id={id}
      className="w-full scroll-mt-[calc(var(--navbar-height)+1rem)] bg-background py-12 text-heading lg:py-28"
    >
      {/* Mobile Redesign (< lg): Compact Filter Pills + Floating Ledger Rows + Collapsible Methodology */}
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:hidden">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring">
          {eyebrow}
        </p>

        <h2 className="mt-2 font-heading text-[1.85rem] font-extrabold leading-[1.04] tracking-tight sm:text-4xl">
          {titleLines.map((line, idx) => (
            <span
              key={`mobile-ledger-${line}-${idx}`}
              className={cn("block", idx === lastTitleIdx ? "text-focus-ring" : "text-heading")}
            >
              {line}
            </span>
          ))}
        </h2>

        <p className="mt-2.5 font-body text-xs leading-relaxed text-text sm:text-sm">
          <EnomotiaText text={statusNote} />
        </p>

        {/* Compact 2x2 Status Strip */}
        <div className="mt-4 rounded-2xl bg-gradient-to-b from-section via-section/90 to-section/40 p-4">
          <dl className="grid grid-cols-2 gap-x-3 gap-y-3">
            <div>
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Reporting Period
              </dt>
              <dd className="mt-0.5 font-heading text-xs font-extrabold leading-snug text-heading">
                {statusPanel.period}
              </dd>
            </div>
            <div>
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Ledger Status
              </dt>
              <dd className="mt-0.5 font-heading text-xs font-extrabold leading-snug text-maroon">
                {statusPanel.status}
              </dd>
            </div>
            <div>
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Accounting Basis
              </dt>
              <dd className="mt-0.5 font-heading text-xs font-extrabold leading-snug text-heading">
                {statusPanel.basis}
              </dd>
            </div>
            <div>
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Audit Verification
              </dt>
              <dd className="mt-0.5 font-heading text-xs font-extrabold leading-snug text-heading">
                {statusPanel.auditState}
              </dd>
            </div>
          </dl>

          <p className="mt-3 border-t border-divider pt-2.5 font-body text-[11px] leading-relaxed text-text">
            <EnomotiaText text={statusPanel.explanation} />
          </p>
        </div>

        {/* Compact Horizontal Scrollable Filter Pills */}
        <div className="mt-5">
          <div
            role="tablist"
            aria-label="Filter Year 01 accounting statement lines"
            className="flex w-full items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {LEDGER_FILTERS.map((filter, idx) => {
              const isActive = idx === activeFilterIdx;
              return (
                <button
                  key={`mobile-filter-${filter.id}`}
                  ref={(el) => {
                    mobileTabRefs.current[idx] = el;
                  }}
                  id={`mobile-ledger-tab-${filter.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="mobile-ledger-statement-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveFilterIdx(idx)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      LEDGER_FILTERS.length,
                      idx,
                      setActiveFilterIdx,
                      mobileTabRefs,
                    )
                  }
                  className={cn(
                    "min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isActive
                      ? "bg-charcoal text-on-primary"
                      : "bg-section text-text hover:text-maroon",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
              Year 01 Statement
            </span>
            <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-muted tabular-nums">
              {String(filteredRows.length).padStart(2, "0")} of{" "}
              {String(ledgerRows.length).padStart(2, "0")} Lines
            </span>
          </div>
        </div>

        {/* Floating Ledger Rows */}
        <div
          id="mobile-ledger-statement-panel"
          role="tabpanel"
          aria-labelledby={`mobile-ledger-tab-${activeFilter.id}`}
          tabIndex={0}
          className="mt-2.5 rounded-2xl bg-section/65 p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <ul className="space-y-2">
            {filteredRows.map((row) => (
              <li
                key={`mobile-row-${row.code}`}
                className="rounded-xl bg-background px-3.5 py-3 shadow-[0_8px_22px_rgba(34, 30, 30,0.05)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon tabular-nums">
                    <span className="text-focus-ring">{row.code}</span> · {row.category}
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-section px-2.5 py-0.5 font-heading text-xs font-extrabold text-heading tabular-nums">
                    {row.value}
                  </span>
                </div>
                <p className="mt-1.5 font-heading text-sm font-extrabold leading-snug text-heading">
                  <EnomotiaText text={row.label} />
                </p>
                <p className="mt-0.5 font-body text-[11px] leading-relaxed text-text">
                  <EnomotiaText text={row.note} />
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Collapsible Methodology Card */}
        <div className="mt-5 rounded-2xl bg-gradient-to-b from-section via-section/90 to-section/40 p-4">
          <button
            type="button"
            aria-expanded={isMethodologyOpen}
            aria-controls="mobile-methodology-panel"
            onClick={() => setIsMethodologyOpen((prev) => !prev)}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <div className="min-w-0">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                {methodology.eyebrow}
              </p>
              <h3 className="mt-0.5 font-heading text-base font-extrabold leading-snug text-heading">
                {methodology.title}
              </h3>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-background px-3 py-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-heading">
              <span>{methodology.items.length} Notes</span>
              <ChevronDown
                size={13}
                aria-hidden="true"
                className={cn(
                  "transition-transform duration-200",
                  isMethodologyOpen && "rotate-180",
                )}
              />
            </span>
          </button>

          {isMethodologyOpen ? (
            <div
              id="mobile-methodology-panel"
              className="mt-3 space-y-2.5 border-t border-divider pt-3"
            >
              {methodology.items.map((item, idx) => (
                <article
                  key={`mobile-note-${item.title}`}
                  className="rounded-xl bg-background px-3.5 py-3 shadow-[0_8px_22px_rgba(34, 30, 30,0.05)]"
                >
                  <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon tabular-nums">
                    NOTE {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-1 font-heading text-sm font-extrabold text-heading">
                    <EnomotiaText text={item.title} />
                  </h4>
                  <p className="mt-1 font-body text-xs leading-relaxed text-text">
                    <EnomotiaText text={item.detail} />
                  </p>
                </article>
              ))}
            </div>
          ) : null}
        </div>

        {/* Join & Vote CTAs */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href={ctas.primary.href}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>{ctas.primary.label}</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>

          <Link
            href={ctas.secondary.href}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-section px-6 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span>{ctas.secondary.label}</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Desktop Layout (>= lg): Untouched Wide Statement Table + Gradient Methodology */}
      <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:block">
        <RevealBlock>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                {eyebrow}
              </p>

              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                {titleLines.map((line, idx) => (
                  <span
                    key={`${line}-${idx}`}
                    className={cn(
                      "block",
                      idx === lastTitleIdx ? "text-focus-ring" : "text-heading",
                    )}
                  >
                    {line}
                  </span>
                ))}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="font-body text-sm leading-relaxed text-text sm:text-base">
                <EnomotiaText text={statusNote} />
              </p>
            </div>
          </div>

          {/* Open Hairline Year 01 Status Strip */}
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-b border-divider py-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Reporting Period
              </dt>
              <dd className="mt-1 font-heading text-sm font-extrabold text-heading sm:text-base">
                {statusPanel.period}
              </dd>
            </div>
            <div>
              <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Current Ledger Status
              </dt>
              <dd className="mt-1 font-heading text-sm font-extrabold text-maroon sm:text-base">
                {statusPanel.status}
              </dd>
            </div>
            <div>
              <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Accounting Basis
              </dt>
              <dd className="mt-1 font-heading text-sm font-extrabold text-heading sm:text-base">
                {statusPanel.basis}
              </dd>
            </div>
            <div>
              <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Audit Verification
              </dt>
              <dd className="mt-1 font-heading text-sm font-extrabold text-heading sm:text-base">
                {statusPanel.auditState}
              </dd>
            </div>
          </dl>

          <p className="mt-4 max-w-3xl font-body text-xs leading-relaxed text-text sm:text-sm">
            <EnomotiaText text={statusPanel.explanation} />
          </p>
        </RevealBlock>

        {/* Main Statement Table + Right Gradient Methodology Column */}
        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Open Accounting Statement Ledger */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter Year 01 accounting statement lines"
                className="flex flex-wrap items-center gap-2"
              >
                {LEDGER_FILTERS.map((filter, idx) => {
                  const isActive = idx === activeFilterIdx;
                  return (
                    <button
                      key={filter.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`ledger-tab-${filter.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="ledger-statement-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveFilterIdx(idx)}
                      onKeyDown={(e) =>
                        handleTabListKeyDown(
                          e,
                          LEDGER_FILTERS.length,
                          idx,
                          setActiveFilterIdx,
                          tabRefs,
                        )
                      }
                      className={cn(
                        "min-h-[44px] cursor-pointer rounded-full px-4 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                        isActive
                          ? "bg-charcoal text-on-primary"
                          : "bg-section text-text hover:text-maroon",
                      )}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>

              <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-muted tabular-nums">
                {String(filteredRows.length).padStart(2, "0")} of{" "}
                {String(ledgerRows.length).padStart(2, "0")} Lines
              </span>
            </div>

            <div
              id="ledger-statement-panel"
              role="tabpanel"
              aria-labelledby={`ledger-tab-${activeFilter.id}`}
              tabIndex={0}
              className="mt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
            >
              {/* Stacked Mobile Ledger List (< sm) */}
              <ul className="divide-y divide-divider border-t border-b border-divider sm:hidden">
                {filteredRows.map((row) => (
                  <li key={row.code} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-maroon tabular-nums">
                        <span className="text-focus-ring">{row.code}</span> · {row.category}
                      </span>
                      <span className="rounded-full bg-section px-3 py-1 font-heading text-xs font-extrabold text-heading tabular-nums">
                        {row.value}
                      </span>
                    </div>
                    <p className="mt-2 font-heading text-base font-extrabold leading-snug text-heading">
                      <EnomotiaText text={row.label} />
                    </p>
                    <p className="mt-1 font-body text-xs leading-relaxed text-text">
                      <EnomotiaText text={row.note} />
                    </p>
                  </li>
                ))}
              </ul>

              {/* Wide Accounting Table (sm+) */}
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full min-w-[34rem] border-collapse text-left">
                  <thead>
                    <tr className="border-t border-b border-divider">
                      <th
                        scope="col"
                        className="py-3 pr-4 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring"
                      >
                        Code
                      </th>
                      <th
                        scope="col"
                        className="py-3 pr-4 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring"
                      >
                        Category
                      </th>
                      <th
                        scope="col"
                        className="py-3 pr-4 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring"
                      >
                        Line Item & Scope
                      </th>
                      <th
                        scope="col"
                        className="py-3 text-right font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring"
                      >
                        Year 01
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-divider border-b border-divider">
                    {filteredRows.map((row) => (
                      <tr key={row.code} className="align-top transition-colors hover:bg-subtle">
                        <td className="py-4 pr-4 font-subheading text-xs font-bold whitespace-nowrap text-focus-ring tabular-nums">
                          {row.code}
                        </td>
                        <td className="py-4 pr-4 font-subheading text-[10px] font-bold whitespace-nowrap uppercase tracking-[0.14em] text-maroon">
                          {row.category}
                        </td>
                        <td className="py-4 pr-4">
                          <p className="font-heading text-sm font-extrabold text-heading sm:text-base">
                            <EnomotiaText text={row.label} />
                          </p>
                          <p className="mt-1 font-body text-xs leading-relaxed text-text">
                            <EnomotiaText text={row.note} />
                          </p>
                        </td>
                        <td className="py-4 text-right font-heading text-sm font-extrabold whitespace-nowrap text-heading tabular-nums sm:text-base">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right: 3 Outline-Free Gradient-Fading Methodology Cards + Join & Vote Links */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
              {methodology.eyebrow}
            </p>
            <h3 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-heading">
              {methodology.title}
            </h3>

            <div className="mt-6 space-y-4">
              {methodology.items.map((item, idx) => (
                <RevealBlock key={item.title} delay={idx * 0.06}>
                  <article className="rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent p-6 shadow-none">
                    <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon tabular-nums">
                      NOTE {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h4 className="mt-2 font-heading text-base font-extrabold text-heading sm:text-lg">
                      <EnomotiaText text={item.title} />
                    </h4>
                    <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                      <EnomotiaText text={item.detail} />
                    </p>
                  </article>
                </RevealBlock>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-divider pt-6">
              <Link
                href={ctas.primary.href}
                className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <span>{ctas.primary.label}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>

              <Link
                href={ctas.secondary.href}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-section px-6 py-3.5 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <span>{ctas.secondary.label}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
