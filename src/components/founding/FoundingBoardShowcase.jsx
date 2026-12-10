"use client";

import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { FOUNDING_TEAM_DATA } from "@/data/clubPages";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function FounderDossierContent({ member }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
          SEAT {member.index} / 07
        </span>
        <span
          className={cn(
            "font-body text-[11px] font-semibold uppercase tracking-[0.16em]",
            member.isTba ? "text-primary" : "text-text",
          )}
        >
          {member.wing ?? member.category}
        </span>
      </div>

      <h3 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-heading">
        {member.name}
      </h3>

      <p className="mt-1.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-primary">
        <EnomotiaText text={member.role} />
      </p>

      <div className="mt-6 pt-2">
        <p className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-heading/80">
          {member.focus}
        </p>
        <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
          <EnomotiaText text={member.bio} />
        </p>
      </div>

      {member.mandates?.length ? (
        <div className="mt-6 pt-2">
          <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Core Ownership
          </p>
          <ul className="mt-3 space-y-2.5 font-body text-xs leading-relaxed text-heading/90 sm:text-sm">
            {member.mandates.map((mandate) => (
              <li key={mandate} className="flex items-start gap-2.5">
                <span className="mt-0.5 font-bold text-primary" aria-hidden="true">
                  +
                </span>
                <span>
                  <EnomotiaText text={mandate} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function FoundingBoardShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const { leaders } = FOUNDING_TEAM_DATA;
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [activeIndex, setActiveIndex] = useState(leaders.members[0].index);

  const visibleMembers =
    activeCategory === "ALL"
      ? leaders.members
      : leaders.members.filter((member) => member.category === activeCategory);

  const currentMember =
    visibleMembers.find((member) => member.index === activeIndex) ?? visibleMembers[0];

  const currentPos = visibleMembers.findIndex((member) => member.index === currentMember.index);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList =
      category === "ALL"
        ? leaders.members
        : leaders.members.filter((member) => member.category === category);
    if (nextList.length > 0 && !nextList.some((member) => member.index === activeIndex)) {
      setActiveIndex(nextList[0].index);
    }
  };

  const handleStep = (direction) => {
    if (visibleMembers.length === 0) return;
    const nextPos = (currentPos + direction + visibleMembers.length) % visibleMembers.length;
    setActiveIndex(visibleMembers[nextPos].index);
  };

  return (
    <section id="founders-board" className="scroll-mt-24 bg-background py-24 md:py-32">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Header + Filter Bar */}
        <RevealBlock className="flex flex-col justify-between gap-8 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {leaders.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
              {leaders.title}
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {leaders.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter founding team by wing"
            className="flex flex-wrap items-center gap-2"
          >
            {leaders.categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-2 font-body text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none",
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "bg-section/65 text-text hover:text-heading",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Master-Detail Asymmetric 12-Column Split */}
        <div className="mt-4 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Rail: Interactive 8-Founder Ledger */}
          <div className="space-y-2 lg:col-span-7">
            {visibleMembers.map((member) => {
              const isSelected = currentMember.index === member.index;

              return (
                <div key={member.index}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(member.index)}
                    aria-expanded={isSelected}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-5 text-left transition-colors focus:outline-none",
                      isSelected ? "bg-surface/55" : "bg-transparent hover:bg-surface/30",
                    )}
                  >
                    <div className="grid flex-1 grid-cols-[2.75rem_1fr] items-baseline gap-4 sm:grid-cols-[3.5rem_1fr]">
                      <span
                        className={cn(
                          "font-sports text-3xl leading-none tracking-wider transition-colors sm:text-4xl",
                          isSelected ? "text-primary" : "text-primary/65 group-hover:text-primary",
                        )}
                      >
                        {member.index}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3
                            className={cn(
                              "font-heading text-xl font-bold sm:text-2xl",
                              member.isTba ? "text-heading/65" : "text-heading",
                            )}
                          >
                            {member.name}
                          </h3>
                          {member.badge ? (
                            <span
                              className={cn(
                                "font-body text-[11px] font-bold uppercase tracking-[0.16em]",
                                member.isTba ? "text-text" : "text-primary",
                              )}
                            >
                              • {member.badge}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1 font-body text-xs font-semibold uppercase tracking-[0.14em] text-text">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-primary">
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className={cn(
                          "hidden transition-transform duration-200 lg:block",
                          isSelected
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-1 opacity-40 group-hover:translate-x-0 group-hover:opacity-100",
                        )}
                      />
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={cn(
                          "transition-transform duration-200 lg:hidden",
                          isSelected ? "rotate-180" : "",
                        )}
                      />
                    </span>
                  </button>

                  {/* Mobile / Tablet Inline Disclosure */}
                  {isSelected ? (
                    <div className="bg-surface/40 px-4 py-5 lg:hidden">
                      <FounderDossierContent member={member} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right Rail: Sticky Active Founder Dossier (Desktop) */}
          <aside
            aria-live="polite"
            className="hidden pt-2 lg:sticky lg:top-28 lg:col-span-5 lg:block"
          >
            {prefersReducedMotion ? (
              <FounderDossierContent member={currentMember} />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMember.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FounderDossierContent member={currentMember} />
                </motion.div>
              </AnimatePresence>
            )}

            {/* Sequential Founder Navigation */}
            <div className="mt-8 flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="inline-flex cursor-pointer items-center gap-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-primary focus:outline-none"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Previous</span>
              </button>

              <span className="font-sports text-xl tracking-wider text-text">
                {String(currentPos + 1).padStart(2, "0")} /{" "}
                {String(visibleMembers.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => handleStep(1)}
                className="inline-flex cursor-pointer items-center gap-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-primary focus:outline-none"
              >
                <span>Next</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
