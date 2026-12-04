"use client";

import { useState } from "react";
import {
  DIVUP_MATCH_STANDARDS,
  DIVUP_OPPONENT_SELECTION,
  DIVUP_SEASON_REGULATIONS,
} from "@/data/divup";
import { DivupLedgerNote } from "./DivupPrimitives";

const GOVERNANCE_TRACKS = [
  { key: "regulations", tabLabel: "04 • Season Rules", data: DIVUP_SEASON_REGULATIONS },
  { key: "standards", tabLabel: "05 • Match Standards", data: DIVUP_MATCH_STANDARDS },
  { key: "selection", tabLabel: "06 • Opponent Selection", data: DIVUP_OPPONENT_SELECTION },
];

export function DivupGovernanceTabs() {
  const [activeKey, setActiveKey] = useState(GOVERNANCE_TRACKS[0].key);
  const current =
    GOVERNANCE_TRACKS.find((track) => track.key === activeKey) ?? GOVERNANCE_TRACKS[0];

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
          {current.data.eyebrow}
        </p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
          {current.data.title}
        </h2>
        <p className="mt-4 font-body text-base leading-relaxed text-text">
          {current.data.subtitle}
        </p>

        <div
          role="tablist"
          aria-label="Competition governance categories"
          className="mt-10 flex flex-col items-start divide-y divide-divider border-y border-divider"
        >
          {GOVERNANCE_TRACKS.map((track) => {
            const isSelected = track.key === current.key;
            return (
              <button
                key={track.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveKey(track.key)}
                className={`flex w-full cursor-pointer items-center justify-between py-4 text-left font-heading text-sm font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none ${
                  isSelected ? "text-primary" : "text-text hover:text-heading"
                }`}
              >
                <span>{track.tabLabel}</span>
                <span className="text-xs">{isSelected ? "Active" : "View"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div role="tabpanel" className="lg:col-span-6 lg:col-start-7">
        <div className="divide-y divide-divider">
          {current.data.items.map((item) => (
            <div key={item.number} className="py-6 first:pt-0">
              <div className="grid grid-cols-[3rem_1fr] items-baseline gap-4">
                <span className="font-sports text-2xl tracking-wider text-primary">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-heading">{item.title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <DivupLedgerNote label={current.data.callout.label} text={current.data.callout.text} />
      </div>
    </div>
  );
}
