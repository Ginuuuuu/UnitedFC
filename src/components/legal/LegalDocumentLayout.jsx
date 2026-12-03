"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { COOKIE_CONSENT_EVENT } from "@/data/legal";

export function LegalDocumentLayout({ data, showCookieManager = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const clauseRefs = useRef([]);

  useEffect(() => {
    let rafId = null;

    const updateActiveClause = () => {
      const targetY = window.innerHeight * 0.36;
      let closestIdx = 0;
      let minDist = Infinity;

      clauseRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const anchor = rect.top + Math.min(rect.height * 0.35, 110);
        const dist = Math.abs(anchor - targetY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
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
    node.scrollIntoView({ behavior: "smooth", block: "center" });
    setActiveIndex(idx);
  };

  const openCookiePreferences = () => {
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  };

  const { lastUpdated, sections, relatedLinks } = data;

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
          <section className="w-full bg-section py-10 md:py-12">
            <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-start gap-12 px-[var(--section-padding-x)] lg:grid-cols-12 lg:gap-14">
              {/* Left Sticky Full-Height Contents Rail */}
              <aside className="lg:sticky lg:top-[var(--navbar-height)] lg:col-span-4 lg:flex lg:h-[calc(100svh-var(--navbar-height))] lg:flex-col lg:justify-between lg:py-6">
                <div>
                  <div className="flex items-center justify-between border-b border-divider pb-4 font-body text-xs font-bold uppercase tracking-[0.16em]">
                    <span className="text-text/75">LAST UPDATED</span>
                    <span className="text-heading">{lastUpdated}</span>
                  </div>

                  <p className="mt-6 mb-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-text/75">
                    CONTENTS
                  </p>
                </div>

                <nav
                  aria-label="Policy sections"
                  className="my-auto flex flex-col justify-center space-y-1 py-4"
                >
                  {sections.map((section, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={section.number}
                        type="button"
                        onClick={() => scrollToClause(idx)}
                        className={`flex w-full cursor-pointer items-baseline gap-4 px-4 py-3 text-left font-body text-xs uppercase tracking-[0.07em] transition-colors duration-200 focus:outline-none sm:text-[13px] ${
                          isActive
                            ? "bg-accent font-bold text-background"
                            : "bg-transparent font-medium text-text hover:text-heading"
                        }`}
                      >
                        <span
                          className={`shrink-0 tabular-nums ${
                            isActive ? "text-background/85" : "text-text/60"
                          }`}
                        >
                          {section.number}
                        </span>
                        <span className="leading-snug">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="border-t border-divider pt-5">
                  {showCookieManager ? (
                    <div className="mb-4 pb-4 border-b border-divider">
                      <button
                        type="button"
                        onClick={openCookiePreferences}
                        className="inline-flex cursor-pointer items-center gap-2 font-body text-xs font-bold uppercase tracking-[0.14em] text-accent transition-opacity hover:opacity-80 focus:outline-none sm:text-[13px]"
                      >
                        <span>Manage Cookie Preferences</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  ) : null}

                  <div className="flex flex-col gap-2.5">
                    {relatedLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center justify-between font-body text-xs font-semibold uppercase tracking-[0.12em] text-text transition-colors hover:text-accent sm:text-[13px]"
                      >
                        <span>{link.label}</span>
                        <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Right Paragraph-Only Legal Clauses Column */}
              <div className="lg:col-span-7 lg:col-start-6">
                <div className="divide-y divide-divider border-t border-divider">
                  {sections.map((section, idx) => (
                    <article
                      key={section.number}
                      ref={(el) => {
                        clauseRefs.current[idx] = el;
                      }}
                      className="py-10 first:pt-8 last:pb-16 sm:py-12"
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
                            {paragraph}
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
