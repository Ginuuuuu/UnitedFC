"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { DIVUP_SEASON_RECORDS, DIVUP_STRUCTURE } from "@/data/divup";
import { cn } from "@/lib/utils";

const ORDERED_DIVISIONS = [...DIVUP_STRUCTURE.divisions].reverse();

export function DivupFiveSpotlight() {
  const defaultDivision =
    ORDERED_DIVISIONS.find((division) => division.isStart) ?? ORDERED_DIVISIONS[0];
  const [selectedName, setSelectedName] = useState(defaultDivision.name);

  const activeDivision =
    ORDERED_DIVISIONS.find((division) => division.name === selectedName) ?? defaultDivision;
  const isEntryTier = Boolean(activeDivision.isStart);

  const matchesStat =
    DIVUP_SEASON_RECORDS.scorecardStats.find((stat) => stat.label === "Matches Logged")?.value ??
    "0 / 10";

  const rungNumber = activeDivision.name.replace("DIVUP", "");

  return (
    <div
      className="w-full max-w-[23.5rem] rounded-[6px] bg-linear-to-br from-primary via-primary to-secondary p-4 text-on-primary shadow-[0_18px_40px_rgba(34,30,30,0.28)] sm:w-[23.5rem] sm:p-4.5"
      aria-label="Active DIVUP 5 ladder tracker"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
          {isEntryTier ? "Active Entry Tier • Season 01" : "Progression Benchmark"}
        </span>

        <a
          href={`#${DIVUP_STRUCTURE.id}`}
          className="inline-flex items-center gap-1 rounded-[6px] bg-secondary/75 px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-secondary tabular-nums"
        >
          <span>{matchesStat} Played</span>
          <ArrowRight size={10} aria-hidden="true" />
        </a>
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-1.5">
          <span className="font-heading text-3xl font-extrabold uppercase leading-none tracking-[0.04em] text-on-primary sm:text-4xl">
            DIVUP
          </span>
          <span className="font-heading text-3xl font-extrabold leading-none text-accent sm:text-4xl">
            {rungNumber}
          </span>
        </div>

        <div className="text-right">
          <p className="font-subheading text-xs font-extrabold uppercase tracking-[0.14em] text-on-primary tabular-nums sm:text-sm">
            {activeDivision.threshold} {activeDivision.outcome}
          </p>
          <p className="mt-0.5 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-accent/90">
            {activeDivision.meta}
          </p>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Inspect DIVUP five-division thresholds"
        className="mt-3 grid grid-cols-5 gap-1.5"
      >
        {ORDERED_DIVISIONS.map((tier) => {
          const isSelected = tier.name === activeDivision.name;
          const shortLabel = `D${tier.name.replace("DIVUP", "")}`;

          return (
            <button
              key={tier.name}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedName(tier.name)}
              className={cn(
                "cursor-pointer rounded-[6px] py-1.5 text-center font-subheading text-[10px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-background",
                isSelected
                  ? "bg-background text-secondary shadow-[0_4px_12px_rgba(34,30,30,0.2)]"
                  : "bg-secondary/60 text-on-primary/85 hover:bg-secondary",
              )}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
