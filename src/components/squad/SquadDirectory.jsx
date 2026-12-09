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
    <div className="mt-12">
      {/* Open Position Filter Controls */}
      <div className="flex flex-col justify-between gap-4 py-4 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Filter squad by position unit"
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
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
                className={`inline-flex cursor-pointer items-baseline gap-2 font-heading text-xs font-extrabold uppercase tracking-[0.16em] transition-colors focus:outline-none sm:text-sm ${
                  isActive
                    ? "rounded-full bg-primary px-5 py-2.5 text-on-primary"
                    : "px-1 py-2 text-text hover:text-primary"
                }`}
              >
                <span>{unit}</span>
                <span className="font-sports text-base tracking-wide opacity-80">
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

      {/* Grouped Positional Unit Chapters — Open Unframed Editorial Portrait Showcase */}
      <div className="mt-8 space-y-20">
        {groupedUnits.map((group) => (
          <div key={group.key} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Sticky Unit Header */}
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
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-sports text-5xl leading-none tracking-wide text-primary">
                  {String(group.players.length).padStart(2, "0")}
                </span>
                <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-heading">
                  Active Players
                </span>
              </div>
            </div>

            {/* Right Open 3-Column Editorial Player Flow (Zero Background Bars, Zero Card Frames) */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
              {group.players.map((player) => {
                const media = PLAYER_MEDIA_BY_NUMBER[player.number];

                return (
                  <article key={player.number} className="group">
                    {/* Bare Unframed Editorial Portrait with Integrated Number Overlay */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-section">
                      {media?.image ? (
                        <Image
                          src={media.image}
                          alt={`${player.name} — ${player.role}`}
                          fill
                          sizes="(max-width: 640px) 92vw, (max-width: 1280px) 42vw, 28vw"
                          className="object-cover object-top grayscale transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                        />
                      ) : null}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent"
                      />

                      <div className="absolute inset-x-4 bottom-3 flex items-baseline justify-between gap-2">
                        <span className="font-sports text-4xl leading-none tracking-wider text-on-primary">
                          #{player.number}
                        </span>
                        {media?.kpiValue ? (
                          <span className="font-sports text-2xl leading-none tracking-wide text-accent">
                            {media.kpiValue}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {/* Open Editorial Details Directly on Background (Zero Box Wrapper) */}
                    <div className="pt-4">
                      <h4 className="font-heading text-xl font-extrabold leading-tight text-heading">
                        {player.name}
                      </h4>
                      <p className="mt-1 font-body text-[11px] font-bold uppercase tracking-[0.15em] text-primary">
                        {player.role} &bull; {player.foot} Foot
                      </p>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
                        {player.note}
                      </p>
                      {media?.kpiLabel ? (
                        <p className="mt-2 font-body text-[11px] font-medium text-heading/70">
                          {media.kpiLabel}
                        </p>
                      ) : null}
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
