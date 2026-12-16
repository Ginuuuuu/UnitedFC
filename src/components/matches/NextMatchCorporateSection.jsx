"use client";

import { CalendarPlus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function NextMatchCorporateSection({ nextGame, nextSection, upcomingChecklist }) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  const items = upcomingChecklist?.items ?? [];
  const activeItem = items[activeTabIdx] ?? items[0] ?? null;

  const opponentName = nextGame?.opponent ?? "TBD";
  const kickoff = nextGame?.kickoff ?? "16:30";
  const matchDate = nextGame?.date ?? "Dec 20, 2026";
  const venue = nextGame?.venue ?? "Chennai Grassroots Complex";
  const competition = nextGame?.competition ?? "DIVUP5 • Matchday 02";
  const statusLabel = nextGame?.status ?? "Confirmed • Kickoff 16:30 IST";

  const handleDownloadIcs = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//United Thamizhagam FC//Matchday Schedule//EN",
      "BEGIN:VEVENT",
      "UID:utfc-divup5-md02@unitedfc.club",
      "DTSTAMP:20261213T100000Z",
      "DTSTART;TZID=Asia/Kolkata:20261220T163000",
      "DTEND;TZID=Asia/Kolkata:20261220T183000",
      `SUMMARY:United Thamizhagam FC vs ${opponentName} (${competition})`,
      `LOCATION:${venue}`,
      `DESCRIPTION:${statusLabel}. Gates open 15:30 IST via South Gate.`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "utfc-md02-fixture.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const operationalSpecs = [
    { label: "Gates Open", value: "15:30 IST" },
    { label: "Team Warm-Up", value: "15:50 IST" },
    { label: "Confirmed Lineups", value: "16:05 IST" },
    { label: "Kickoff Whistle", value: `${kickoff} IST` },
    { label: "Supporter Gate", value: "South Gate" },
    { label: "Venue Ground", value: venue },
  ];

  return (
    <section
      id="next-match"
      className="scroll-mt-24 bg-section pt-16 pb-28 text-heading md:bg-background md:pt-28 md:pb-44"
    >
      {/* Mobile Only (< md): Past-Match Rectangular Scorecard & Fade-Up Gradient Card Stack */}
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] md:hidden">
        <RevealBlock className="flex flex-col gap-4">
          <div>
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {nextSection?.eyebrow ?? "NEXT MATCH • MATCHDAY 02"}
            </p>
            <h2 className="mt-2 font-heading text-4xl font-extrabold leading-tight text-heading">
              Next Match Fixture.
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-text">
              {nextSection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <CalendarPlus size={14} aria-hidden="true" />
              <span>Add to Calendar</span>
            </button>
            <span className="inline-flex rounded-[6px] bg-background px-3 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {upcomingChecklist.fixtureBadge}
            </span>
          </div>
        </RevealBlock>

        <div className="mt-8 space-y-5">
          {/* Card 1: Rectangular Fixture Scorecard (Matches PastMatchScorecard) */}
          <RevealBlock delay={0.04}>
            <article
              aria-label="Next match fixture card"
              className="mx-auto flex w-full flex-col justify-between rounded-2xl bg-background px-4 py-5 text-heading shadow-[0_20px_60px_rgba(34, 30, 30,0.08)]"
            >
              <header className="text-center">
                <p className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-heading">
                  {venue}
                </p>
                <p className="mt-1 font-body text-[11px] font-medium tracking-[0.06em] text-text">
                  {competition}
                </p>
              </header>

              <div className="my-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 py-2">
                {/* Left: Home Club */}
                <div className="flex min-w-0 flex-col items-center text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-section p-1.5 shadow-[0_12px_32px_rgba(34, 30, 30,0.08)]">
                    <Image
                      src="/images/united-crest.png"
                      alt="United Thamizhagam FC"
                      width={44}
                      height={44}
                      unoptimized
                      className="h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(34, 30, 30,0.12)]"
                    />
                  </div>
                  <h3 className="mt-2 w-full break-words font-subheading text-[11px] font-bold leading-tight text-heading">
                    United Thamizhagam FC
                  </h3>
                  <p className="mt-0.5 font-body text-[10px] font-medium text-text">Home</p>
                </div>

                {/* Center: Kickoff & IST */}
                <div className="flex flex-col items-center justify-center px-1 text-center">
                  <p className="font-heading text-3xl font-extrabold leading-none tracking-tight text-heading tabular-nums">
                    {kickoff}
                  </p>
                  <p className="mt-1.5 font-subheading text-[11px] font-bold tracking-[0.14em] text-primary">
                    IST • MD02
                  </p>
                </div>

                {/* Right: Visiting Club */}
                <div className="flex min-w-0 flex-col items-center text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-section font-subheading text-[11px] font-extrabold uppercase tracking-wider text-heading shadow-[0_12px_32px_rgba(34, 30, 30,0.08)]">
                    MRFC
                  </div>
                  <h3 className="mt-2 w-full break-words font-subheading text-[11px] font-bold leading-tight text-heading">
                    {opponentName}
                  </h3>
                  <p className="mt-0.5 font-body text-[10px] font-medium text-text">Away</p>
                </div>
              </div>

              <footer className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center font-body text-[11px] text-text">
                <span>{matchDate}</span>
                <span aria-hidden="true">&bull;</span>
                <span>{statusLabel}</span>
              </footer>
            </article>
          </RevealBlock>

          {/* Card 2: Fade-Up Gradient Gate & Stadium Schedule Card */}
          <RevealBlock
            delay={0.08}
            className="mx-auto w-full rounded-xl bg-gradient-to-b from-background via-background/90 to-transparent p-4 text-heading"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Gate &amp; Stadium Schedule
              </p>
              <span className="shrink-0 rounded-[6px] bg-primary px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                Kickoff {kickoff} IST
              </span>
            </div>

            <h3 className="mt-3 font-subheading text-lg font-extrabold leading-snug text-heading">
              Supporter gates open 60 minutes before kickoff at {venue}.
            </h3>
            <p className="mt-2 font-body text-xs leading-relaxed text-text">
              Arrive early via South Gate for supporter check-in, pitchside warm-ups, and verified
              starting XI announcements.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-gradient-to-b from-section to-section/30 px-2 py-2.5 text-center">
                <p className="font-sports text-2xl leading-none tracking-wide text-primary tabular-nums">
                  15:30
                </p>
                <p className="mt-1 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-heading">
                  Gates Open
                </p>
              </div>
              <div className="rounded-lg bg-gradient-to-b from-section to-section/30 px-2 py-2.5 text-center">
                <p className="font-sports text-2xl leading-none tracking-wide text-heading tabular-nums">
                  15:50
                </p>
                <p className="mt-1 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-heading">
                  Warm-Up
                </p>
              </div>
              <div className="rounded-lg bg-gradient-to-b from-section to-section/30 px-2 py-2.5 text-center">
                <p className="font-sports text-2xl leading-none tracking-wide text-primary tabular-nums">
                  16:05
                </p>
                <p className="mt-1 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-heading">
                  Lineups
                </p>
              </div>
              <div className="col-span-3 flex items-center justify-between gap-3 rounded-lg bg-gradient-to-b from-section to-section/30 px-3 py-2.5 text-left">
                <span className="shrink-0 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text">
                  Entry Gate
                </span>
                <p className="text-right font-subheading text-[11px] font-bold leading-snug text-heading">
                  South Gate • {venue}
                </p>
              </div>
            </div>
          </RevealBlock>

          {/* Card 3: Fade-Up Gradient Interactive Matchday Protocol Card */}
          <RevealBlock
            delay={0.12}
            className="mx-auto w-full rounded-xl bg-gradient-to-b from-background via-background/90 to-transparent p-4 text-heading"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Matchday Dossier
              </p>
              {activeItem ? (
                <span className="shrink-0 rounded-[6px] bg-section px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading">
                  Briefing {activeItem.step}
                </span>
              ) : null}
            </div>

            <div
              role="tablist"
              aria-label="Mobile matchday fixture protocols"
              className="mt-3 grid grid-cols-2 gap-2"
            >
              {items.map((item, idx) => {
                const isSelected = idx === activeTabIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabIdx(idx)}
                    className={cn(
                      "flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left font-subheading text-[11px] font-bold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                      isSelected
                        ? "bg-primary text-on-primary"
                        : "bg-gradient-to-b from-section to-section/40 text-heading",
                    )}
                  >
                    <span className="shrink-0 tabular-nums opacity-75">{item.step}</span>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {activeItem ? (
              <div
                role="tabpanel"
                className="mt-3 rounded-lg bg-gradient-to-b from-section to-section/25 p-3.5"
              >
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  {activeItem.label}
                </p>
                <h3 className="mt-1 font-heading text-lg font-extrabold leading-snug text-heading">
                  {activeItem.value}
                </h3>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-text">
                  {activeItem.detail}
                </p>
              </div>
            ) : null}
          </RevealBlock>
        </div>
      </div>

      {/* Desktop Only (md+): Untouched Corporate Executive Section */}
      <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] md:block">
        {/* Top Executive Header */}
        <RevealBlock className="flex flex-col justify-between gap-8 border-b border-divider pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
              / Next Match Briefing
            </p>
            <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              <span className="text-heading">Next Match </span>
              <span className="text-focus-ring">Fixture.</span>
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {nextSection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <CalendarPlus size={14} aria-hidden="true" />
              <span>Add to Calendar</span>
            </button>
          </div>
        </RevealBlock>

        {/* Sleek Corporate Executive Matchup Strip */}
        <RevealBlock delay={0.04} className="border-b border-divider py-8 sm:py-10">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-10">
            {/* Home Club */}
            <div className="flex flex-col items-center gap-3 text-center md:flex-row md:justify-end md:gap-4 md:text-right">
              <div className="order-2 min-w-0 md:order-1">
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                  Home Side
                </p>
                <p className="mt-1 font-heading text-xl font-extrabold tracking-tight text-heading sm:text-2xl">
                  United Thamizhagam FC
                </p>
              </div>
              <div className="relative order-1 h-14 w-14 shrink-0 md:order-2 sm:h-16 sm:w-16">
                <Image
                  src="/images/united-crest.png"
                  alt="United Thamizhagam FC"
                  fill
                  unoptimized
                  sizes="64px"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Center Kickoff & Matchday Block */}
            <div className="flex flex-col items-center border-y border-divider py-4 text-center md:border-x md:border-y-0 md:px-10 md:py-0">
              <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                {competition}
              </span>
              <p className="mt-1 font-heading text-4xl font-extrabold leading-none tracking-tight text-heading tabular-nums sm:text-5xl">
                {kickoff} <span className="text-lg font-bold text-focus-ring">IST</span>
              </p>
              <p className="mt-2 font-body text-xs font-medium text-text">
                {matchDate} • {venue}
              </p>
            </div>

            {/* Opponent Club */}
            <div className="flex flex-col items-center gap-3 text-center md:flex-row md:gap-4 md:text-left">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-divider bg-section font-subheading text-xs font-extrabold uppercase tracking-wider text-heading sm:h-16 sm:w-16">
                MRFC
              </div>
              <div className="min-w-0">
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                  Visiting Side
                </p>
                <p className="mt-1 font-heading text-xl font-extrabold tracking-tight text-heading sm:text-2xl">
                  {opponentName}
                </p>
              </div>
            </div>
          </div>
        </RevealBlock>

        {/* Bottom 2-Column Split: Gate Spec Ledger + Tabbed Operational Dossier */}
        <RevealBlock
          delay={0.08}
          className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Hairline Operational Specs Ledger */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pb-3">
              <p className="font-accent text-xl italic text-heading sm:text-2xl">
                / Gate &amp; Stadium Schedule
              </p>
              <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                {statusLabel}
              </span>
            </div>

            <dl className="divide-y divide-divider border-t border-b border-divider">
              {operationalSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                >
                  <dt className="shrink-0 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-text">
                    {spec.label}
                  </dt>
                  <dd className="text-right font-body font-semibold text-heading tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Interactive Corporate Protocol Tabs */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-divider pb-3">
              <p className="font-accent text-xl italic text-heading sm:text-2xl">
                / Matchday Protocol &amp; Dossier
              </p>
              <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                {upcomingChecklist.fixtureBadge}
              </span>
            </div>

            {/* Horizontal Underline Tab Navigation */}
            <div
              role="tablist"
              aria-label="Matchday fixture protocols"
              className="mt-5 flex flex-wrap gap-2 border-b border-divider pb-4"
            >
              {items.map((item, idx) => {
                const isSelected = idx === activeTabIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabIdx(idx)}
                    className={cn(
                      "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                      isSelected
                        ? "bg-primary text-on-primary"
                        : "bg-section text-text hover:text-maroon",
                    )}
                  >
                    <span className="tabular-nums opacity-75">{item.step}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Protocol Content View */}
            {activeItem ? (
              <div role="tabpanel" className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-focus-ring">
                    Briefing {activeItem.step} • {activeItem.label}
                  </span>
                  <span className="rounded-[6px] bg-section px-3 py-1 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading">
                    {activeItem.value}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-heading sm:text-3xl">
                  {activeItem.label}: {activeItem.value}
                </h3>

                <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
                  {activeItem.detail}
                </p>

                {/* Subtle Summary Quick-Links Strip of All 4 Steps */}
                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-divider pt-5 sm:grid-cols-4">
                  {items.map((item, idx) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveTabIdx(idx)}
                      className={cn(
                        "min-h-[44px] cursor-pointer py-1.5 text-left transition-opacity focus-visible:outline-2 focus-visible:outline-focus-ring",
                        idx === activeTabIdx ? "opacity-100" : "opacity-55 hover:opacity-100",
                      )}
                    >
                      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring tabular-nums">
                        {item.step}
                      </p>
                      <p className="mt-0.5 truncate font-subheading text-xs font-bold text-heading">
                        {item.value}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
