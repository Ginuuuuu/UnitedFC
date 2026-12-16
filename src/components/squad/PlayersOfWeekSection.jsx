"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { SQUAD_DATA } from "@/data/clubPages";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const PORTRAIT_EDGE_MASK_STYLE = {
  maskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  WebkitMaskComposite: "source-in",
};

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

function formatJerseyNumber(number) {
  const value = String(number ?? "").trim();
  if (!value) return "";
  return value.startsWith("#") ? value : `#${value}`;
}

function getTabId(tier) {
  return `players-of-week-tab-${String(tier)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;
}

export function PlayersOfWeekSection() {
  const { playersOfTheWeek } = SQUAD_DATA;
  const prefersReducedMotion = useReducedMotion();
  const tiers = playersOfTheWeek?.tiers ?? ["Main Team", "U19", "U16"];
  const [selectedTier, setSelectedTier] = useState(() => tiers[0] ?? "Main Team");
  const [focusedIndex, setFocusedIndex] = useState(0);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);

  if (!playersOfTheWeek) {
    return null;
  }

  const activeTier = tiers.includes(selectedTier) ? selectedTier : (tiers[0] ?? "Main Team");
  const tierPlayers = playersOfTheWeek.byTier?.[activeTier] ?? [];
  const safeFocusedIndex =
    tierPlayers.length > 0 ? Math.min(focusedIndex, tierPlayers.length - 1) : 0;
  const focusedPlayer = tierPlayers[safeFocusedIndex] ?? null;

  const handleTierChange = (tier) => {
    setSelectedTier(tier);
    setFocusedIndex(0);
  };

  const handleTabKeyDown = (event, index, refs = tabRefs) => {
    if (tiers.length === 0) return;

    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tiers.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tiers.length) % tiers.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tiers.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    handleTierChange(tiers[nextIndex]);
    refs.current[nextIndex]?.focus();
  };

  const handleCyclePlayer = (direction) => {
    if (tierPlayers.length <= 1) return;
    setFocusedIndex((prev) => (prev + direction + tierPlayers.length) % tierPlayers.length);
  };

  const focusedPlayerHref = focusedPlayer?.id ? `/squad/${focusedPlayer.id}` : null;
  const focusedDisplayNumber = formatJerseyNumber(focusedPlayer?.number);
  const focusedPlainNumber = String(focusedPlayer?.number ?? "").replace(/^#/, "");

  return (
    <section
      id="players-of-the-week"
      aria-labelledby="players-of-the-week-heading"
      className="scroll-mt-24 overflow-x-clip bg-section py-12 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Mobile & Tablet (< lg): Compact Header + Segmented Tier Switcher + Interactive Spotlight Deck */}
        <div className="space-y-4 lg:hidden">
          <div>
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {playersOfTheWeek.eyebrow}
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl">
              {playersOfTheWeek.title}
            </h2>
            {playersOfTheWeek.subtitle ? (
              <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                {playersOfTheWeek.subtitle}
              </p>
            ) : null}
          </div>

          {/* 3-Column Segmented Tier Selector */}
          <div
            role="tablist"
            aria-label="Mobile Players of the Week squad tiers"
            className="grid grid-cols-3 gap-1 rounded-2xl border border-divider/60 bg-background/80 p-1 shadow-[0_6px_18px_rgba(34, 30, 30,0.04)]"
          >
            {tiers.map((tier, index) => {
              const isSelected = activeTier === tier;
              return (
                <button
                  key={`mob-${tier}`}
                  ref={(node) => {
                    mobileTabRefs.current[index] = node;
                  }}
                  id={`mobile-${getTabId(tier)}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="mobile-players-of-the-week-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleTierChange(tier)}
                  onKeyDown={(event) => handleTabKeyDown(event, index, mobileTabRefs)}
                  className={cn(
                    "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl px-2 py-2 text-center font-subheading text-[11px] font-extrabold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                    isSelected
                      ? "bg-primary text-on-primary shadow-sm"
                      : "text-text hover:text-heading",
                  )}
                >
                  {tier}
                </button>
              );
            })}
          </div>

          {/* Interactive Spotlight Deck */}
          <div
            id="mobile-players-of-the-week-panel"
            role="tabpanel"
            aria-labelledby={`mobile-${getTabId(activeTier)}`}
            className="space-y-2.5"
          >
            {/* Quick Player Selector Strip */}
            {tierPlayers.length > 1 ? (
              <div className="grid grid-cols-3 gap-1.5">
                {tierPlayers.map((player, index) => {
                  const isFocused = safeFocusedIndex === index;
                  const shortName = String(player.name ?? "")
                    .trim()
                    .split(/\s+/)
                    .slice(-1)[0];
                  return (
                    <button
                      key={`mob-pick-${player.id ?? index}`}
                      type="button"
                      onClick={() => setFocusedIndex(index)}
                      className={cn(
                        "flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                        isFocused
                          ? "border-primary/20 bg-charcoal text-on-primary shadow-sm"
                          : "border-divider/60 bg-background/80 text-heading hover:bg-background",
                      )}
                    >
                      <span
                        className={cn(
                          "shrink-0 font-sports text-sm leading-none tracking-wider",
                          isFocused ? "text-on-primary/80" : "text-primary",
                        )}
                      >
                        {formatJerseyNumber(player.number)}
                      </span>
                      <span className="truncate font-subheading text-[11px] font-bold">
                        {shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Active Player Open Cardless Spotlight */}
            {focusedPlayer ? (
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={`mob-${activeTier}-${focusedPlayer.id ?? safeFocusedIndex}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="pt-2"
                >
                  {/* Cutout Stage */}
                  <div className="relative mx-auto h-[235px] w-full max-w-[270px] overflow-hidden">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-1 z-0 flex select-none justify-center font-sports text-[6.75rem] leading-[0.82] tracking-wider text-primary/15"
                    >
                      {focusedDisplayNumber}
                    </span>

                    {focusedPlayerHref ? (
                      <Link
                        href={focusedPlayerHref}
                        aria-label={`View ${focusedPlayer.name} — #${focusedPlainNumber} ${focusedPlayer.role}`}
                        className="absolute inset-x-2 bottom-0 top-2 z-10 block focus-visible:outline-2 focus-visible:outline-focus-ring"
                        style={PORTRAIT_EDGE_MASK_STYLE}
                      >
                        {focusedPlayer.image ? (
                          <Image
                            src={focusedPlayer.image}
                            alt={`${focusedPlayer.name} — #${focusedPlainNumber} ${focusedPlayer.role}`}
                            fill
                            unoptimized
                            sizes="260px"
                            className="origin-bottom object-contain object-bottom"
                          />
                        ) : null}
                      </Link>
                    ) : (
                      <div
                        className="absolute inset-x-2 bottom-0 top-2 z-10"
                        style={PORTRAIT_EDGE_MASK_STYLE}
                      >
                        {focusedPlayer.image ? (
                          <Image
                            src={focusedPlayer.image}
                            alt={`${focusedPlayer.name} — #${focusedPlainNumber} ${focusedPlayer.role}`}
                            fill
                            unoptimized
                            sizes="260px"
                            className="origin-bottom object-contain object-bottom"
                          />
                        ) : null}
                      </div>
                    )}
                  </div>

                  {/* Player Header + Minimal Stats */}
                  <div className="mt-2 flex items-start justify-between gap-3 border-t border-divider/60 pt-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-subheading text-xl font-extrabold leading-tight tracking-tight text-heading">
                        {focusedPlayerHref ? (
                          <Link
                            href={focusedPlayerHref}
                            className="transition-colors hover:text-maroon focus-visible:text-maroon focus-visible:outline-none"
                          >
                            {focusedPlayer.name}
                          </Link>
                        ) : (
                          focusedPlayer.name
                        )}
                      </h3>
                      <p className="mt-0.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-text">
                        {focusedPlayer.role}
                      </p>
                    </div>

                    {focusedPlayerHref ? (
                      <Link
                        href={focusedPlayerHref}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full bg-section px-3.5 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.1em] text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
                      >
                        <span>Profile</span>
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>

                  <dl className="mt-3 grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text">
                        Total Goals
                      </dt>
                      <dd className="mt-0.5 font-sports text-3xl leading-none tracking-wide text-primary">
                        {focusedPlayer.totalGoals}
                      </dd>
                    </div>

                    <div className="text-right">
                      <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text">
                        Best Match
                      </dt>
                      <dd className="mt-1 font-body text-xs font-bold leading-snug text-heading">
                        {focusedPlayer.bestMatch}
                      </dd>
                    </div>
                  </dl>

                  {/* Card Stepper Controls */}
                  {tierPlayers.length > 1 ? (
                    <div className="mt-3 flex items-center justify-between border-t border-divider/60 pt-2.5">
                      <button
                        type="button"
                        onClick={() => handleCyclePlayer(-1)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-focus-ring"
                      >
                        <ArrowLeft size={14} aria-hidden="true" />
                        <span>Prev</span>
                      </button>

                      <span
                        aria-live="polite"
                        className="font-sports text-lg tracking-wider text-text"
                      >
                        {String(safeFocusedIndex + 1).padStart(2, "0")} /{" "}
                        {String(tierPlayers.length).padStart(2, "0")}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleCyclePlayer(1)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-focus-ring"
                      >
                        <span>Next</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  ) : null}
                </motion.article>
              </AnimatePresence>
            ) : null}
          </div>
        </div>

        {/* Desktop (>= lg): Untouched Editorial Showcase */}
        <div className="hidden lg:block">
          {/* Editorial Header + Tier Switcher (Main Team, U19, U16) */}
          <RevealBlock className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {playersOfTheWeek.eyebrow}
              </p>
              <h2
                id="players-of-the-week-heading"
                className="mt-3 font-heading text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl xl:text-[3.5rem]"
              >
                {playersOfTheWeek.title}
              </h2>
              {playersOfTheWeek.subtitle ? (
                <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-text sm:text-lg">
                  {playersOfTheWeek.subtitle}
                </p>
              ) : null}
            </div>

            <div
              role="tablist"
              aria-label="Players of the Week squad tiers"
              className="flex flex-wrap items-center gap-2 lg:shrink-0"
            >
              {tiers.map((tier, index) => {
                const isSelected = activeTier === tier;

                return (
                  <button
                    key={tier}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={getTabId(tier)}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="players-of-the-week-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleTierChange(tier)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={cn(
                      "inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-full px-5 py-2.5 font-subheading text-xs font-extrabold uppercase tracking-[0.16em] transition-colors duration-300 focus:outline-none sm:text-sm",
                      isSelected
                        ? "bg-primary text-on-primary focus-visible:opacity-90"
                        : "text-text hover:text-heading focus-visible:text-primary",
                    )}
                  >
                    {tier}
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          {/* Active Tier 3-Up Open Cutout Showcase — Minimal Stats Only */}
          <div
            id="players-of-the-week-panel"
            role="tabpanel"
            aria-labelledby={getTabId(activeTier)}
            className="mt-12 md:mt-16"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTier}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                className="grid grid-cols-1 gap-y-14 md:grid-cols-3 md:gap-x-8 lg:gap-x-12"
              >
                {tierPlayers.map((player, index) => {
                  const isFocused = safeFocusedIndex === index;
                  const displayNumber = formatJerseyNumber(player.number);
                  const plainNumber = String(player.number ?? "").replace(/^#/, "");
                  const playerHref = player.id ? `/squad/${player.id}` : null;

                  return (
                    <article
                      key={player.id ?? `${activeTier}-${plainNumber}-${index}`}
                      className="group relative flex flex-col"
                    >
                      {/* Transparent PNG Cutout + Huge Jersey Number Behind */}
                      <div
                        style={{
                          transformOrigin: "bottom center",
                          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                        className={cn(
                          "relative min-h-[260px] w-full shrink-0",
                          !prefersReducedMotion && "transition-[transform,opacity] duration-300",
                          isFocused
                            ? "md:-translate-y-1.5 md:scale-[1.04] md:opacity-100"
                            : prefersReducedMotion
                              ? "md:opacity-70"
                              : "md:scale-[0.96] md:opacity-[0.68]",
                        )}
                      >
                        <div className="relative mx-auto aspect-[4/5] min-h-[260px] w-full max-w-[320px] shrink-0 overflow-hidden sm:max-w-[360px] md:max-w-none">
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-2 z-0 flex select-none justify-center font-sports text-[7rem] leading-[0.82] tracking-wider text-primary/15 sm:text-[9rem] md:text-[clamp(5.25rem,8.2vw,9.75rem)] lg:text-[clamp(6.25rem,8.5vw,11.5rem)]"
                          >
                            {displayNumber}
                          </span>

                          {playerHref ? (
                            <Link
                              href={playerHref}
                              tabIndex={-1}
                              aria-label={`View ${player.name} — #${plainNumber} ${player.role}`}
                              className="absolute inset-x-2 bottom-0 top-3 z-10 block focus:outline-none"
                              style={PORTRAIT_EDGE_MASK_STYLE}
                            >
                              {player.image ? (
                                <Image
                                  src={player.image}
                                  alt={`${player.name} — #${plainNumber} ${player.role}`}
                                  fill
                                  unoptimized
                                  sizes="(max-width: 640px) 320px, (max-width: 767px) 360px, 30vw"
                                  className={cn(
                                    "origin-bottom object-contain object-bottom",
                                    !prefersReducedMotion &&
                                      "transition-transform duration-500 ease-out group-hover:scale-[1.03]",
                                  )}
                                />
                              ) : null}
                            </Link>
                          ) : (
                            <div
                              className="absolute inset-x-2 bottom-0 top-3 z-10"
                              style={PORTRAIT_EDGE_MASK_STYLE}
                            >
                              {player.image ? (
                                <Image
                                  src={player.image}
                                  alt={`${player.name} — #${plainNumber} ${player.role}`}
                                  fill
                                  unoptimized
                                  sizes="(max-width: 640px) 320px, (max-width: 767px) 360px, 30vw"
                                  className="origin-bottom object-contain object-bottom"
                                />
                              ) : null}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Minimal Open Stats: Jersey Number, Name/Role, Total Goals, Best Match */}
                      <div
                        className={cn(
                          "relative z-10 flex flex-1 flex-col pt-3 transition-opacity duration-300",
                          isFocused ? "opacity-100" : "md:opacity-75 md:group-hover:opacity-100",
                        )}
                      >
                        <h3 className="font-subheading text-2xl font-extrabold leading-tight tracking-tight text-heading sm:text-3xl">
                          {playerHref ? (
                            <Link
                              href={playerHref}
                              className="inline-flex min-h-[44px] items-center text-left transition-colors duration-200 hover:text-maroon focus:outline-none focus-visible:text-maroon md:min-h-0"
                            >
                              {player.name}
                            </Link>
                          ) : (
                            <span>{player.name}</span>
                          )}
                        </h3>

                        <p className="mt-1 font-subheading text-xs font-bold uppercase tracking-[0.15em] text-text">
                          {player.role}
                        </p>

                        <dl className="mt-5 grid grid-cols-2 gap-4">
                          <div>
                            <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                              Total Goals
                            </dt>
                            <dd className="mt-1 font-sports text-4xl leading-none tracking-wide text-primary">
                              {player.totalGoals}
                            </dd>
                          </div>

                          <div>
                            <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                              Best Match
                            </dt>
                            <dd className="mt-1.5 font-body text-xs font-bold leading-snug text-heading sm:text-sm">
                              {player.bestMatch}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Sequential Focus Controls */}
            {tierPlayers.length > 0 ? (
              <div className="mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div aria-live="polite" className="min-h-[2rem]">
                  <AnimatePresence mode="wait" initial={false}>
                    {focusedPlayer ? (
                      <motion.div
                        key={`${activeTier}-${focusedPlayer.id ?? safeFocusedIndex}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="flex flex-wrap items-baseline gap-x-3 gap-y-1"
                      >
                        <span className="font-sports text-2xl leading-none tracking-wider text-primary">
                          {formatJerseyNumber(focusedPlayer.number)}
                        </span>
                        <span className="font-subheading text-lg font-extrabold text-heading">
                          {focusedPlayer.name}
                        </span>
                        <span className="font-subheading text-xs font-bold uppercase tracking-[0.16em] text-text">
                          {focusedPlayer.bestMatch}
                        </span>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                {tierPlayers.length > 1 ? (
                  <div className="flex items-center gap-3 sm:gap-6">
                    <button
                      type="button"
                      onClick={() => handleCyclePlayer(-1)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap px-3 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-maroon focus:outline-none focus-visible:text-maroon"
                    >
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>Prev</span>
                    </button>

                    <span className="font-sports text-xl tracking-wider text-text">
                      {String(safeFocusedIndex + 1).padStart(2, "0")} /{" "}
                      {String(tierPlayers.length).padStart(2, "0")}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCyclePlayer(1)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap px-3 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading transition-colors hover:text-maroon focus:outline-none focus-visible:text-maroon"
                    >
                      <span>Next</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
