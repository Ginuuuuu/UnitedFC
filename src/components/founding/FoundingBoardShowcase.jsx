"use client";

import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { FOUNDING_TEAM_DATA } from "@/data/foundingTeam";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function ExecutiveDossierStage({ member, currentPos, total, onStep }) {
  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left Identity & Scope Column */}
      <div className="flex flex-col justify-between lg:col-span-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-maroon px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-on-primary">
              SEAT {member.index} / 07
            </span>
            <span className="font-subheading text-xs font-bold uppercase tracking-[0.16em] text-focus-ring">
              {member.wing ?? member.category}
            </span>
          </div>

          <h3 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl">
            {member.name}
          </h3>

          <p className="mt-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-maroon sm:text-sm">
            <EnomotiaText text={member.role} />
          </p>

          {member.desk || member.status ? (
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {member.desk ? (
                <div className="rounded-xl border-0 bg-gradient-to-b from-background/95 to-background/40 p-4">
                  <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                    Desk Scope
                  </p>
                  <p className="mt-1 font-body text-xs font-semibold text-heading">{member.desk}</p>
                </div>
              ) : null}
              {member.status ? (
                <div className="rounded-xl border-0 bg-gradient-to-b from-background/95 to-background/40 p-4">
                  <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                    Seat Status
                  </p>
                  <p className="mt-1 font-body text-xs font-semibold text-heading">
                    {member.status}
                    {member.tenure ? ` • ${member.tenure}` : ""}
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Sequential Prev / Next Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 sm:justify-start sm:gap-4">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous founding seat"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border-0 bg-background/85 px-3.5 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:px-4"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Prev Seat</span>
          </button>

          <span className="font-sports text-xl tracking-wider text-heading tabular-nums">
            {String(currentPos + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next founding seat"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border-0 bg-background/85 px-3.5 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:px-4"
          >
            <span>Next Seat</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Right Executive Mandate & Ownership Panel */}
      <div className="rounded-2xl border-0 bg-gradient-to-b from-background/95 via-background/85 to-background/40 p-6 pb-8 lg:col-span-7 sm:p-8">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-maroon">
          {member.focus}
        </p>

        <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
          <EnomotiaText text={member.bio} />
        </p>

        {member.mandates?.length ? (
          <div className="mt-6 space-y-2.5 pt-2">
            <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-focus-ring">
              Core Ownership &amp; Mandate
            </p>
            <ul className="space-y-2">
              {member.mandates.map((mandate) => (
                <li
                  key={mandate}
                  className="flex items-start gap-2.5 rounded-xl bg-section/70 px-4 py-3 font-body text-xs font-medium leading-relaxed text-heading sm:text-sm"
                >
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-maroon"
                    aria-hidden="true"
                  />
                  <span>
                    <EnomotiaText text={mandate} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function FoundingBoardShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const dossierPanelRef = useRef(null);
  const { leaders } = FOUNDING_TEAM_DATA;
  const members = leaders.members;
  const [activePos, setActivePos] = useState(0);
  const tabRefs = useRef([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const topLineX = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const bottomLineX = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const enableHorizontalScroll = !prefersReducedMotion;

  if (members.length === 0) {
    return null;
  }

  const currentMember = members[activePos] ?? members[0];

  const handleSelectSeat = (idx) => {
    setActivePos(idx);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        dossierPanelRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  const handleStep = (direction) => {
    setActivePos((prev) => (prev + direction + members.length) % members.length);
  };

  const handleTabKeyDown = (event, idx) => {
    let next = null;
    if (event.key === "ArrowRight") next = (idx + 1) % members.length;
    else if (event.key === "ArrowLeft") next = (idx - 1 + members.length) % members.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = members.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActivePos(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      ref={sectionRef}
      id="founders-board"
      className="scroll-mt-24 overflow-x-clip bg-background py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Centered Flowing Founder Heading Without Wait/Confirmed Framing or Filter CTAs */}
        <RevealBlock className="mx-auto max-w-3xl text-center">
          <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
            / The Seven Founders
          </p>
          <h2 className="mt-3 overflow-hidden font-heading text-[1.65rem] font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
            <motion.span
              style={enableHorizontalScroll ? { x: topLineX } : undefined}
              className="block text-heading"
            >
              Four Confirmed.
            </motion.span>
            <motion.span
              style={enableHorizontalScroll ? { x: bottomLineX } : undefined}
              className="block text-maroon"
            >
              Three To Be Announced.
            </motion.span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
            {leaders.subtitle}
          </p>
        </RevealBlock>

        {/* Mobile & Tablet (< lg): Swipeable 7-Seat Strip + Instant Executive Dossier Card */}
        <div className="mt-8 space-y-4 lg:hidden">
          <div
            role="tablist"
            aria-label="Mobile seven founding seats directory"
            className="flex snap-x gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {members.map((member, idx) => {
              const isSelected = idx === activePos;
              return (
                <button
                  key={`${member.index}-mob`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePos(idx)}
                  className={cn(
                    "relative flex w-[7.75rem] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    isSelected
                      ? "bg-gradient-to-b from-charcoal via-charcoal to-charcoal/85 text-on-primary"
                      : member.isTba
                        ? "bg-gradient-to-b from-subtle via-subtle/75 to-transparent text-text"
                        : "bg-gradient-to-b from-section via-section/85 to-transparent text-heading",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 right-0 left-0 h-[3px]",
                      isSelected ? "bg-maroon opacity-100" : "opacity-0",
                    )}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-sports text-2xl leading-none tracking-wider",
                        isSelected ? "text-on-primary" : "text-maroon",
                      )}
                    >
                      {member.index}
                    </span>
                    <span
                      className={cn(
                        "font-subheading text-[9px] font-bold uppercase tracking-[0.14em]",
                        isSelected
                          ? "text-on-primary/75"
                          : member.isTba
                            ? "text-muted"
                            : "text-focus-ring",
                      )}
                    >
                      {member.isTba ? "TBA" : "LIVE"}
                    </span>
                  </div>
                  <div className="mt-2.5">
                    <p
                      className={cn(
                        "line-clamp-1 font-subheading text-xs font-extrabold",
                        isSelected ? "text-on-primary" : "text-heading",
                      )}
                    >
                      {member.name}
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 line-clamp-1 font-subheading text-[9px] font-bold uppercase tracking-[0.08em]",
                        isSelected ? "text-on-primary/70" : "text-focus-ring",
                      )}
                    >
                      {member.wing ?? member.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl bg-gradient-to-b from-section via-section/90 to-transparent p-5 pb-6"
          >
            {prefersReducedMotion ? (
              <MobileFounderDossier
                member={currentMember}
                currentPos={activePos}
                total={members.length}
                onStep={handleStep}
              />
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${currentMember.index}-mob-stage`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <MobileFounderDossier
                    member={currentMember}
                    currentPos={activePos}
                    total={members.length}
                    onStep={handleStep}
                  />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Desktop (lg+): Untouched Horizontal 7-Seat Strip + Dossier */}
        <div className="hidden lg:block">
          <div
            role="tablist"
            aria-label="Seven founding seats directory"
            className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7"
          >
            {members.map((member, idx) => {
              const isSelected = idx === activePos;
              return (
                <button
                  key={member.index}
                  ref={(node) => {
                    tabRefs.current[idx] = node;
                  }}
                  id={`founder-seat-tab-${member.index}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="founder-dossier-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectSeat(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "group relative flex min-h-[6.75rem] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-0 p-3 text-left shadow-none transition-all duration-200 last:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:last:col-span-4 lg:min-h-[9.25rem] lg:p-4 lg:last:col-span-1",
                    isSelected
                      ? "bg-gradient-to-b from-charcoal via-charcoal to-charcoal/85 text-on-primary"
                      : member.isTba
                        ? "bg-gradient-to-b from-subtle via-subtle/75 to-transparent text-text hover:from-section/80"
                        : "bg-gradient-to-b from-section via-section/85 to-transparent text-heading hover:from-surface/75",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 right-0 left-0 h-[3px] transition-opacity duration-200",
                      isSelected
                        ? "bg-maroon opacity-100"
                        : "bg-maroon/40 opacity-0 group-hover:opacity-100",
                    )}
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-sports text-2xl leading-none tracking-wider",
                        isSelected ? "text-on-primary" : "text-maroon",
                      )}
                    >
                      {member.index}
                    </span>
                    <span
                      className={cn(
                        "font-subheading text-[9px] font-bold uppercase tracking-[0.14em]",
                        isSelected
                          ? "text-on-primary/75"
                          : member.isTba
                            ? "text-muted"
                            : "text-focus-ring",
                      )}
                    >
                      {member.isTba ? "TBA" : "LIVE"}
                    </span>
                  </div>

                  <div className="mt-3">
                    <p
                      className={cn(
                        "line-clamp-2 font-subheading text-xs font-extrabold leading-snug sm:text-[13px]",
                        isSelected
                          ? "text-on-primary"
                          : member.isTba
                            ? "text-heading/70 group-hover:text-maroon"
                            : "text-heading group-hover:text-maroon",
                      )}
                    >
                      {member.name}
                    </p>
                    <p
                      className={cn(
                        "mt-1 font-subheading text-[9px] font-bold uppercase leading-tight tracking-[0.06em] sm:tracking-[0.12em]",
                        isSelected ? "text-on-primary/70" : "text-focus-ring",
                      )}
                    >
                      {member.wing ?? member.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Full-Width Outline-Free Fade-Up Executive Dossier Stage */}
          <div
            ref={dossierPanelRef}
            id="founder-dossier-panel"
            role="tabpanel"
            aria-labelledby={`founder-seat-tab-${currentMember.index}`}
            aria-live="polite"
            className="mt-5 scroll-mt-24 rounded-2xl border-0 bg-gradient-to-b from-section via-section/88 to-transparent p-6 pb-10 shadow-none sm:p-10 lg:p-12"
          >
            {prefersReducedMotion ? (
              <ExecutiveDossierStage
                member={currentMember}
                currentPos={activePos}
                total={members.length}
                onStep={handleStep}
              />
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentMember.index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ExecutiveDossierStage
                    member={currentMember}
                    currentPos={activePos}
                    total={members.length}
                    onStep={handleStep}
                  />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileFounderDossier({ member, currentPos, total, onStep }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-maroon px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-on-primary">
            SEAT {member.index} / 07
          </span>
          <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-focus-ring">
            {member.wing ?? member.category}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous founding seat"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-background/90 text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
          >
            <ArrowLeft size={14} aria-hidden="true" />
          </button>
          <span className="min-w-[2.5rem] text-center font-sports text-base tracking-wider text-heading tabular-nums">
            {String(currentPos + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next founding seat"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-background/90 text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
          >
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div>
        <h3 className="font-heading text-2xl font-extrabold leading-tight text-heading">
          {member.name}
        </h3>
        <p className="mt-1 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-maroon">
          <EnomotiaText text={member.role} />
        </p>
      </div>

      {member.desk || member.status ? (
        <div className="grid grid-cols-2 gap-2.5">
          {member.desk ? (
            <div className="rounded-xl bg-gradient-to-b from-background/95 to-background/45 p-3">
              <p className="font-subheading text-[9px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Desk Scope
              </p>
              <p className="mt-1 font-body text-xs font-semibold leading-snug text-heading">
                {member.desk}
              </p>
            </div>
          ) : null}
          {member.status ? (
            <div className="rounded-xl bg-gradient-to-b from-background/95 to-background/45 p-3">
              <p className="font-subheading text-[9px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Seat Status
              </p>
              <p className="mt-1 font-body text-xs font-semibold leading-snug text-heading">
                {member.status}
                {member.tenure ? ` • ${member.tenure}` : ""}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="rounded-2xl bg-gradient-to-b from-background/95 via-background/85 to-background/40 p-4">
        <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon">
          {member.focus}
        </p>
        <p className="mt-2 font-body text-xs leading-relaxed text-text">
          <EnomotiaText text={member.bio} />
        </p>

        {member.mandates?.length ? (
          <ul className="mt-3 space-y-2">
            {member.mandates.map((mandate) => (
              <li
                key={mandate}
                className="flex items-start gap-2 rounded-xl bg-section/70 px-3 py-2.5 font-body text-[11px] font-medium leading-snug text-heading"
              >
                <CheckCircle2
                  size={13}
                  className="mt-0.5 shrink-0 text-maroon"
                  aria-hidden="true"
                />
                <span>
                  <EnomotiaText text={mandate} />
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
