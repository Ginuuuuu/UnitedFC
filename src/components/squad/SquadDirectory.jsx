"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { SQUAD_DATA } from "@/data/clubPages";

const UNIT_METADATA = {
  GOALKEEPERS: {
    code: "01",
    title: "Goalkeepers",
    mandate: "Box command, first-phase sweeping & penalty deterrence under pressure.",
  },
  DEFENDERS: {
    code: "02",
    title: "Defenders",
    mandate: "30m high-line compactness, recovery sprints & diagonal buildup switches.",
  },
  MIDFIELDERS: {
    code: "03",
    title: "Midfielders",
    mandate: "Press resistance, tempo control & vertical half-space combinations.",
  },
  FORWARDS: {
    code: "04",
    title: "Forwards",
    mandate: "5-second counter-press triggers, 1v1 take-ons & six-yard clinical finishes.",
  },
};

const UNIT_ORDER = ["GOALKEEPERS", "DEFENDERS", "MIDFIELDERS", "FORWARDS"];

const ALL_PORTRAITS = [
  ...SQUAD_DATA.featured.members,
  ...SQUAD_DATA.featured.marqueeRowOne,
  ...SQUAD_DATA.featured.marqueeRowTwo,
];

const PLAYER_MEDIA_BY_NUMBER = Object.fromEntries(
  ALL_PORTRAITS.map((member) => [member.number, member]),
);

export function SquadDirectory() {
  const [selectedUnit, setSelectedUnit] = useState("ALL");

  const unitCounts = useMemo(() => {
    const counts = { ALL: SQUAD_DATA.roster.players.length };
    for (const unit of UNIT_ORDER) {
      counts[unit] = SQUAD_DATA.roster.players.filter((player) => player.unit === unit).length;
    }
    return counts;
  }, []);

  const groupedUnits = useMemo(() => {
    const unitsToShow = selectedUnit === "ALL" ? UNIT_ORDER : [selectedUnit];

    return unitsToShow
      .map((unitKey) => {
        const players = SQUAD_DATA.roster.players
          .filter((player) => player.unit === unitKey)
          .sort((a, b) => Number(a.number) - Number(b.number));

        return {
          key: unitKey,
          ...UNIT_METADATA[unitKey],
          players,
        };
      })
      .filter((group) => group.players.length > 0);
  }, [selectedUnit]);

  const totalVisible = unitCounts[selectedUnit] ?? SQUAD_DATA.roster.players.length;

  return (
    <div className="mt-10">
      {/* Position Unit Filter Bar */}
      <div className="flex flex-col justify-between gap-4 border-y border-divider py-5 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Filter squad by position unit"
          className="flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          {SQUAD_DATA.roster.positions.map((unit) => {
            const isActive = selectedUnit === unit;
            return (
              <button
                key={unit}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedUnit(unit)}
                className={`inline-flex cursor-pointer items-baseline gap-2 border-b-2 pb-1 font-heading text-xs font-extrabold uppercase tracking-[0.16em] transition-colors focus:outline-none sm:text-sm ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-text hover:text-heading"
                }`}
              >
                <span>{unit}</span>
                <span className="font-sports text-base tracking-wide opacity-75">
                  {String(unitCounts[unit] ?? 0).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-primary">
          {String(totalVisible).padStart(2, "0")} Registered Matchday Profiles
        </p>
      </div>

      {/* Grouped Positional Unit Chapters */}
      <div className="divide-y divide-divider border-b border-divider">
        {groupedUnits.map((group) => (
          <div
            key={group.key}
            className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
          >
            {/* Left Sticky Unit Header Column */}
            <div className="lg:sticky lg:top-[calc(var(--navbar-height)+2rem)] lg:col-span-3 lg:self-start">
              <p className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                {group.code} / UNIT
              </p>
              <h3 className="mt-2 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl">
                {group.title}
              </h3>
              <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-text">
                {group.mandate}
              </p>
              <div className="mt-6 flex items-baseline gap-2.5 border-t border-divider pt-4">
                <span className="font-sports text-5xl leading-none tracking-wide text-primary">
                  {String(group.players.length).padStart(2, "0")}
                </span>
                <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-heading">
                  Active Players
                </span>
              </div>
            </div>

            {/* Right Organized 2-Column Borderless Player Ledger */}
            <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:col-span-9">
              {group.players.map((player) => {
                const media = PLAYER_MEDIA_BY_NUMBER[player.number];
                return (
                  <article
                    key={player.number}
                    className="group flex items-start gap-5 border-t border-divider/85 py-6 first:border-t-0 md:[&:nth-child(-n+2)]:border-t-0 md:[&:nth-child(-n+2)]:pt-1"
                  >
                    {/* Crisp Borderless Portrait Thumbnail */}
                    {media?.image ? (
                      <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-lg bg-section sm:w-24">
                        <Image
                          src={media.image}
                          alt={`${player.name} — ${player.role}`}
                          fill
                          sizes="96px"
                          className="object-cover object-top grayscale transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
                        />
                      </div>
                    ) : null}

                    {/* Player Number, Name, Unit Meta & Tactical Note */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex min-w-0 items-baseline gap-3">
                          <span className="font-sports text-3xl leading-none tracking-wider text-primary sm:text-4xl">
                            #{player.number}
                          </span>
                          <h4 className="truncate font-heading text-xl font-extrabold text-heading sm:text-2xl">
                            {player.name}
                          </h4>
                        </div>
                        {media?.kpiValue ? (
                          <span className="shrink-0 font-sports text-2xl leading-none tracking-wide text-primary/85">
                            {media.kpiValue}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-1 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                        {player.role} &bull; {player.foot} Foot
                      </p>

                      <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
                        {player.note}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
