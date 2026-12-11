"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { EDITORIAL_THEMES, getEditorialTheme } from "@/constants/editorialPalette";
import { COOKIE_CONSENT_EVENT } from "@/data/legal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function LegalDocumentLayout({ data, showCookieManager = false }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const clauseRefs = useRef([]);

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

  const scrollToClause = (idx) => {
    const node = clauseRefs.current[idx];
    if (!node) return;
    node.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveIndex(idx);
  };

  const openCookiePreferences = () => {
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  };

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
          <section className="w-full bg-[#DED9D3] pt-16 pb-20 md:pt-24 md:pb-28">
            <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-8 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-10">
              {/* Left Sticky Index & Governance Metadata Card */}
              <aside className="rounded-[6px] bg-background p-6 sm:p-7 lg:sticky lg:top-[calc(var(--navbar-height)+1.5rem)] lg:col-span-4 lg:flex lg:max-h-[calc(100svh-var(--navbar-height)-3rem)] lg:flex-col lg:justify-between lg:overflow-y-auto">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-accent text-3xl text-[#7A1725] sm:text-4xl">
                      {sidebar.cursiveEyebrow}
                    </p>
                    {metadata?.code ? (
                      <span className="rounded-[6px] bg-[#E8D6C5] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#350008]">
                        {metadata.code}
                      </span>
                    ) : null}
                  </div>

                  <h2 className="mt-2.5 font-heading text-3xl font-extrabold leading-[0.98] tracking-tight sm:text-4xl xl:text-[2.5rem]">
                    {sidebar.titleLines.map((line, idx) => (
                      <span
                        key={line}
                        className={`block ${idx === lastTitleIdx ? "text-[#7A1725]" : "text-heading"}`}
                      >
                        {line}
                      </span>
                    ))}
                  </h2>

                  <p className="mt-3 font-body text-xs leading-relaxed text-text sm:text-sm">
                    {sidebar.subtitle}
                  </p>

                  {/* Scroll-Synced Clause Index */}
                  <nav aria-label="Policy sections" className="mt-5 space-y-1">
                    {sections.map((section, idx) => {
                      const isActive = idx === activeIndex;
                      const clauseTheme = getEditorialTheme(idx);
                      return (
                        <button
                          key={section.number}
                          type="button"
                          onClick={() => scrollToClause(idx)}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "group flex w-full cursor-pointer items-center gap-3 rounded-[6px] px-2.5 py-1.5 text-left font-subheading text-xs uppercase tracking-[0.13em] transition-colors duration-200 focus:outline-none",
                            isActive
                              ? cn(clauseTheme.softBg, "font-bold", clauseTheme.deepText)
                              : "bg-transparent font-medium text-text/70 hover:bg-[#F3EBE7] hover:text-heading",
                          )}
                        >
                          <span
                            className={cn(
                              "shrink-0 tabular-nums transition-colors duration-200",
                              isActive ? clauseTheme.accentText : "text-text/50",
                            )}
                          >
                            {section.number}
                          </span>
                          <span className="truncate leading-snug">{section.title}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="mt-5">
                  <div className="rounded-[6px] bg-[#E8D6C5] p-3.5 sm:p-4">
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                      <div>
                        <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A1725]">
                          UPDATED
                        </dt>
                        <dd className="mt-0.5 font-body text-xs font-bold uppercase tracking-[0.08em] text-heading">
                          {lastUpdated}
                        </dd>
                      </div>

                      <div>
                        <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A1725]">
                          SECTIONS
                        </dt>
                        <dd className="mt-0.5 font-body text-xs font-bold uppercase tracking-[0.08em] text-heading tabular-nums">
                          {String(sections.length).padStart(2, "0")} CLAUSES
                        </dd>
                      </div>

                      {metadata?.jurisdiction ? (
                        <div>
                          <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A1725]">
                            JURISDICTION
                          </dt>
                          <dd className="mt-0.5 font-body text-xs font-semibold text-heading">
                            {metadata.jurisdiction}
                          </dd>
                        </div>
                      ) : null}

                      {metadata?.deskEmail ? (
                        <div>
                          <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A1725]">
                            DATA DESK
                          </dt>
                          <dd className="mt-0.5 truncate font-body text-xs font-semibold text-[#350008]">
                            <a
                              href={`mailto:${metadata.deskEmail}`}
                              className="transition-opacity hover:opacity-80 focus:outline-none"
                            >
                              {metadata.deskEmail}
                            </a>
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>

                  {showCookieManager ? (
                    <button
                      type="button"
                      onClick={openCookiePreferences}
                      className={cn(
                        "mt-3.5 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none",
                        EDITORIAL_THEMES.darkBurgundy.solidBg,
                        EDITORIAL_THEMES.darkBurgundy.solidBgHover,
                      )}
                    >
                      <span>Preferences</span>
                      <ArrowRight size={13} className="text-[#D6B58C]" aria-hidden="true" />
                    </button>
                  ) : null}

                  <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {relatedLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1.5 font-subheading text-[11px] font-semibold uppercase tracking-[0.12em] text-text transition-colors hover:text-[#7A1725]"
                      >
                        <span>{link.label}</span>
                        <ArrowRight size={12} className="text-[#7A1725]" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Right Numbered Legal Clause Cards */}
              <div className="space-y-5 lg:col-span-8">
                {sections.map((section, idx) => {
                  const isActive = idx === activeIndex;
                  const clauseTheme = getEditorialTheme(idx);

                  return (
                    <article
                      key={section.number}
                      id={`clause-${section.number}`}
                      ref={(el) => {
                        clauseRefs.current[idx] = el;
                      }}
                      className="scroll-mt-[calc(var(--navbar-height)+1.5rem)] rounded-[6px] bg-background p-6 sm:p-8 md:p-10"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 sm:items-center">
                        <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center">
                          <span
                            className={cn(
                              "inline-flex shrink-0 items-center justify-center rounded-[6px] px-2.5 py-1 font-sports text-xl leading-none tracking-wider tabular-nums transition-colors duration-200 sm:text-2xl",
                              isActive ? clauseTheme.solidBg : clauseTheme.softBadge,
                            )}
                          >
                            {section.number}
                          </span>
                          <h2 className="font-heading text-xl font-extrabold uppercase tracking-tight text-heading sm:text-2xl">
                            {section.title}
                          </h2>
                        </div>

                        {section.tag ? (
                          <span
                            className={cn(
                              "shrink-0 rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                              clauseTheme.softBg,
                              clauseTheme.deepText,
                            )}
                          >
                            {section.tag}
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-5 space-y-4">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className="font-body text-sm leading-[1.78] text-text sm:text-[15px]"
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
