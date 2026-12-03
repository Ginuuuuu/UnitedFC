"use client";

import { ArrowRight, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { COOKIE_CONSENT_EVENT } from "@/data/legal";

export function LegalDocumentLayout({ data, showCookieManager = false }) {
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
          <section className="flex min-h-[100svh] items-center bg-section py-20 md:py-28">
            <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
              <RevealBlock>
                <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
                  {data.intro.eyebrow}
                </p>
                <h2 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                  {data.intro.title}
                </h2>
                <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-text sm:text-lg">
                  {data.intro.description}
                </p>

                <div className="mt-14 grid grid-cols-2 gap-8 border-t border-divider pt-10 md:grid-cols-4">
                  {data.intro.meta.map((item) => (
                    <div key={item.label}>
                      <p className="font-sports text-4xl tracking-wide text-accent sm:text-5xl">
                        {item.value}
                      </p>
                      <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            </div>
          </section>
        }
      />

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-start gap-12 px-[var(--section-padding-x)] lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              CLUB GOVERNANCE
            </p>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-heading sm:text-3xl">
              Clause &amp; Compliance Ledger
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-text">
              Reviewed across United Thamizhagam FC operations in Chennai. Questions may be directed
              to <span className="text-heading">hello@unitedfc.club</span>.
            </p>

            {showCookieManager ? (
              <button
                type="button"
                onClick={openCookiePreferences}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.16em] text-heading transition-opacity hover:opacity-90 focus:outline-none"
              >
                <SlidersHorizontal size={14} className="text-accent" aria-hidden="true" />
                <span>Manage Cookie Preferences</span>
              </button>
            ) : null}

            <div className="mt-10 space-y-3 border-t border-divider pt-6">
              <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-text/75">
                Related Club Policies
              </p>
              <div className="flex flex-col gap-2.5">
                {data.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-accent transition-opacity hover:opacity-80"
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="divide-y divide-divider border-y border-divider">
              {data.sections.map((section, index) => (
                <RevealBlock key={section.number} delay={index * 0.04}>
                  <article className="grid grid-cols-[3.25rem_1fr] items-baseline gap-4 py-8">
                    <span className="font-sports text-3xl tracking-wider text-accent">
                      {section.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-heading sm:text-2xl">
                        {section.title}
                      </h3>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-text sm:text-base">
                        {section.body}
                      </p>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>

            {data.tableRows ? (
              <RevealBlock delay={0.12} className="mt-16">
                <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  {data.tableTitle}
                </p>
                <div className="mt-5 overflow-x-auto border-y border-divider">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-divider">
                        {data.tableHeaders.map((header) => (
                          <th
                            key={header}
                            className="py-3.5 pr-6 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-accent"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-divider font-body text-xs sm:text-sm">
                      {data.tableRows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, colIndex) => (
                            <td
                              key={`${row[0]}-${colIndex}`}
                              className={`py-4 pr-6 ${
                                colIndex === 0
                                  ? "font-semibold text-heading"
                                  : colIndex === row.length - 1
                                    ? "font-semibold text-accent"
                                    : "text-text"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </RevealBlock>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
