"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { ROUTES } from "@/constants";
import { COOKIE_CONSENT_EVENT } from "@/data/legal";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function formatClauseHeadingTitle(rawTitle) {
  const lower = String(rawTitle ?? "").toLowerCase();
  return lower.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function LegalDocumentLayout({ data, showCookieManager = false }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const clauseRefs = useRef([]);
  const mobileClauseRefs = useRef([]);

  const { lastUpdated, metadata, sidebar, sections, relatedLinks } = data;
  const lastTitleIdx = sidebar.titleLines.length - 1;

  useEffect(() => {
    clauseRefs.current = clauseRefs.current.slice(0, sections.length);
    let rafId = null;

    const updateActiveClause = () => {
      const triggerY = window.innerHeight * 0.42;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (atBottom && clauseRefs.current.length > 0) {
        setActiveIndex(clauseRefs.current.length - 1);
        rafId = null;
        return;
      }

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
  }, [sections.length]);

  const scrollToClause = (idx, isMobileTarget = false) => {
    const node = isMobileTarget ? mobileClauseRefs.current[idx] : clauseRefs.current[idx];
    if (!node) return;
    node.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveIndex(idx);
    if (isMobileTarget) {
      setMobileTocOpen(false);
    }
  };

  const openCookiePreferences = () => {
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  };

  return (
    <main className="overflow-x-clip bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={data.hero.word}
            description={data.hero.description}
            bullets={data.hero.bullets}
          />
        }
        secondSection={
          <section className="w-full bg-background pt-12 pb-24 lg:bg-section lg:pt-24 lg:pb-32">
            {/* Mobile Only (< lg): Single-Column Minimal Protocol Layout Modeled After enomotiatech.com/privacy */}
            <div className="mx-auto w-full max-w-2xl px-6 text-heading lg:hidden">
              <header className="border-b border-divider pb-6">
                <p className="font-accent text-2xl italic tracking-tight text-focus-ring">
                  {sidebar.cursiveEyebrow}
                </p>
                <h2 className="mt-2 font-heading text-4xl font-extrabold uppercase leading-none tracking-tight text-heading">
                  {data.hero?.word ?? sidebar.titleLines.join(" ")}
                </h2>
              </header>

              {/* Compact Steward & Effective Date Ledger */}
              <div className="space-y-1.5 border-b border-divider py-6 font-body text-sm leading-relaxed text-text">
                {metadata?.steward ? (
                  <p className="font-bold text-heading">
                    <EnomotiaText text={metadata.steward} />
                  </p>
                ) : null}
                {metadata?.jurisdiction || metadata?.code ? (
                  <p>
                    <span className="font-semibold text-heading">Jurisdiction:</span>{" "}
                    {metadata.jurisdiction}
                    {metadata?.code ? ` | ${metadata.code}` : ""}
                  </p>
                ) : null}
                {metadata?.deskEmail ? (
                  <p>
                    <span className="font-semibold text-heading">Contact:</span>{" "}
                    <a
                      href={`mailto:${metadata.deskEmail}`}
                      className="text-focus-ring underline decoration-focus-ring/50 underline-offset-4 transition-colors hover:text-maroon"
                    >
                      {metadata.deskEmail}
                    </a>
                  </p>
                ) : null}
                <p>
                  <span className="font-semibold text-heading">Effective date:</span> {lastUpdated}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setMobileTocOpen((prev) => !prev)}
                    aria-expanded={mobileTocOpen}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-focus-ring underline decoration-divider underline-offset-4 transition-colors hover:text-maroon"
                  >
                    <span>Index ({String(sections.length).padStart(2, "0")} Sections)</span>
                    <ChevronDown
                      size={13}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${mobileTocOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {showCookieManager ? (
                    <button
                      type="button"
                      onClick={openCookiePreferences}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-charcoal px-4 py-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover"
                    >
                      <span>Cookie Settings</span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>

                {mobileTocOpen ? (
                  <nav
                    aria-label="Mobile policy section jump"
                    className="mt-3 space-y-1 border-t border-divider/60 pt-3"
                  >
                    {sections.map((section, idx) => (
                      <button
                        key={`${section.number}-mob-toc`}
                        type="button"
                        onClick={() => scrollToClause(idx, true)}
                        className="flex min-h-[40px] w-full cursor-pointer items-baseline gap-2.5 py-1.5 text-left font-body text-sm text-text transition-colors hover:text-maroon"
                      >
                        <span className="shrink-0 font-subheading text-xs font-bold text-focus-ring tabular-nums">
                          {Number(section.number)}.
                        </span>
                        <span className="min-w-0 leading-snug">
                          {formatClauseHeadingTitle(section.title)}
                        </span>
                      </button>
                    ))}
                  </nav>
                ) : null}
              </div>

              {/* Clean Numbered Editorial Reading Flow */}
              <div className="space-y-10 pt-8">
                {sections.map((section, idx) => (
                  <article
                    key={`${section.number}-mob`}
                    id={`mob-clause-${section.number}`}
                    ref={(el) => {
                      mobileClauseRefs.current[idx] = el;
                    }}
                    className="scroll-mt-[calc(var(--navbar-height)+1.5rem)]"
                  >
                    <h3 className="font-heading text-2xl font-extrabold leading-tight tracking-tight text-heading">
                      {Number(section.number)}. {formatClauseHeadingTitle(section.title)}
                    </h3>

                    <div className="mt-3.5 space-y-3.5">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className="break-words font-body text-[15px] leading-[1.78] text-text"
                        >
                          <EnomotiaText text={paragraph} />
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* Minimal Bottom Governance & Cross-Policy Links */}
              <footer className="mt-12 space-y-4 border-t border-divider pt-7">
                {showCookieManager ? (
                  <button
                    type="button"
                    onClick={openCookiePreferences}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover"
                  >
                    <span>Manage Cookie Preferences</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    href={ROUTES.CONTACT}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover"
                  >
                    <span>Contact Club Governance Desk</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                )}

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                  {relatedLinks.map((link) => (
                    <Link
                      key={`${link.href}-mob`}
                      href={link.href}
                      className="inline-flex min-h-[40px] items-center gap-1.5 font-subheading text-[11px] font-semibold uppercase tracking-[0.12em] text-text underline decoration-divider underline-offset-4 transition-colors hover:text-maroon"
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </footer>
            </div>

            {/* Desktop (lg+): Untouched Sticky Scrollspy Governance Architecture */}
            <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid lg:grid-cols-12 lg:gap-16">
              {/* Left Sticky Unboxed Governance Index */}
              <aside className="text-heading lg:sticky lg:top-[calc(var(--navbar-height)+2rem)] lg:col-span-5 xl:col-span-4">
                <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
                  {sidebar.cursiveEyebrow}
                </p>

                <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[0.96] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                  {sidebar.titleLines.map((line, idx) => (
                    <span
                      key={line}
                      className={`block ${idx === lastTitleIdx ? "text-focus-ring" : "text-heading"}`}
                    >
                      {line}
                    </span>
                  ))}
                </h2>

                <p className="mt-5 max-w-md font-body text-xs leading-relaxed text-text sm:text-sm">
                  {sidebar.subtitle}
                </p>

                {/* Scroll-Synced Numbered Clause Index */}
                <nav aria-label="Policy sections" className="mt-8 space-y-1">
                  {sections.map((section, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={section.number}
                        type="button"
                        onClick={() => scrollToClause(idx)}
                        aria-current={isActive ? "location" : undefined}
                        className={`group flex min-h-[44px] w-full cursor-pointer items-start gap-3 py-2.5 text-left font-subheading text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                          isActive
                            ? "font-bold text-heading"
                            : "font-medium text-muted hover:text-maroon"
                        }`}
                      >
                        <span
                          className={`shrink-0 tabular-nums transition-colors duration-200 ${
                            isActive ? "text-focus-ring" : "text-muted/80 group-hover:text-maroon"
                          }`}
                        >
                          {section.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`mt-[0.45em] h-px shrink-0 transition-all duration-300 ${
                            isActive
                              ? "w-7 bg-focus-ring"
                              : "w-3 bg-divider group-hover:w-5 group-hover:bg-maroon"
                          }`}
                        />
                        <span className="min-w-0 whitespace-normal break-words leading-snug lg:truncate">
                          {section.title}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {/* Primary Pill CTA */}
                <div className="mt-8">
                  {showCookieManager ? (
                    <button
                      type="button"
                      onClick={openCookiePreferences}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-primary px-5 py-3.5 text-center font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary shadow-[0_12px_28px_rgba(34, 30, 30,0.16)] transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:w-auto sm:px-7"
                    >
                      <span>Manage Cookie Preferences</span>
                      <ArrowRight size={13} className="shrink-0" aria-hidden="true" />
                    </button>
                  ) : (
                    <Link
                      href={ROUTES.CONTACT}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-primary px-5 py-3.5 text-center font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary shadow-[0_12px_28px_rgba(34, 30, 30,0.16)] transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:w-auto sm:px-7"
                    >
                      <span>Contact Club Governance Desk</span>
                      <ArrowRight size={13} className="shrink-0" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                {/* Compact Document Metadata & Cross Links */}
                <div className="mt-6 flex flex-wrap items-center gap-2 font-subheading text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {metadata?.code ? (
                    <span className="rounded-md bg-background/80 px-2.5 py-1 text-heading/80">
                      {metadata.code}
                    </span>
                  ) : null}
                  <span className="rounded-md bg-background/80 px-2.5 py-1">{lastUpdated}</span>
                  <span className="rounded-md bg-background/80 px-2.5 py-1 tabular-nums">
                    {String(sections.length).padStart(2, "0")} Clauses
                  </span>
                  {metadata?.deskEmail ? (
                    <a
                      href={`mailto:${metadata.deskEmail}`}
                      className="inline-flex min-h-[44px] items-center break-words break-all rounded-md bg-background/80 px-2.5 py-2 text-heading underline decoration-divider underline-offset-4 transition-colors hover:text-maroon hover:decoration-maroon sm:break-normal lg:min-h-0 lg:py-1"
                    >
                      {metadata.deskEmail}
                    </a>
                  ) : null}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center gap-1.5 py-1.5 font-subheading text-[11px] font-semibold uppercase tracking-[0.12em] text-text transition-colors hover:text-maroon"
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={12} className="text-current" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </aside>

              {/* Right Open Editorial Clause Sections with Active Focus Fade */}
              <div className="space-y-14 md:space-y-20 lg:col-span-7 xl:col-span-7 xl:col-start-6">
                {sections.map((section, idx) => {
                  const isActive = idx === activeIndex;

                  return (
                    <article
                      key={section.number}
                      id={`clause-${section.number}`}
                      ref={(el) => {
                        clauseRefs.current[idx] = el;
                      }}
                      onClick={isDesktop && !isActive ? () => scrollToClause(idx) : undefined}
                      className={`scroll-mt-[calc(var(--navbar-height)+2rem)] border-t border-divider pt-8 transition-opacity duration-500 md:pt-10 ${
                        isActive
                          ? "opacity-100"
                          : "opacity-100 lg:cursor-pointer lg:opacity-25 lg:hover:opacity-65"
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-muted tabular-nums">
                          {section.number}
                          {section.tag ? ` · ${section.tag}` : ""}
                        </span>
                      </div>

                      <h2 className="break-words font-heading text-2xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-3xl md:text-[2.15rem]">
                        {section.title}
                      </h2>

                      <div className="mt-5 max-w-2xl space-y-4">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className="break-words font-body text-sm leading-[1.78] text-text sm:text-[15px]"
                          >
                            <EnomotiaText text={paragraph} />
                          </p>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        }
      />
    </main>
  );
}
