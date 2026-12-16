"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { useSectionTransition } from "@/components/layout/SectionTransition";

/**
 * Full-screen minimalist editorial hero for all non-Home pages.
 * Remains stationary while subsequent sections glide cleanly over it.
 */
const WARM_IVORY_RGB = "251, 247, 246";
const MASK_ALPHA_RGB = "0, 0, 0";

/**
 * Generates cosine-eased RGBA color stops for seamless gradient transitions
 * without banding or abrupt linear inflection points.
 */
function buildCosineStops({ rgb, startPct, endPct, startAlpha, endAlpha, steps = 10 }) {
  const stops = [];
  for (let index = 0; index <= steps; index += 1) {
    const progress = index / steps;
    const eased = 0.5 * (1 - Math.cos(Math.PI * progress));
    const alpha = startAlpha + (endAlpha - startAlpha) * eased;
    const position = startPct + (endPct - startPct) * progress;
    stops.push(`rgba(${rgb}, ${alpha.toFixed(3)}) ${position.toFixed(1)}%`);
  }
  return stops;
}

/**
 * Builds a horizontal alpha mask directly for each crest container so its
 * outer portion stays sharp and vivid while the inner edge facing the score
 * dissolves smoothly into the Warm Ivory background across all viewports.
 */
function buildCrestMaskStyle(side) {
  const isLeft = side === "left";
  const stops = isLeft
    ? [
        `rgba(${MASK_ALPHA_RGB}, 1) 0%`,
        ...buildCosineStops({
          rgb: MASK_ALPHA_RGB,
          startPct: 28,
          endPct: 90,
          startAlpha: 1,
          endAlpha: 0,
        }),
        `rgba(${MASK_ALPHA_RGB}, 0) 100%`,
      ]
    : [
        `rgba(${MASK_ALPHA_RGB}, 0) 0%`,
        ...buildCosineStops({
          rgb: MASK_ALPHA_RGB,
          startPct: 10,
          endPct: 72,
          startAlpha: 0,
          endAlpha: 1,
        }),
        `rgba(${MASK_ALPHA_RGB}, 1) 100%`,
      ];

  const horizontalGradient = `linear-gradient(90deg, ${stops.join(", ")})`;
  const verticalFeather =
    "linear-gradient(180deg, transparent 0%, black 14%, black 86%, transparent 100%)";
  return {
    maskImage: `${horizontalGradient}, ${verticalFeather}`,
    maskComposite: "intersect",
    WebkitMaskImage: `${horizontalGradient}, ${verticalFeather}`,
    WebkitMaskComposite: "source-in",
  };
}

function buildCenterVeilStyle(edgeClearPct, coreStartPct) {
  const stops = [
    `rgba(${WARM_IVORY_RGB}, 0) 0%`,
    ...buildCosineStops({
      rgb: WARM_IVORY_RGB,
      startPct: edgeClearPct,
      endPct: coreStartPct,
      startAlpha: 0,
      endAlpha: 1,
      steps: 6,
    }),
    ...buildCosineStops({
      rgb: WARM_IVORY_RGB,
      startPct: 100 - coreStartPct,
      endPct: 100 - edgeClearPct,
      startAlpha: 1,
      endAlpha: 0,
      steps: 6,
    }),
    `rgba(${WARM_IVORY_RGB}, 0) 100%`,
  ];
  return {
    background: `linear-gradient(90deg, ${stops.join(", ")})`,
  };
}

const CREST_BACKDROP_SLOTS = [
  {
    side: "left",
    oppositeSide: "right",
    logoKey: "leftLogo",
    positionClass: "left-2 sm:left-5 lg:left-8",
    imageAlignClass: "object-left sm:object-center",
    maskStyle: buildCrestMaskStyle("left"),
    flowClass: "animate-[crestFlowLeft_8s_ease-in-out_infinite]",
  },
  {
    side: "right",
    oppositeSide: "left",
    logoKey: "rightLogo",
    positionClass: "right-2 sm:right-5 lg:right-8",
    imageAlignClass: "object-right sm:object-center",
    maskStyle: buildCrestMaskStyle("right"),
    flowClass: "animate-[crestFlowRight_8s_ease-in-out_infinite]",
  },
];

const MOBILE_CENTER_VEIL_STYLE = buildCenterVeilStyle(16, 38);
const DESKTOP_CENTER_VEIL_STYLE = buildCenterVeilStyle(24, 45);

function splitTeamNameTwoLines(name = "") {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return [name, ""];
  }
  if (words.length === 2) {
    return [words[0], words[1]];
  }
  return [words[0], words.slice(1).join(" ")];
}

export function EditorialPageHero({
  word,
  description = "",
  bullets = [],
  backgroundNumber = null,
  splitScore = null,
  scorePlacement = "behind",
  backgroundNumberAriaLabel = "",
  wordClassName = "text-text/80",
  hideWord = false,
  wordPlacement = "center",
  wordUppercase = false,
  zoomWordOnScroll = false,
  bottomCenterLabel = "",
  bottomCenterAriaLabel = "",
  bottomCenterSlot = null,
}) {
  const [hoveredTeam, setHoveredTeam] = useState(null);
  const reduceMotion = useReducedMotion();
  const transitionProgress = useSectionTransition();
  const { scrollYProgress: fallbackProgress } = useScroll();
  const activeProgress = transitionProgress ?? fallbackProgress;
  const scrollScale = useTransform(activeProgress, [0, 1], [1, 1.55]);
  const factor = word.length <= 5 ? word.length * 0.62 : word.length * 0.54;
  const displayWidthStyle = {
    fontSize: `clamp(2.25rem, calc(86vw / ${factor.toFixed(2)}), 22rem)`,
  };
  const hasMultipleWords = word.includes(" ");
  const [leftTeamLine1, leftTeamLine2] = splitTeamNameTwoLines(splitScore?.leftLabel);
  const [rightTeamLine1, rightTeamLine2] = splitTeamNameTwoLines(splitScore?.rightLabel);
  const hasMatchLogoBackdrop =
    Boolean(splitScore && scorePlacement === "below" && hideWord) &&
    Boolean(splitScore?.leftLogo || splitScore?.rightLogo);

  return (
    <section className="hero-original-typography relative flex h-[100svh] w-full flex-col overflow-hidden bg-background pt-[var(--navbar-height)] [@media(max-height:520px)]:h-auto [@media(max-height:520px)]:min-h-[100svh] [@media(max-height:520px)]:overflow-visible">
      {hasMatchLogoBackdrop ? (
        <>
          <style>{`
            @keyframes crestFlowLeft {
              0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
              50% { transform: translate3d(8px, -10px, 0) scale(1.025); }
            }
            @keyframes crestFlowRight {
              0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
              50% { transform: translate3d(-8px, 10px, 0) scale(1.025); }
            }
            @media (prefers-reduced-motion: reduce) {
              .crest-flow-node { animation: none !important; }
            }
          `}</style>
          {/* Balanced Respective Team Crest Backdrop Flowing Seamlessly Into UI */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
          >
            {CREST_BACKDROP_SLOTS.map((slot) => {
              const logoSrc = splitScore[slot.logoKey];
              if (!logoSrc) {
                return null;
              }
              const interactionClass =
                hoveredTeam === slot.side
                  ? "scale-[1.03] opacity-100"
                  : hoveredTeam === slot.oppositeSide
                    ? "scale-[0.99] opacity-85"
                    : "scale-100 opacity-100";

              return (
                <div
                  key={slot.side}
                  style={slot.maskStyle}
                  className={`crest-flow-node absolute top-1/2 h-[58svh] w-[44vw] -translate-y-1/2 transition-all duration-700 ease-out sm:h-[66svh] sm:w-[36vw] lg:h-[72svh] lg:w-[34vw] ${slot.positionClass} ${slot.flowClass} ${interactionClass}`}
                >
                  <Image
                    src={logoSrc}
                    alt=""
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 640px) 44vw, 34vw"
                    className={`object-contain ${slot.imageAlignClass}`}
                  />
                </div>
              );
            })}
          </div>

          {/* Soft Center Warm Ivory Atmospheric Veil Beneath Scoreboard & Team Names */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 sm:hidden"
            style={MOBILE_CENTER_VEIL_STYLE}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 hidden sm:block"
            style={DESKTOP_CENTER_VEIL_STYLE}
          />

          {/* Feather-Soft Bottom Readability Wash Preserving Clear Outer Crest Ends */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20"
            style={{
              background:
                "linear-gradient(180deg, rgba(251, 247, 246, 0) 0%, rgba(251, 247, 246, 0.35) 55%, rgba(251, 247, 246, 0.78) 100%)",
            }}
          />
        </>
      ) : null}

      <div className="relative z-20 mx-auto flex min-h-0 w-full max-w-[var(--container-max)] flex-1 flex-col justify-between px-[var(--section-padding-x)] pb-16 pt-3 sm:pb-10 sm:pt-4">
        {splitScore && scorePlacement === "below" ? (
          hideWord ? (
            <div
              className={`relative flex flex-1 justify-center overflow-hidden ${
                wordPlacement === "top" ? "items-start pt-4 sm:pt-8" : "items-center"
              }`}
            >
              <h1 className="sr-only">
                {word}
                {backgroundNumberAriaLabel ? ` — ${backgroundNumberAriaLabel}` : ""}
              </h1>

              <div
                aria-hidden="true"
                className="mx-auto grid w-full max-w-[64rem] select-none grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-x-1.5 px-1 sm:gap-x-2.5 md:gap-x-3"
              >
                {/* Left Team Column: Score + Centered Team Name Hugged Toward Center Hyphen */}
                <div
                  onMouseEnter={() => setHoveredTeam("left")}
                  onMouseLeave={() => setHoveredTeam(null)}
                  className="flex min-w-0 cursor-default flex-col items-center justify-self-end text-center"
                >
                  <div className="flex h-[clamp(5.75rem,min(28vw,42svh),28rem)] items-center justify-center">
                    <span
                      className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-primary tabular-nums transition-transform duration-500 [text-shadow:0_6px_30px_rgba(251, 247, 246,0.96)] hover:scale-[1.03]"
                      style={{ fontSize: "clamp(6.25rem, min(32vw, 48svh), 32rem)" }}
                    >
                      {splitScore.leftScore}
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-[10px] font-extrabold uppercase leading-snug tracking-[0.06em] text-heading [text-shadow:0_2px_16px_rgba(251, 247, 246,0.98)] sm:mt-3 sm:text-sm sm:tracking-[0.12em] md:text-base">
                    <span className="block">{leftTeamLine1}</span>
                    {leftTeamLine2 ? <span className="block">{leftTeamLine2}</span> : null}
                  </p>
                </div>

                {/* Center Match Column: Tight Hyphen Centered on Viewport Midpoint + Match Meta */}
                <div className="flex max-w-[7.5rem] flex-col items-center justify-self-center text-center sm:max-w-[9.5rem]">
                  <div className="flex h-[clamp(5.75rem,min(28vw,42svh),28rem)] items-center justify-center">
                    <span
                      className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-heading/35"
                      style={{ fontSize: "clamp(3.75rem, min(17vw, 26svh), 18rem)" }}
                    >
                      -
                    </span>
                  </div>
                  <div className="mt-2 flex flex-col items-center text-center leading-snug sm:mt-3">
                    <span className="font-heading text-[9px] font-extrabold uppercase tracking-[0.06em] text-heading sm:text-xs sm:tracking-[0.1em]">
                      {splitScore.competition}
                    </span>
                    <span className="mt-0.5 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-primary sm:text-xs sm:tracking-[0.14em]">
                      {splitScore.timing}
                    </span>
                  </div>
                </div>

                {/* Right Team Column: Score + Centered Team Name Hugged Toward Center Hyphen */}
                <div
                  onMouseEnter={() => setHoveredTeam("right")}
                  onMouseLeave={() => setHoveredTeam(null)}
                  className="flex min-w-0 cursor-default flex-col items-center justify-self-start text-center"
                >
                  <div className="flex h-[clamp(5.75rem,min(28vw,42svh),28rem)] items-center justify-center">
                    <span
                      className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-primary tabular-nums transition-transform duration-500 [text-shadow:0_6px_30px_rgba(251, 247, 246,0.96)] hover:scale-[1.03]"
                      style={{ fontSize: "clamp(6.25rem, min(32vw, 48svh), 32rem)" }}
                    >
                      {splitScore.rightScore}
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-[10px] font-extrabold uppercase leading-snug tracking-[0.06em] text-heading [text-shadow:0_2px_16px_rgba(251, 247, 246,0.98)] sm:mt-3 sm:text-sm sm:tracking-[0.12em] md:text-base">
                    <span className="block">{rightTeamLine1}</span>
                    {rightTeamLine2 ? <span className="block">{rightTeamLine2}</span> : null}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative flex flex-1 flex-col items-center justify-start overflow-hidden pt-2 sm:pt-4">
              {/* Large Top Headline Shifted High Over Top Edge of Scores */}
              <h1
                className={`relative z-20 w-full select-none ${
                  hasMultipleWords ? "whitespace-normal sm:whitespace-nowrap" : "whitespace-nowrap"
                } text-center font-heading font-semibold lowercase leading-[0.8] tracking-[-0.02em] ${wordClassName}`}
                style={displayWidthStyle}
              >
                {word}
                {backgroundNumberAriaLabel ? (
                  <span className="sr-only"> — {backgroundNumberAriaLabel}</span>
                ) : null}
              </h1>

              {/* Unified 3-Column Scoreboard Centered Vertically & Shifted 15px Up */}
              <div
                aria-hidden="true"
                className="relative z-10 flex w-full flex-1 select-none items-center justify-center"
              >
                <div className="grid w-full -translate-y-[15px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 px-2 sm:gap-6 sm:px-8">
                  {/* Left Column: Score 2 with 2-Line Team Name Right Below */}
                  <div className="flex min-w-0 flex-col items-center justify-end text-center">
                    <span
                      className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-primary/45 tabular-nums"
                      style={{ fontSize: "clamp(3.5rem, min(22vw, 32svh), 21rem)" }}
                    >
                      {splitScore.leftScore}
                    </span>
                    <p className="mt-3 font-heading text-xs font-extrabold uppercase leading-snug tracking-[0.14em] text-heading/85 sm:text-sm md:text-base">
                      <span className="block">{leftTeamLine1}</span>
                      {leftTeamLine2 ? <span className="block">{leftTeamLine2}</span> : null}
                    </p>
                  </div>

                  {/* Center Column: Hyphen + Match Name & Timing Right Below */}
                  <div className="flex flex-col items-center justify-end text-center">
                    <span
                      className="font-heading font-extrabold leading-[0.78] tracking-tight text-heading/35"
                      style={{ fontSize: "clamp(2.5rem, min(14vw, 22svh), 15rem)" }}
                    >
                      -
                    </span>
                    <div className="mt-3 flex flex-col items-center leading-snug">
                      <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-heading sm:text-xs md:text-sm">
                        {splitScore.competition}
                      </span>
                      <span className="mt-0.5 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary sm:text-xs">
                        {splitScore.timing}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Score 1 with 2-Line Team Name Right Below */}
                  <div className="flex min-w-0 flex-col items-center justify-end text-center">
                    <span
                      className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-primary/45 tabular-nums"
                      style={{ fontSize: "clamp(3.5rem, min(22vw, 32svh), 21rem)" }}
                    >
                      {splitScore.rightScore}
                    </span>
                    <p className="mt-3 font-heading text-xs font-extrabold uppercase leading-snug tracking-[0.14em] text-heading/85 sm:text-sm md:text-base">
                      <span className="block">{rightTeamLine1}</span>
                      {rightTeamLine2 ? <span className="block">{rightTeamLine2}</span> : null}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        ) : (
          <div
            className={`relative flex flex-1 justify-center overflow-hidden ${
              wordPlacement === "top" ? "items-start pt-4 sm:pt-8" : "items-center"
            }`}
          >
            {splitScore ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-between px-1 sm:px-4"
              >
                <div className="flex max-w-[46%] flex-col items-start text-left">
                  <span
                    className="font-sports font-normal leading-[0.82] text-primary/35"
                    style={{ fontSize: "clamp(5.25rem, 23vw, 24rem)" }}
                  >
                    {splitScore.leftScore}
                  </span>
                  <span className="mt-2 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-heading/75 sm:text-xs md:text-sm">
                    {splitScore.leftLabel}
                  </span>
                </div>

                <div className="flex max-w-[46%] flex-col items-end text-right">
                  <span
                    className="font-sports font-normal leading-[0.82] text-primary/35"
                    style={{ fontSize: "clamp(5.25rem, 23vw, 24rem)" }}
                  >
                    {splitScore.rightScore}
                  </span>
                  <span className="mt-2 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-heading/75 sm:text-xs md:text-sm">
                    {splitScore.rightLabel}
                  </span>
                </div>
              </div>
            ) : backgroundNumber ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center whitespace-nowrap font-sports font-normal leading-none tracking-[0.06em] text-primary/35"
                style={{ fontSize: "clamp(4rem, 24vw, 27rem)" }}
              >
                {backgroundNumber}
              </span>
            ) : null}

            <motion.h1
              className={`relative z-10 w-full select-none ${
                hasMultipleWords ? "whitespace-normal sm:whitespace-nowrap" : "whitespace-nowrap"
              } text-center font-heading font-semibold ${
                wordUppercase ? "uppercase" : "lowercase"
              } leading-[0.88] tracking-[-0.02em] ${wordClassName}`}
              style={
                zoomWordOnScroll && !reduceMotion
                  ? {
                      ...displayWidthStyle,
                      scale: scrollScale,
                      transformOrigin: wordPlacement === "top" ? "center top" : "center center",
                    }
                  : displayWidthStyle
              }
            >
              {word}
              {backgroundNumberAriaLabel ? (
                <span className="sr-only"> — {backgroundNumberAriaLabel}</span>
              ) : null}
            </motion.h1>
          </div>
        )}

        {bottomCenterSlot || bottomCenterLabel ? (
          description || bullets.length > 0 ? (
            <div className="grid w-full grid-cols-1 items-end gap-6 md:grid-cols-[1fr_auto_1fr]">
              <p className="max-w-sm font-body text-base font-medium leading-snug text-heading sm:text-lg lg:max-w-md">
                {description}
              </p>

              <div className="flex w-full items-end justify-center md:w-auto">
                {bottomCenterSlot ? (
                  bottomCenterSlot
                ) : (
                  <p
                    aria-label={bottomCenterAriaLabel || bottomCenterLabel}
                    className="text-center font-heading font-extrabold uppercase leading-none tracking-[0.06em] text-primary"
                    style={{ fontSize: "clamp(2.25rem, 4.5vw, 4rem)" }}
                  >
                    {bottomCenterLabel}
                  </p>
                )}
              </div>

              {bullets.length > 0 ? (
                <ul className="space-y-1.5 font-body text-xs font-medium leading-snug text-text sm:text-sm md:justify-self-end">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 leading-snug">
                      <span className="font-bold text-primary" aria-hidden="true">
                        +
                      </span>
                      <span>
                        <EnomotiaText text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div aria-hidden="true" />
              )}
            </div>
          ) : (
            <div className="flex w-full items-center justify-center">
              {bottomCenterSlot ? (
                bottomCenterSlot
              ) : (
                <p
                  aria-label={bottomCenterAriaLabel || bottomCenterLabel}
                  className="text-center font-heading font-extrabold uppercase leading-none tracking-[0.06em] text-primary"
                  style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.75rem)" }}
                >
                  {bottomCenterLabel}
                </p>
              )}
            </div>
          )
        ) : (
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <p
              className={`max-w-md font-body text-base font-medium leading-snug text-heading sm:text-lg ${
                hasMatchLogoBackdrop
                  ? "[text-shadow:0_1px_12px_rgba(251, 247, 246,0.98),0_0_22px_rgba(251, 247, 246,0.95)]"
                  : ""
              }`}
            >
              {description}
            </p>

            {bullets.length > 0 ? (
              <ul
                className={`space-y-1.5 font-body text-xs font-medium leading-snug text-text sm:text-sm ${
                  hasMatchLogoBackdrop
                    ? "[text-shadow:0_1px_12px_rgba(251, 247, 246,0.98),0_0_22px_rgba(251, 247, 246,0.95)]"
                    : ""
                }`}
              >
                {bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 leading-snug">
                    <span className="font-bold text-primary" aria-hidden="true">
                      +
                    </span>
                    <span>
                      <EnomotiaText text={bullet} />
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
