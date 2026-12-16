"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { SQUAD_DATA } from "@/data/clubPages";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const DEFAULT_TIERS = ["Team", "Under19", "Under16"];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const PORTRAIT_EDGE_MASK_STYLE = {
  maskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "radial-gradient(ellipse 88% 92% at 50% 42%, black 58%, transparent 98%), linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.45) 14%, black 34%)",
  WebkitMaskComposite: "source-in",
};

function formatJerseyNumber(number) {
  const value = String(number ?? "").trim();
  if (!value) {
    return "";
  }
  return value.startsWith("#") ? value : `#${value}`;
}

function getTabId(tier) {
  return `squad-directory-tab-${String(tier)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;
}

function getPlayerSlug(player, index) {
  if (player?.id) {
    return String(player.id);
  }
  const slug = String(player?.name ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || `player-${String(player?.number ?? index).replace(/^#/, "")}`;
}

const UNIT_FILTERS = [
  { key: "ALL", label: "All" },
  { key: "GOALKEEPERS", label: "GK" },
  { key: "DEFENDERS", label: "DEF" },
  { key: "MIDFIELDERS", label: "MID" },
  { key: "FORWARDS", label: "FWD" },
];

const MOBILE_COLLAPSED_LIMIT = 8;

export function SquadDirectory() {
  const roster = SQUAD_DATA.roster;
  const tiers =
    Array.isArray(roster?.tiers) && roster.tiers.length > 0 ? roster.tiers : DEFAULT_TIERS;
  const prefersReducedMotion = useReducedMotion();
  const [selectedTier, setSelectedTier] = useState(() => tiers[0] ?? DEFAULT_TIERS[0]);
  const [selectedUnit, setSelectedUnit] = useState("ALL");
  const [showAllMobile, setShowAllMobile] = useState(false);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);

  if (!roster) {
    return null;
  }

  const activeTier = tiers.includes(selectedTier) ? selectedTier : (tiers[0] ?? DEFAULT_TIERS[0]);
  const tierPlayers = roster.byTier?.[activeTier] ?? [];
  const filteredMobilePlayers =
    selectedUnit === "ALL"
      ? tierPlayers
      : tierPlayers.filter((player) => player.unit === selectedUnit);
  const canToggleMobileRoster =
    selectedUnit === "ALL" && filteredMobilePlayers.length > MOBILE_COLLAPSED_LIMIT;
  const visibleMobilePlayers =
    canToggleMobileRoster && !showAllMobile
      ? filteredMobilePlayers.slice(0, MOBILE_COLLAPSED_LIMIT)
      : filteredMobilePlayers;

  const handleSelectTier = (tier) => {
    setSelectedTier(tier);
    setShowAllMobile(false);
  };

  const handleSelectUnit = (unitKey) => {
    setSelectedUnit(unitKey);
    setShowAllMobile(false);
  };

  const handleTabKeyDown = (event, index, refs = tabRefs) => {
    if (tiers.length === 0) {
      return;
    }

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

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    handleSelectTier(tiers[nextIndex]);
    refs.current[nextIndex]?.focus();
  };

  return (
    <div className="mt-6 lg:mt-10">
      {/* Mobile & Tablet (< lg): Segmented Tier Tabs + Unit Chips + Compact 2-Col Roster Cards */}
      <div className="space-y-3.5 lg:hidden">
        {/* Tier Selector */}
        <div
          role="tablist"
          aria-label="Mobile filter squad by team tier"
          className="grid grid-cols-3 gap-1 rounded-2xl border border-divider/60 bg-section/80 p-1 shadow-[0_6px_18px_rgba(34, 30, 30,0.04)]"
        >
          {tiers.map((tier, index) => {
            const isSelected = activeTier === tier;
            const count = (roster.byTier?.[tier] ?? []).length;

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
                aria-controls="mobile-squad-directory-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleSelectTier(tier)}
                onKeyDown={(event) => handleTabKeyDown(event, index, mobileTabRefs)}
                className={cn(
                  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2 py-2 font-subheading text-xs font-extrabold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                  isSelected
                    ? "bg-charcoal text-on-primary shadow-sm"
                    : "text-text hover:text-heading",
                )}
              >
                <span>{tier}</span>
                <span
                  className={cn(
                    "font-body text-[10px] font-bold tabular-nums",
                    isSelected ? "text-on-primary/70" : "text-muted",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Unit Filter Chips */}
        <div
          role="group"
          aria-label="Filter mobile squad by unit"
          className="grid grid-cols-5 gap-1"
        >
          {UNIT_FILTERS.map((unit) => {
            const isActive = selectedUnit === unit.key;
            return (
              <button
                key={unit.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectUnit(unit.key)}
                className={cn(
                  "flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border px-1 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                  isActive
                    ? "border-primary bg-primary text-on-primary"
                    : "border-divider/60 bg-background text-text hover:text-heading",
                )}
              >
                {unit.label}
              </button>
            );
          })}
        </div>

        {/* Filtered Roster Cards */}
        <div
          id="mobile-squad-directory-panel"
          role="tabpanel"
          aria-labelledby={`mobile-${getTabId(activeTier)}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`mob-${activeTier}-${selectedUnit}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, transition: { duration: 0 } }
                  : { opacity: 0, y: -6 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                ease: EASE_EDITORIAL,
              }}
              className="grid grid-cols-2 gap-x-3 gap-y-6 pt-2 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8"
            >
              {visibleMobilePlayers.map((player, index) => {
                const playerSlug = getPlayerSlug(player, index);
                const displayNumber = formatJerseyNumber(player.number);
                const plainNumber = String(player.number ?? "").replace(/^#/, "");

                return (
                  <Link
                    key={`mob-${activeTier}-${playerSlug}-${index}`}
                    href={`/squad/${playerSlug}`}
                    aria-label={`View ${player.name}, ${displayNumber}, ${player.role}`}
                    className={cn(
                      "group flex w-full flex-col items-center text-center focus:outline-none focus-visible:outline-2 focus-visible:outline-focus-ring",
                      !prefersReducedMotion &&
                        "transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:-translate-y-1",
                    )}
                  >
                    <div className="relative aspect-[4/5] w-full shrink-0">
                      <div
                        className={cn(
                          "absolute inset-x-1 bottom-0 top-2 origin-bottom sm:inset-x-2",
                          !prefersReducedMotion &&
                            "transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]",
                        )}
                        style={PORTRAIT_EDGE_MASK_STYLE}
                      >
                        {player.image ? (
                          <Image
                            src={player.image}
                            alt={`${player.name} — #${plainNumber} ${player.role}`}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 46vw, 30vw"
                            className="object-contain object-bottom"
                          />
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-baseline justify-center gap-x-2 gap-y-0.5">
                      <span className="font-sports text-lg leading-none tracking-wider text-primary">
                        {displayNumber}
                      </span>
                      <span className="font-subheading text-sm font-extrabold leading-tight tracking-tight text-heading transition-colors group-hover:text-maroon group-focus-visible:text-maroon">
                        {player.name}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {canToggleMobileRoster ? (
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="mt-3.5 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-divider bg-section/70 px-5 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:border-maroon hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
            >
              {showAllMobile
                ? "Show Fewer Players"
                : `Show All ${filteredMobilePlayers.length} ${activeTier} Players`}
            </button>
          ) : null}
        </div>
      </div>

      {/* Desktop (>= lg): Untouched Editorial Directory */}
      <div className="hidden lg:block">
        {/* Words-Only Tier Tabs with Clean Typographic Underline */}
        <div
          role="tablist"
          aria-label="Filter squad by team tier"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-8 sm:gap-y-3"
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
                aria-controls="squad-directory-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleSelectTier(tier)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center bg-transparent px-2 py-2 font-subheading text-base tracking-tight transition-colors duration-200 focus:outline-none focus-visible:text-primary sm:text-lg",
                  isSelected
                    ? "font-extrabold text-heading underline decoration-primary decoration-2 underline-offset-8"
                    : "font-bold text-text/65 no-underline hover:text-heading",
                )}
              >
                {tier}
              </button>
            );
          })}
        </div>

        {/* Compact 23-Player Directory — Open Transparent Cutouts With Centered Final Row */}
        <div
          id="squad-directory-panel"
          role="tabpanel"
          aria-labelledby={getTabId(activeTier)}
          className="mt-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTier}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0, transition: { duration: 0 } }
                  : { opacity: 0, y: -8 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                ease: EASE_EDITORIAL,
              }}
              className="flex flex-wrap justify-center gap-x-4 gap-y-6"
            >
              {tierPlayers.map((player, index) => {
                const playerSlug = getPlayerSlug(player, index);
                const displayNumber = formatJerseyNumber(player.number);
                const plainNumber = String(player.number ?? "").replace(/^#/, "");

                return (
                  <Link
                    key={`${activeTier}-${playerSlug}-${index}`}
                    href={`/squad/${playerSlug}`}
                    className="group block w-[calc((100%-1rem-1px)/2)] shrink-0 grow-0 min-w-0 focus:outline-none sm:w-[calc((100%-3rem-1px)/4)] md:w-[calc((100%-5rem-1px)/6)]"
                  >
                    <div className="relative aspect-[4/5] w-full pt-3">
                      <div
                        className={cn(
                          "relative h-full w-full origin-bottom",
                          prefersReducedMotion
                            ? ""
                            : "transition-transform duration-300 group-hover:scale-[1.04] group-focus-visible:scale-[1.04]",
                        )}
                        style={PORTRAIT_EDGE_MASK_STYLE}
                      >
                        {player.image ? (
                          <Image
                            src={player.image}
                            alt={`${player.name} — #${plainNumber} ${player.role}`}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 45vw, (max-width: 768px) 22vw, 15vw"
                            className="object-contain object-bottom"
                          />
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-2 min-w-0">
                      <div className="flex min-w-0 items-baseline gap-1.5">
                        <span className="shrink-0 font-sports text-sm leading-none tracking-wider text-primary sm:text-base">
                          {displayNumber}
                        </span>
                        <h3 className="min-w-0 line-clamp-2 sm:truncate font-subheading text-xs font-bold leading-tight text-heading transition-colors duration-200 group-hover:text-maroon group-focus-visible:text-maroon sm:text-sm">
                          {player.name}
                        </h3>
                      </div>
                      <p className="mt-0.5 truncate font-subheading text-[10px] font-medium uppercase tracking-[0.12em] text-text">
                        {player.role}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
