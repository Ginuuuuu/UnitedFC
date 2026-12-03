"use client";

import { useState } from "react";
import { SQUAD_DATA } from "@/data/clubPages";

export function SquadDirectory() {
  const [selectedUnit, setSelectedUnit] = useState("ALL");

  const filteredPlayers =
    selectedUnit === "ALL"
      ? SQUAD_DATA.roster.players
      : SQUAD_DATA.roster.players.filter((player) => player.unit === selectedUnit);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter squad by position unit"
        className="mt-8 flex flex-wrap gap-6 border-b border-divider/60 pb-4"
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
              className={`cursor-pointer font-heading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none sm:text-sm ${
                isActive ? "text-accent" : "text-text hover:text-heading"
              }`}
            >
              {unit}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-divider/60">
        {filteredPlayers.map((player) => (
          <div
            key={player.number}
            className="grid grid-cols-1 items-baseline gap-4 py-6 sm:grid-cols-[4.5rem_14rem_10rem_1fr] sm:gap-6"
          >
            <span className="font-sports text-3xl tracking-wider text-accent">
              #{player.number}
            </span>

            <div>
              <h3 className="font-heading text-xl font-bold text-heading">{player.name}</h3>
              <p className="mt-0.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {player.unit}
              </p>
            </div>

            <div className="font-body text-xs font-semibold uppercase tracking-[0.12em] text-text">
              <p className="text-heading">{player.role}</p>
              <p className="mt-0.5">{player.foot} Foot</p>
            </div>

            <p className="font-body text-sm leading-relaxed text-text sm:text-base">
              {player.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
