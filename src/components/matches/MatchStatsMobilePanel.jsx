"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function formatStatValue(value) {
  return value === null || value === undefined ? "—" : String(value);
}

export function MatchStatsMobilePanel({ stats }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState("scorers");

  const summaryFields = stats?.summaryFields ?? [];
  const scorers = stats?.scorers ?? [];
  const cards = stats?.cards ?? [];

  const handleMetricSelect = (key) => {
    if (key === "goalsScored") {
      setActiveTab("scorers");
    } else {
      setActiveTab("cards");
    }
  };

  const renderScorersList = () => (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          Goal Contributors
        </span>
        <span className="shrink-0 rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-text">
          Season Tallies
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_3.75rem_3.25rem] gap-2 px-3 pt-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
        <span>Player</span>
        <span className="text-right">Matches</span>
        <span className="text-right">Goals</span>
      </div>

      {scorers.length > 0 ? (
        <ul className="space-y-2">
          {scorers.map((entry) => (
            <li
              key={entry.player}
              className="grid grid-cols-[minmax(0,1fr)_3.75rem_3.25rem] items-center gap-2 rounded-xl bg-background px-3.5 py-3 shadow-[0_8px_22px_rgba(34, 30, 30,0.05)]"
            >
              <span className="min-w-0 break-words font-subheading text-xs font-bold text-heading">
                {entry.player}
              </span>
              <span className="text-right font-sports text-xl leading-none tracking-wide text-text tabular-nums">
                {entry.matches}
              </span>
              <span className="text-right font-sports text-xl leading-none tracking-wide text-primary tabular-nums">
                {entry.goals}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl bg-background px-4 py-3 font-body text-xs text-text">
          No goal scorers recorded yet — awaits opening fixture after trials.
        </p>
      )}
    </div>
  );

  const renderCardsList = () => (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          Yellow &amp; Red Cards
        </span>
        <span className="shrink-0 rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-text">
          Discipline Log
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_3.5rem_3rem] gap-2 px-3 pt-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
        <span>Player</span>
        <span className="text-right">Yellow</span>
        <span className="text-right">Red</span>
      </div>

      {cards.length > 0 ? (
        <ul className="space-y-2">
          {cards.map((entry) => (
            <li
              key={entry.player}
              className="grid grid-cols-[minmax(0,1fr)_3.5rem_3rem] items-center gap-2 rounded-xl bg-background px-3.5 py-3 shadow-[0_8px_22px_rgba(34, 30, 30,0.05)]"
            >
              <span className="min-w-0 break-words font-subheading text-xs font-bold text-heading">
                {entry.player}
              </span>
              <span className="text-right font-sports text-xl leading-none tracking-wide text-heading tabular-nums">
                {entry.yellow}
              </span>
              <span className="text-right font-sports text-xl leading-none tracking-wide text-primary tabular-nums">
                {entry.red}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl bg-background px-4 py-3 font-body text-xs text-text">
          No yellow or red cards recorded yet — awaits opening fixture after trials.
        </p>
      )}
    </div>
  );

  return (
    <div className="md:hidden">
      <div>
        <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
          {stats.eyebrow}
        </p>
        <h2 className="mt-2 font-heading text-4xl font-extrabold leading-tight text-heading">
          {stats.title}
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-text">{stats.emptyStatus}</p>
      </div>

      {/* 3-Up Fade-Up Metric Tiles (Tapping jumps cleanly to the related ledger) */}
      <div className="mt-6 grid grid-cols-3 gap-2">
        {summaryFields.map((field) => {
          const isLinkedActive =
            (field.key === "goalsScored" && activeTab === "scorers") ||
            (field.key !== "goalsScored" && activeTab === "cards");

          return (
            <button
              key={field.key}
              type="button"
              onClick={() => handleMetricSelect(field.key)}
              aria-pressed={isLinkedActive}
              className={cn(
                "flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-xl bg-gradient-to-b from-section to-section/35 px-2 py-3 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                isLinkedActive
                  ? "ring-1 ring-primary/35 shadow-[0_8px_22px_rgba(34, 30, 30,0.06)]"
                  : "",
              )}
            >
              <span className="font-sports text-3xl leading-none tracking-wide text-primary tabular-nums">
                {formatStatValue(stats.totals[field.key])}
              </span>
              <span className="mt-1.5 font-subheading text-[9px] font-bold uppercase tracking-[0.11em] text-heading">
                {field.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Floating Rectangular Ledger Card With Clean Tab Switcher */}
      <div className="mt-5 rounded-2xl bg-gradient-to-b from-section via-section/85 to-section/40 p-4 shadow-[0_14px_38px_rgba(34, 30, 30,0.05)]">
        <div
          role="tablist"
          aria-label="Matchday statistics breakdown"
          className="grid grid-cols-2 gap-1.5 rounded-xl bg-background/85 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "scorers"}
            onClick={() => setActiveTab("scorers")}
            className={cn(
              "min-h-[40px] cursor-pointer rounded-lg px-3 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
              activeTab === "scorers"
                ? "bg-primary text-on-primary"
                : "text-text hover:text-heading",
            )}
          >
            Scorers ({String(scorers.length).padStart(2, "0")})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "cards"}
            onClick={() => setActiveTab("cards")}
            className={cn(
              "min-h-[40px] cursor-pointer rounded-lg px-3 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
              activeTab === "cards" ? "bg-primary text-on-primary" : "text-text hover:text-heading",
            )}
          >
            Cards Log ({String(cards.length).padStart(2, "0")})
          </button>
        </div>

        <div role="tabpanel" className="mt-4">
          {prefersReducedMotion ? (
            activeTab === "scorers" ? (
              renderScorersList()
            ) : (
              renderCardsList()
            )
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeTab === "scorers" ? renderScorersList() : renderCardsList()}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
