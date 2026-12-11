"use client";

import { useRef, useState } from "react";
import { EDITORIAL_THEMES } from "@/constants/editorialPalette";
import {
  DIVUP_MATCH_STANDARDS,
  DIVUP_OPPONENT_SELECTION,
  DIVUP_SEASON_REGULATIONS,
} from "@/data/divup";
import { cn } from "@/lib/utils";
import { DivupLedgerNote, DivupNumberedCard } from "./DivupPrimitives";

const GOVERNANCE_TRACKS = [
  {
    key: "regulations",
    tabLabel: "04 • Season Rules",
    data: DIVUP_SEASON_REGULATIONS,
    theme: EDITORIAL_THEMES.wineRed,
  },
  {
    key: "standards",
    tabLabel: "05 • Match Standards",
    data: DIVUP_MATCH_STANDARDS,
    theme: EDITORIAL_THEMES.nearBlack,
  },
  {
    key: "selection",
    tabLabel: "06 • Opponent Selection",
    data: DIVUP_OPPONENT_SELECTION,
    theme: EDITORIAL_THEMES.mutedRose,
  },
];

export function DivupGovernanceTabs() {
  const [activeKey, setActiveKey] = useState(GOVERNANCE_TRACKS[0].key);
  const tabRefs = useRef([]);
  const current =
    GOVERNANCE_TRACKS.find((track) => track.key === activeKey) ?? GOVERNANCE_TRACKS[0];

  const handleTabKeyDown = (event, index) => {
    const count = GOVERNANCE_TRACKS.length;
    let nextIndex = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    setActiveKey(GOVERNANCE_TRACKS[nextIndex].key);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-4">
        <p
          className={cn(
            "font-subheading text-xs font-bold uppercase tracking-[0.22em]",
            current.theme.accentText,
          )}
        >
          {current.data.eyebrow}
        </p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
          {current.data.title}
        </h2>
        <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
          {current.data.subtitle}
        </p>

        <div
          role="tablist"
          aria-label="Competition governance categories"
          aria-orientation="vertical"
          className="mt-8 flex flex-col gap-2.5"
        >
          {GOVERNANCE_TRACKS.map((track, index) => {
            const isSelected = track.key === current.key;
            return (
              <button
                key={track.key}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`governance-tab-${track.key}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="governance-tabpanel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveKey(track.key)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between rounded-[6px] px-5 py-4 text-left font-subheading text-sm font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  isSelected
                    ? track.theme.solidBg
                    : cn(track.theme.softBg, track.theme.softBgHover, track.theme.deepText),
                )}
              >
                <span>{track.tabLabel}</span>
                <span
                  className={cn(
                    "font-subheading text-[11px] tracking-[0.16em]",
                    isSelected ? track.theme.lightAccentOnDark : track.theme.accentText,
                  )}
                >
                  {isSelected ? "Active" : "View"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="governance-tabpanel"
        role="tabpanel"
        aria-labelledby={`governance-tab-${current.key}`}
        tabIndex={0}
        className="rounded-[6px] lg:col-span-7 lg:col-start-6 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {current.data.items.map((item) => (
            <DivupNumberedCard
              key={item.number}
              number={item.number}
              title={item.title}
              description={item.description}
              theme={current.theme}
            />
          ))}
        </div>

        <div className="mt-4">
          <DivupLedgerNote
            label={current.data.callout.label}
            text={current.data.callout.text}
            tone="surface"
          />
        </div>
      </div>
    </div>
  );
}
