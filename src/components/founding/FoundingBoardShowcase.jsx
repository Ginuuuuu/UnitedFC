"use client";

import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { getEditorialTheme } from "@/constants/editorialPalette";
import { FOUNDING_TEAM_DATA } from "@/data/foundingTeam";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function FounderDossierContent({ member, theme }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={cn(
            "font-subheading text-[11px] font-bold uppercase tracking-[0.2em]",
            theme.accentText,
          )}
        >
          SEAT {member.index} / 07
        </span>
        <span
          className={cn(
            "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
            member.isTba ? "bg-background/85 text-text" : theme.badge,
          )}
        >
          {member.wing ?? member.category}
        </span>
      </div>

      <h3 className="mt-3 font-subheading text-2xl font-extrabold leading-tight text-heading sm:text-[1.75rem]">
        {member.name}
      </h3>

      <p
        className={cn(
          "mt-1 font-subheading text-xs font-bold uppercase tracking-[0.16em]",
          theme.accentText,
        )}
      >
        <EnomotiaText text={member.role} />
      </p>

      {member.desk || member.status ? (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {member.desk ? (
            <div className="rounded-[6px] bg-background/90 px-3 py-2">
              <p
                className={cn(
                  "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                  theme.accentText,
                )}
              >
                Desk Scope
              </p>
              <p className="mt-0.5 font-body text-xs font-semibold text-heading">{member.desk}</p>
            </div>
          ) : null}
          {member.status ? (
            <div className="rounded-[6px] bg-background/90 px-3 py-2">
              <p
                className={cn(
                  "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                  theme.accentText,
                )}
              >
                Seat Status
              </p>
              <p className="mt-0.5 font-body text-xs font-semibold text-heading">
                {member.status}
                {member.tenure ? ` • ${member.tenure}` : ""}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mt-5">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-heading/85">
          {member.focus}
        </p>
        <p className="mt-2 font-body text-sm leading-relaxed text-text">
          <EnomotiaText text={member.bio} />
        </p>
      </div>

      {member.mandates?.length ? (
        <div className="mt-5">
          <p
            className={cn(
              "font-subheading text-[11px] font-bold uppercase tracking-[0.18em]",
              theme.accentText,
            )}
          >
            Core Ownership
          </p>
          <ul className="mt-2.5 space-y-2 font-body text-xs leading-relaxed text-heading/90 sm:text-sm">
            {member.mandates.map((mandate) => (
              <li key={mandate} className="flex items-start gap-2.5">
                <span className={cn("mt-0.5 font-bold", theme.accentText)} aria-hidden="true">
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

  const currentPos = currentMember
    ? visibleMembers.findIndex((member) => member.index === currentMember.index)
    : 0;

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

  if (!currentMember) {
    return null;
  }

  const currentMemberSeatIdx = Math.max(
    0,
    leaders.members.findIndex((member) => member.index === currentMember.index),
  );
  const currentTheme = getEditorialTheme(currentMemberSeatIdx);

  return (
    <section id="founders-board" className="scroll-mt-24 bg-background py-24 md:py-32">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Header + Crisp Category Filter Tabs */}
        <RevealBlock className="flex flex-col justify-between gap-8 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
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
            aria-label="Filter founding team by seat status"
            className="flex flex-wrap items-center gap-2"
          >
            {leaders.categories.map((category, idx) => {
              const isSelected = activeCategory === category;
              const tabTheme = getEditorialTheme(idx);
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={cn(
                    "cursor-pointer whitespace-nowrap rounded-full px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none",
                    isSelected
                      ? tabTheme.solidBg
                      : cn(tabTheme.softBg, tabTheme.softBgHover, tabTheme.deepText),
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Master-Detail Asymmetric 12-Column Split */}
        <div className="mt-2 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail: Clickable 7-Seat Cards */}
          <div className="space-y-3 lg:col-span-7">
            {visibleMembers.map((member) => {
              const isSelected = currentMember.index === member.index;
              const seatIdx = Math.max(
                0,
                leaders.members.findIndex((item) => item.index === member.index),
              );
              const seatTheme = getEditorialTheme(seatIdx);

              return (
                <div key={member.index}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(member.index)}
                    aria-expanded={isSelected}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[6px] px-5 py-5 text-left transition-colors focus:outline-none",
                      isSelected ? seatTheme.mediumBg : cn(seatTheme.softBg, seatTheme.softBgHover),
                    )}
                  >
                    <div className="grid flex-1 grid-cols-[2.75rem_1fr] items-baseline gap-4 sm:grid-cols-[3.5rem_1fr]">
                      <span
                        className={cn(
                          "font-sports text-3xl leading-none tracking-wider transition-colors sm:text-4xl",
                          seatTheme.accentText,
                        )}
                      >
                        {member.index}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3
                            className={cn(
                              "font-subheading text-xl font-bold sm:text-2xl",
                              member.isTba ? "text-heading/75" : "text-heading",
                            )}
                          >
                            {member.name}
                          </h3>
                          {member.badge ? (
                            <span
                              className={cn(
                                "rounded-[6px] px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                                member.isTba ? "bg-background/85 text-text" : seatTheme.badge,
                              )}
                            >
                              {member.badge}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1.5 font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-text">
                          {member.role}
                        </p>

                        {member.desk ? (
                          <p className="mt-1.5 font-body text-xs text-heading/80">
                            {member.wing} • {member.desk}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <span className={cn("shrink-0", seatTheme.accentText)}>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className={cn(
                          "hidden transition-transform duration-200 lg:block",
                          isSelected
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-1 opacity-55 group-hover:translate-x-0 group-hover:opacity-100",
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

                  {/* Mobile / Tablet Inline Disclosure Card */}
                  {isSelected ? (
                    <div className={cn("mt-2 rounded-[6px] p-5 lg:hidden", seatTheme.softBg)}>
                      <FounderDossierContent member={member} theme={seatTheme} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right Rail: Fixed Sticky Active Founder Dossier Card (Desktop, Zero Inner Scrollbar) */}
          <aside
            aria-live="polite"
            className={cn(
              "hidden min-h-[27rem] flex-col justify-between rounded-[6px] p-6 transition-colors duration-300 lg:sticky lg:top-24 lg:col-span-5 lg:flex xl:p-7",
              currentTheme.softBg,
            )}
          >
            {prefersReducedMotion ? (
              <FounderDossierContent member={currentMember} theme={currentTheme} />
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentMember.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FounderDossierContent member={currentMember} theme={currentTheme} />
                </motion.div>
              </AnimatePresence>
            )}

            {/* Sequential Founder Navigation */}
            <div className="mt-7 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous founding seat"
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-[6px] bg-background px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  currentTheme.solidBgHover,
                )}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Prev</span>
              </button>

              <span className="font-sports text-xl tracking-wider text-heading tabular-nums">
                {String(currentPos + 1).padStart(2, "0")} /{" "}
                {String(visibleMembers.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next founding seat"
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-[6px] bg-background px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  currentTheme.solidBgHover,
                )}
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
