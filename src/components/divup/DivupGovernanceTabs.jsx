"use client";

import {
  Award,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Flag,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Target,
  Users,
  Vote,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  DIVUP_MATCH_STANDARDS,
  DIVUP_OPPONENT_SELECTION,
  DIVUP_SEASON_REGULATIONS,
} from "@/data/divup";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import styles from "./DivupGovernanceTabs.module.css";

const CARD_META = {
  "Season definition": {
    icon: CheckCircle2,
    bigWord: "10",
    subWord: "matches",
    shortLine: "per completed DIVUP season",
  },
  "Mandatory completion": {
    icon: ShieldCheck,
    bigWord: "Zero",
    subWord: "shortcuts",
    shortLine: "Matches 8–10 remain mandatory",
  },
  "Division movement": {
    icon: Award,
    bigWord: "Earned",
    subWord: "tiers",
    shortLine: "by final 10-match points tally",
  },
  "Scheduling cadence": {
    icon: CalendarClock,
    bigWord: "2–3",
    subWord: "weeks",
    shortLine: "between qualifying friendlies",
  },
  "Independent opposition": {
    icon: Users,
    bigWord: "11v11",
    subWord: "rivals",
    shortLine: "against independent opponents",
  },
  "Pre-match designation": {
    icon: Target,
    bigWord: "Pre",
    subWord: "kickoff",
    shortLine: "declared before every fixture",
  },
  "Agreed match conditions": {
    icon: ClipboardCheck,
    bigWord: "Shared",
    subWord: "rules",
    shortLine: "for every logged matchday",
  },
  "Cancelled or abandoned fixtures": {
    icon: ShieldAlert,
    bigWord: "Clean",
    subWord: "records",
    shortLine: "from whistle to final verification",
  },
  "Opponent shortlist": {
    icon: Scale,
    bigWord: "Vetted",
    subWord: "fixtures",
    shortLine: "for competitive balance first",
  },
  "Optional community poll": {
    icon: Vote,
    bigWord: "Fan",
    subWord: "polls",
    shortLine: "when approved rivals qualify",
  },
  "No automatic voting requirement": {
    icon: Flag,
    bigWord: "Club",
    subWord: "decides",
    shortLine: "sporting laws stay independent",
  },
  "Transparent fixture communication": {
    icon: FileCheck2,
    bigWord: "Open",
    subWord: "logs",
    shortLine: "for division, number & result",
  },
};

function buildGovernanceColumns() {
  const groups = [
    { key: "regulations", category: "Season Rules", data: DIVUP_SEASON_REGULATIONS },
    { key: "standards", category: "Match Standards", data: DIVUP_MATCH_STANDARDS },
    { key: "selection", category: "Opponent Selection", data: DIVUP_OPPONENT_SELECTION },
  ];

  const cards = groups.flatMap((group) =>
    group.data.items.map((item) => {
      const meta = CARD_META[item.title] ?? {
        icon: ShieldCheck,
        bigWord: item.number,
        subWord: "rule",
        shortLine: item.title,
      };
      return {
        id: `${group.key}-${item.number}`,
        category: group.category,
        ...item,
        ...meta,
      };
    }),
  );

  // Pair into 6 alternating staggered columns: [Tall tinted + Short soft] then [Short soft + Tall tinted]
  const columns = [];
  for (let i = 0; i < cards.length; i += 2) {
    const colIndex = i / 2;
    const isTallTop = colIndex % 2 === 0;
    columns.push({
      id: `col-${colIndex}`,
      isTallTop,
      topCard: cards[i],
      bottomCard: cards[i + 1],
    });
  }
  return columns;
}

const MARQUEE_COLUMNS = buildGovernanceColumns();

function GovernancePortraitCard({ card, variant, isExpanded, onToggle, prefersReducedMotion }) {
  const Icon = card.icon;
  const isTall = variant === "tall";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isExpanded}
      className={cn(
        "group flex w-[290px] shrink-0 cursor-pointer flex-col justify-between rounded-2xl border-0 p-7 text-left shadow-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:w-[340px] lg:w-[365px] sm:p-8",
        isExpanded && "relative z-20",
        isTall
          ? cn(
              "bg-section",
              isExpanded
                ? "h-auto min-h-[355px] sm:min-h-[385px] lg:min-h-[405px]"
                : "h-[355px] sm:h-[385px] lg:h-[405px]",
            )
          : cn(
              "bg-subtle",
              isExpanded
                ? "h-auto min-h-[245px] sm:min-h-[265px] lg:min-h-[280px]"
                : "h-[245px] sm:h-[265px] lg:h-[280px]",
            ),
      )}
    >
      {/* Top Icon + Category */}
      <div className="flex items-start gap-2.5">
        <Icon
          size={16}
          strokeWidth={1.9}
          aria-hidden="true"
          className={cn(
            "mt-0.5 shrink-0 transition-colors",
            isTall ? "text-maroon" : "text-focus-ring group-hover:text-maroon",
          )}
        />
        <div>
          <p
            className={cn(
              "font-subheading text-xs font-bold leading-snug sm:text-sm",
              isTall ? "text-maroon" : "text-focus-ring",
            )}
          >
            {card.title}
          </p>
        </div>
      </div>

      {/* Expanded Official Rule Text on Click */}
      {prefersReducedMotion ? (
        isExpanded ? (
          <div className="my-3 border-l-2 border-maroon pl-3">
            <p className="font-body text-xs leading-relaxed text-heading">{card.description}</p>
          </div>
        ) : (
          <div className="my-auto" />
        )
      ) : (
        <AnimatePresence initial={false}>
          {isExpanded ? (
            <motion.div
              key="expanded-rule"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="my-3 border-l-2 border-maroon pl-3"
            >
              <p className="font-body text-xs leading-relaxed text-heading">{card.description}</p>
            </motion.div>
          ) : (
            <div key="spacer" className="my-auto" />
          )}
        </AnimatePresence>
      )}

      {/* Bottom Metric Word + Subscript */}
      <div className="pt-2">
        <div className="flex flex-wrap items-baseline gap-2">
          <span
            className={cn(
              "font-heading font-extrabold leading-none tracking-tight",
              isTall
                ? "text-5xl text-maroon sm:text-6xl"
                : "text-5xl text-graphite sm:text-[3.25rem]",
            )}
          >
            {card.bigWord}
          </span>
          <span
            className={cn(
              "font-subheading text-xs font-bold sm:text-sm",
              isTall ? "text-maroon/85" : "text-focus-ring",
            )}
          >
            {card.subWord}
          </span>
        </div>

        <p
          className={cn(
            "mt-2 font-body text-xs font-medium leading-snug sm:text-sm",
            isTall ? "text-maroon" : "text-text",
          )}
        >
          {card.shortLine}
        </p>
      </div>
    </button>
  );
}

export function DivupGovernanceTabs() {
  const prefersReducedMotion = useReducedMotion();
  const [expandedCardId, setExpandedCardId] = useState(null);
  const isAnyExpanded = Boolean(expandedCardId);

  return (
    <div className="w-full">
      {/* Centered Header: 1-Line Heading + 2-Line Description */}
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
          / Competition Governance
        </p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl md:whitespace-nowrap md:text-5xl">
          Ten matches. No shortcuts.
        </h2>
        <p className="mx-auto mt-3.5 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
          A season is defined by completed qualifying fixtures, integrity rules,
          <br className="hidden sm:inline" /> and transparent opponent selection across every DIVUP
          cycle.
        </p>
      </div>

      {/* Synchronized Staggered Masonry-Height Two-Row Infinite Left Marquee + Bottom Gradient Fade-Up */}
      <div className="relative mt-14 overflow-hidden">
        <div
          className={cn(
            "overflow-hidden motion-reduce:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            isAnyExpanded && "overflow-x-auto",
          )}
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          }}
        >
          <div className={cn(styles.marqueeTrack, isAnyExpanded && styles.marqueePaused)}>
            {[...MARQUEE_COLUMNS, ...MARQUEE_COLUMNS].map((col, idx) => (
              <div key={`${col.id}-${idx}`} className="flex flex-col gap-5 pr-5 sm:gap-6 sm:pr-6">
                <GovernancePortraitCard
                  card={col.topCard}
                  variant={col.isTallTop ? "tall" : "short"}
                  isExpanded={expandedCardId === `${col.id}-${idx}-top`}
                  onToggle={() =>
                    setExpandedCardId(
                      expandedCardId === `${col.id}-${idx}-top` ? null : `${col.id}-${idx}-top`,
                    )
                  }
                  prefersReducedMotion={prefersReducedMotion}
                />
                {col.bottomCard ? (
                  <GovernancePortraitCard
                    card={col.bottomCard}
                    variant={col.isTallTop ? "short" : "tall"}
                    isExpanded={expandedCardId === `${col.id}-${idx}-bot`}
                    onToggle={() =>
                      setExpandedCardId(
                        expandedCardId === `${col.id}-${idx}-bot` ? null : `${col.id}-${idx}-bot`,
                      )
                    }
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Soft Bottom Gradient Fade-Up Dissolving Lower Row Into Background */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-gradient-to-t from-background via-background/75 to-transparent transition-opacity duration-200 md:h-56 lg:h-64",
            isAnyExpanded ? "opacity-0" : "opacity-100",
          )}
        />
      </div>
    </div>
  );
}
