"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { COOKIE_CONSENT_EVENT } from "@/data/legal";

export function LegalDocumentLayout({ data, showCookieManager = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const clauseRefs = useRef([]);

  useEffect(() => {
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
  }, [data.sections.length]);

  const scrollToClause = (idx) => {
    const node = clauseRefs.current[idx];
    if (!node) return;
    node.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveIndex(idx);
  };

  const openCookiePreferences = () => {
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  };

  const { lastUpdated, sidebar, sections, relatedLinks } = data;
  const lastTitleIdx = sidebar.titleLines.length - 1;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={data.hero.word}
            description={data.hero.description}
            bullets={data.hero.bullets}
          />
        }
        secondSection={
          <section className="w-full bg-section pt-20 pb-16 md:pt-28 md:pb-24">
            <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-start gap-10 px-[var(--section-padding-x)] lg:grid-cols-12 lg:gap-10">
              {/* Left Sticky Column matching editorial Workbench reference */}
              <aside className="lg:sticky lg:top-[calc(var(--navbar-height)+1.5rem)] lg:col-span-4 lg:flex lg:min-h-[calc(100svh-var(--navbar-height)-3rem)] lg:flex-col lg:justify-between lg:py-4">
                <div>
                  <p className="font-accent text-3xl text-primary sm:text-4xl">
                    {sidebar.cursiveEyebrow}
                  </p>

                  <h2 className="mt-4 font-heading text-4xl font-extrabold leading-[0.98] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                    {sidebar.titleLines.map((line, idx) => (
                      <span
                        key={line}
                        className={`block ${idx === lastTitleIdx ? "text-primary" : "text-heading"}`}
                      >
                        {line}
                      </span>
                    ))}
                  </h2>

                  <p className="mt-6 max-w-md font-body text-sm leading-relaxed text-text sm:text-base">
                    {sidebar.subtitle}
                  </p>

                  {/* Scroll-synced dash numbered index */}
                  <nav aria-label="Policy sections" className="mt-10 space-y-3">
                    {sections.map((section, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={section.number}
                          type="button"
                          onClick={() => scrollToClause(idx)}
                          className={`flex w-full cursor-pointer items-center gap-3.5 text-left font-body text-xs uppercase tracking-[0.14em] transition-colors duration-300 focus:outline-none sm:text-sm ${
                            isActive
                              ? "font-bold text-heading"
                              : "font-medium text-text/45 hover:text-text/80"
                          }`}
                        >
                          <span
                            className={`shrink-0 tabular-nums transition-colors duration-300 ${
                              isActive ? "text-primary" : "text-text/45"
                            }`}
                          >
                            {section.number}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-px shrink-0 transition-all duration-300 ${
                              isActive ? "w-9 bg-primary" : "w-4 bg-text/30"
                            }`}
                          />
                          <span className="truncate leading-snug">{section.title}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="mt-10 border-t border-divider pt-5">
                  <div className="mb-4 flex items-center justify-between font-body text-[11px] font-bold uppercase tracking-[0.14em]">
                    <span className="text-text/70">UPDATED</span>
                    <span className="text-heading">{lastUpdated}</span>
                  </div>

                  {showCookieManager ? (
                    <button
                      type="button"
                      onClick={openCookiePreferences}
                      className="mb-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none"
                    >
                      <span>Manage Cookie Preferences</span>
                      <ArrowRight size={13} className="text-accent" aria-hidden="true" />
                    </button>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    {relatedLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-text transition-colors hover:text-primary"
                      >
                        <span>{link.label}</span>
                        <ArrowRight size={12} className="text-primary" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Right Paragraph-Only Legal Clauses Column */}
              <div className="lg:col-span-8 lg:pt-4">
                <div className="divide-y divide-divider border-t border-divider">
                  {sections.map((section, idx) => (
                    <article
                      key={section.number}
                      ref={(el) => {
                        clauseRefs.current[idx] = el;
                      }}
                      className="scroll-mt-[calc(var(--navbar-height)+1.5rem)] py-10 first:pt-6 last:pb-16 sm:py-12"
                    >
                      <h2 className="flex items-baseline gap-4 font-heading text-xl font-bold uppercase tracking-tight text-heading sm:text-2xl">
                        <span className="font-body text-base font-medium tabular-nums text-text/60 sm:text-lg">
                          {section.number}
                        </span>
                        <span>{section.title}</span>
                      </h2>

                      <div className="mt-5 space-y-4">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className="font-body text-sm leading-[1.75] text-text sm:text-[15px]"
                          >
                            <EnomotiaText text={paragraph} />
                          </p>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        }
      />
    </main>
  );
}
