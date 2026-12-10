"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ROUTES } from "@/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const TABLE_GRADIENT_BG = {
  background:
    "linear-gradient(180deg, rgba(251, 247, 246, 0) 0%, rgba(251, 247, 246, 0.45) 72px, rgba(251, 247, 246, 0.88) 155px, #fbf7f6 235px, #fbf7f6 100%)",
};

const PORTRAIT_EDGE_MASK_STYLE = {
  maskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  WebkitMaskComposite: "source-in",
};

function formatStat(value) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }
  return String(value);
}

function formatPlainNumber(number) {
  return String(number ?? "")
    .trim()
    .replace(/^#/, "");
}

/**
 * Dynamically scales the background display name so it spans cleanly
 * from the left editorial margin to the right margin on every viewport.
 */
function AutoFitBgName({ lines, maxFontPx = 280, minFontPx = 42, className = "" }) {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const linesKey = lines.join("|");

  useLayoutEffect(() => {
    const container = containerRef.current;
    const heading = headingRef.current;
    if (!container || !heading) {
      return undefined;
    }

    let isActive = true;

    const fitText = () => {
      if (!isActive) {
        return;
      }

      const availableWidth = container.clientWidth;
      if (availableWidth <= 0) {
        return;
      }

      heading.style.fontSize = "100px";
      const measuredWidth = heading.scrollWidth;
      if (measuredWidth <= 0) {
        return;
      }

      const fitted = Math.max(
        minFontPx,
        Math.min(maxFontPx, Math.floor((availableWidth / measuredWidth) * 100 * 0.985)),
      );
      heading.style.fontSize = `${fitted}px`;
    };

    fitText();

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (isActive) {
          fitText();
        }
      });
    }

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", fitText);
      return () => {
        isActive = false;
        window.removeEventListener("resize", fitText);
      };
    }

    const observer = new ResizeObserver(fitText);
    observer.observe(container);
    return () => {
      isActive = false;
      observer.disconnect();
    };
  }, [linesKey, maxFontPx, minFontPx]);

  return (
    <div ref={containerRef} className={`w-full overflow-hidden text-center ${className}`}>
      <p
        ref={headingRef}
        className="inline-block whitespace-nowrap font-heading font-extrabold uppercase leading-[0.84] tracking-tighter text-primary/25"
        style={{ fontSize: `${Math.min(maxFontPx, 120)}px` }}
      >
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block">
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}

export function PlayerProfileView({ player, prevPlayer = null, nextPlayer = null }) {
  const prefersReducedMotion = useReducedMotion();
  const [showGoals, setShowGoals] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const tableSectionRef = useRef(null);
  const tableContentRef = useRef(null);

  const { scrollYProgress: sectionOverlapProgress } = useScroll({
    target: tableSectionRef,
    offset: ["start end", "start 22%"],
  });

  const { scrollYProgress: tableRevealProgress } = useScroll({
    target: tableContentRef,
    offset: ["start 92%", "start 55%"],
  });

  const heroBlur = useTransform(sectionOverlapProgress, [0, 0.85], ["blur(0px)", "blur(14px)"]);
  const heroOpacity = useTransform(sectionOverlapProgress, [0, 0.92], [1, 0.2]);
  const heroScale = useTransform(sectionOverlapProgress, [0, 1], [1, 0.96]);

  const tableOpacity = useTransform(tableRevealProgress, [0, 1], [0, 1]);
  const tableY = useTransform(tableRevealProgress, [0, 1], [48, 0]);
  const tableBlur = useTransform(tableRevealProgress, [0, 1], ["blur(6px)", "blur(0px)"]);

  if (!player) {
    return null;
  }

  const fullName = player.fullName || [player.firstName, player.lastName].filter(Boolean).join(" ");
  const plainNumber = formatPlainNumber(player.number);
  const desktopNameLines = fullName ? [fullName] : [];
  const stackedParts = [player.firstName, player.lastName].filter(Boolean);
  const mobileNameLines = stackedParts.length > 0 ? stackedParts : desktopNameLines;

  const goalBreakdown = player.goalBreakdown ?? {};
  const goalBreakdownItems = [
    { label: "Matches", value: goalBreakdown.matches },
    { label: "Open Play", value: goalBreakdown.openPlay },
    { label: "Set Pieces", value: goalBreakdown.setPieces },
    { label: "Assists", value: goalBreakdown.assists },
    { label: "Per 90", value: goalBreakdown.perNinety },
  ];

  const matchBreakdown = player.matchBreakdown ?? {};
  const matchBreakdownItems = [
    { label: "Opponent", value: matchBreakdown.opponent },
    { label: "Score", value: matchBreakdown.score },
    { label: "Minutes", value: matchBreakdown.minutes },
    { label: "Rating", value: matchBreakdown.rating },
  ];

  const performanceRows = Array.isArray(player.performanceTable) ? player.performanceTable : [];

  return (
    <main className="relative bg-background">
      {/* Section 1: Sticky Editorial Spotlight Hero — Gradually Blurs & Fades Behind Incoming Table Gradient */}
      <section
        aria-label={`${fullName} spotlight`}
        className="sticky top-[var(--navbar-height)] z-10 flex min-h-[calc(100svh-var(--navbar-height))] flex-col overflow-x-clip bg-background py-6 md:py-8"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  filter: heroBlur,
                  opacity: heroOpacity,
                  scale: heroScale,
                  transformOrigin: "center center",
                }
          }
          className="mx-auto flex w-full max-w-[var(--editorial-container-max)] flex-1 flex-col justify-between px-[var(--editorial-padding-x)] will-change-[transform,opacity,filter]"
        >
          <h1 className="sr-only">
            {fullName} — #{plainNumber} {player.role}
          </h1>

          {/* Top Row — Mobile: #Number + Role Left, Prev/Next/Back Right | Desktop: Role + Quote + Name Left, Prev/Next/Back + Oversized Jersey Number Right */}
          <div className="relative z-30 flex flex-wrap items-start justify-between gap-4 md:flex-nowrap md:gap-8">
            <div className="flex items-baseline gap-2 md:hidden">
              <span className="font-sports text-4xl leading-none tracking-wider text-primary">
                #{plainNumber}
              </span>
              <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-text">
                {player.role}
              </span>
            </div>

            <div className="hidden max-w-md md:block">
              <p className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                {player.role}
              </p>
              <blockquote className="mt-2.5 font-heading text-lg font-extrabold uppercase leading-[1.12] tracking-tight text-heading lg:text-2xl">
                &ldquo;{player.quote}&rdquo;
              </blockquote>
              <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-text">
                {fullName}
              </p>
            </div>

            <div className="ml-auto flex flex-col items-end gap-4">
              <nav
                aria-label="Player navigation"
                className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2"
              >
                {prevPlayer ? (
                  <Link
                    href={`${ROUTES.SQUAD}/${prevPlayer.id}`}
                    aria-label={`Previous player: ${prevPlayer.fullName}`}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-primary focus:outline-none focus-visible:text-primary sm:px-3.5"
                  >
                    <ChevronLeft size={14} aria-hidden="true" />
                    <span>Prev</span>
                  </Link>
                ) : null}

                {nextPlayer ? (
                  <Link
                    href={`${ROUTES.SQUAD}/${nextPlayer.id}`}
                    aria-label={`Next player: ${nextPlayer.fullName}`}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-primary focus:outline-none focus-visible:text-primary sm:px-3.5"
                  >
                    <span>Next</span>
                    <ChevronRight size={14} aria-hidden="true" />
                  </Link>
                ) : null}

                <Link
                  href={ROUTES.SQUAD}
                  aria-label="Back to squad"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none focus-visible:opacity-85 sm:px-5"
                >
                  <ArrowLeft size={14} strokeWidth={2.25} aria-hidden="true" />
                  <span>Back</span>
                </Link>
              </nav>

              <span
                aria-hidden="true"
                className="pointer-events-none hidden select-none font-sports text-[6.5rem] leading-[0.78] tracking-tight text-heading/20 md:block lg:text-[8.5rem]"
              >
                {plainNumber}
              </span>
            </div>
          </div>

          {/* Center Hero: Edge-to-Edge Faded Name Behind Tall Centered PNG Cutout */}
          <div className="relative my-4 flex min-h-[42svh] w-full items-end justify-center md:my-2 md:min-h-[48svh]">
            {/* Desktop 1-Line Edge-to-Edge Name */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[50%] z-10 hidden -translate-y-1/2 select-none md:block"
            >
              <AutoFitBgName lines={desktopNameLines} maxFontPx={280} minFontPx={48} />
            </div>

            {/* Mobile Stacked 2-Line Edge-to-Edge Name Behind Head/Shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[36%] z-10 -translate-y-1/2 select-none md:hidden"
            >
              <AutoFitBgName lines={mobileNameLines} maxFontPx={130} minFontPx={44} />
            </div>

            {/* Centered Tall PNG Cutout */}
            <div
              className="relative z-20 mx-auto h-[42svh] max-h-[52svh] w-full max-w-[18rem] sm:h-[46svh] sm:max-w-[22rem] lg:h-[52svh] lg:max-w-[25rem]"
              style={PORTRAIT_EDGE_MASK_STYLE}
            >
              {player.image ? (
                <Image
                  src={player.image}
                  alt={`${fullName} — #${plainNumber} ${player.role}`}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 640px) 88vw, 400px"
                  className="object-contain object-bottom"
                />
              ) : null}
            </div>
          </div>

          {/* Mobile Quote Below Cutout */}
          <div className="relative z-30 mt-2 md:hidden">
            <span
              aria-hidden="true"
              className="block font-heading text-3xl font-extrabold leading-none text-primary"
            >
              &ldquo;
            </span>
            <blockquote className="mt-1 font-heading text-lg font-extrabold uppercase leading-[1.12] tracking-tight text-heading">
              {player.quote}
            </blockquote>
            <p className="mt-1.5 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-text">
              {fullName}
            </p>
          </div>

          {/* Bottom Interactive Flanks — Strictly Below Cutout in Left/Right Columns */}
          <div className="relative z-30 mt-4 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            {/* Left Flank: Total Goals <-> Goal Breakdown */}
            <div className="w-full md:w-[16rem] lg:w-[18rem]">
              <AnimatePresence mode="wait" initial={false}>
                {!showGoals ? (
                  <motion.div
                    key="goals-summary"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-text">
                      TOTAL GOALS
                    </p>
                    <p className="mt-1 font-sports text-5xl leading-none tracking-wide text-primary tabular-nums sm:text-6xl">
                      {formatStat(player.totalGoals)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowGoals(true)}
                      aria-expanded={false}
                      aria-label="See goal breakdown"
                      className="mt-2.5 inline-flex cursor-pointer items-center whitespace-nowrap bg-transparent p-0 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-heading underline decoration-primary decoration-1 underline-offset-4 transition-colors hover:text-primary focus:outline-none focus-visible:text-primary"
                    >
                      See
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="goals-breakdown"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                        GOAL BREAKDOWN
                      </p>
                      <span className="font-sports text-2xl leading-none tracking-wide text-primary tabular-nums">
                        {formatStat(player.totalGoals)}
                      </span>
                    </div>

                    <dl className="mt-3 space-y-1.5">
                      {goalBreakdownItems.map((item) => (
                        <div key={item.label} className="flex items-baseline justify-between gap-4">
                          <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                            {item.label}
                          </dt>
                          <dd className="font-sports text-xl leading-none tracking-wide text-heading tabular-nums">
                            {formatStat(item.value)}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <button
                      type="button"
                      onClick={() => setShowGoals(false)}
                      aria-expanded={true}
                      aria-label="Hide goal breakdown"
                      className="mt-3 inline-flex cursor-pointer items-center whitespace-nowrap bg-transparent p-0 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary underline decoration-primary decoration-1 underline-offset-4 transition-opacity hover:opacity-80 focus:outline-none focus-visible:opacity-80"
                    >
                      Hide
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Flank: Best Match <-> Match Breakdown */}
            <div className="w-full text-left md:w-[16rem] md:text-right lg:w-[18rem]">
              <AnimatePresence mode="wait" initial={false}>
                {!showMatch ? (
                  <motion.div
                    key="match-summary"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: EASE_EDITORIAL,
                    }}
                    className="flex flex-col items-start md:items-end"
                  >
                    <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-text">
                      BEST MATCH
                    </p>
                    <p className="mt-1 font-heading text-base font-extrabold leading-snug tracking-tight text-heading sm:text-xl">
                      {formatStat(player.bestMatch)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowMatch(true)}
                      aria-expanded={false}
                      aria-label="See best match breakdown"
                      className="mt-2.5 inline-flex cursor-pointer items-center whitespace-nowrap bg-transparent p-0 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-heading underline decoration-primary decoration-1 underline-offset-4 transition-colors hover:text-primary focus:outline-none focus-visible:text-primary"
                    >
                      See
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="match-breakdown"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: EASE_EDITORIAL,
                    }}
                    className="flex flex-col items-start md:items-end"
                  >
                    <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                      MATCH BREAKDOWN
                    </p>

                    <dl className="mt-3 w-full space-y-1.5">
                      {matchBreakdownItems.map((item) => (
                        <div key={item.label} className="flex items-baseline justify-between gap-4">
                          <dt className="shrink-0 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                            {item.label}
                          </dt>
                          <dd className="text-right font-body text-xs font-bold text-heading tabular-nums">
                            {formatStat(item.value)}
                          </dd>
                        </div>
                      ))}

                      <div className="pt-1 text-left md:text-right">
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                          Highlight
                        </dt>
                        <dd className="mt-0.5 font-body text-xs font-semibold leading-snug text-heading">
                          {formatStat(matchBreakdown.highlight)}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={() => setShowMatch(false)}
                      aria-expanded={true}
                      aria-label="Hide best match breakdown"
                      className="mt-3 inline-flex cursor-pointer items-center whitespace-nowrap bg-transparent p-0 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary underline decoration-primary decoration-1 underline-offset-4 transition-opacity hover:opacity-80 focus:outline-none focus-visible:opacity-80"
                    >
                      Hide
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Section 2: Player Performance Table ONLY — Same Warm Ivory Background with Top Gradient Fade & Scroll Reveal */}
      <section
        ref={tableSectionRef}
        aria-labelledby="season-performance-heading"
        style={TABLE_GRADIENT_BG}
        className="relative z-20 min-h-[100svh] pt-44 pb-24 md:pt-56 md:pb-32"
      >
        <motion.div
          ref={tableContentRef}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: tableOpacity,
                  y: tableY,
                  filter: tableBlur,
                }
          }
          className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] will-change-[transform,opacity,filter]"
        >
          <div>
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
              SEASON PERFORMANCE
            </p>
            <h2
              id="season-performance-heading"
              className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl"
            >
              {fullName} &mdash; Matchday Log
            </h2>
            <p className="mt-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-text sm:text-sm">
              {player.tier} &bull; {player.role}
            </p>
          </div>

          <div className="mt-12 overflow-x-auto">
            {performanceRows.length > 0 ? (
              <table className="w-full min-w-[46rem] text-left">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="pb-4 pr-4 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      MD
                    </th>
                    <th
                      scope="col"
                      className="px-4 pb-4 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      Opponent
                    </th>
                    <th
                      scope="col"
                      className="px-4 pb-4 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      Venue
                    </th>
                    <th
                      scope="col"
                      className="px-4 pb-4 text-right font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      Min
                    </th>
                    <th
                      scope="col"
                      className="px-4 pb-4 text-right font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      Goals
                    </th>
                    <th
                      scope="col"
                      className="px-4 pb-4 text-right font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      Assists
                    </th>
                    <th
                      scope="col"
                      className="pb-4 pl-8 pr-4 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      Key Stat
                    </th>
                    <th
                      scope="col"
                      className="pb-4 pl-4 text-right font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      Rating
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {performanceRows.map((row, index) => (
                    <tr
                      key={`${row.md ?? "md"}-${row.opponent ?? "opp"}-${index}`}
                      className="transition-colors hover:bg-surface/40"
                    >
                      <td className="py-4 pr-4 font-sports text-xl leading-none tracking-wide text-primary tabular-nums whitespace-nowrap">
                        {formatStat(row.md)}
                      </td>
                      <td className="px-4 py-4 font-heading text-base font-extrabold text-heading whitespace-nowrap">
                        {formatStat(row.opponent)}
                      </td>
                      <td className="px-4 py-4 font-body text-xs font-bold uppercase tracking-[0.14em] text-text whitespace-nowrap">
                        {formatStat(row.venue)}
                      </td>
                      <td className="px-4 py-4 text-right font-body text-sm font-semibold text-heading tabular-nums whitespace-nowrap">
                        {formatStat(row.minutes)}
                      </td>
                      <td className="px-4 py-4 text-right font-sports text-2xl leading-none tracking-wide text-primary tabular-nums whitespace-nowrap">
                        {formatStat(row.goals)}
                      </td>
                      <td className="px-4 py-4 text-right font-sports text-2xl leading-none tracking-wide text-heading tabular-nums whitespace-nowrap">
                        {formatStat(row.assists)}
                      </td>
                      <td className="py-4 pl-8 pr-4 font-body text-sm font-medium text-text whitespace-nowrap">
                        {formatStat(row.keyStat)}
                      </td>
                      <td className="py-4 pl-4 text-right font-sports text-2xl leading-none tracking-wide text-primary tabular-nums whitespace-nowrap">
                        {formatStat(row.rating)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="font-body text-sm text-text">
                No matchday performance records available yet.
              </p>
            )}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
