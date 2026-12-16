"use client";

import { CalendarPlus, X } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { ROUTES } from "@/constants";
import { SHARED_MATCHES } from "@/data/matches";
import { cn } from "@/lib/utils";

function ClubEmblem({ logo, name, short, sizeClass = "h-12 w-12 sm:h-14 sm:w-14" }) {
  if (logo) {
    return (
      <div className={cn("relative flex items-center justify-center", sizeClass)}>
        <Image src={logo} alt={name} fill unoptimized sizes="72px" className="object-contain" />
      </div>
    );
  }

  return (
    <div
      aria-label={name}
      className={cn(
        "flex items-center justify-center rounded-full border border-divider bg-section font-subheading text-xs font-extrabold uppercase tracking-wider text-heading",
        sizeClass,
      )}
    >
      {short ?? name?.slice(0, 3) ?? "FC"}
    </div>
  );
}

function getOutcome(match) {
  if (match.status !== "completed") return "scheduled";
  const gf = Number(match.goalsFor ?? 0);
  const ga = Number(match.goalsAgainst ?? 0);
  if (gf > ga) return "won";
  if (gf < ga) return "lost";
  return "drawn";
}

function MatchFeatureCard({ match, onSelect }) {
  const handleCardKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(match);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(match)}
      onKeyDown={handleCardKeyDown}
      aria-label={`Open full match details for ${match.homeTeam} vs ${match.opponent}`}
      className="group cursor-pointer overflow-hidden rounded-2xl border-0 bg-gradient-to-b from-background via-background/95 to-background/60 text-heading shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:from-section/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      <div className="px-2 py-2.5 sm:px-6 sm:py-7">
        <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-text sm:text-[10px] sm:tracking-[0.14em]">
          <span className="font-subheading text-focus-ring transition-colors group-hover:text-maroon">
            {match.date ?? "TBD"}
          </span>
          <span className="font-subheading">MD {String(match.matchday).padStart(2, "0")}</span>
        </div>

        {/* Mobile Compact Stack (< sm) for 3-Column Side-by-Side Readability */}
        <div className="mt-2.5 flex flex-col items-center text-center sm:hidden">
          <div className="flex w-full items-center justify-center gap-1.5">
            <ClubEmblem
              logo={match.homeLogo ?? "/images/united-crest.png"}
              name={match.homeTeam}
              short={match.homeShort ?? "UTFC"}
              sizeClass="h-6 w-6 shrink-0 text-[8px]"
            />
            <span className="font-subheading text-[8px] font-bold uppercase text-muted">vs</span>
            <ClubEmblem
              logo={match.opponentLogo}
              name={match.opponent}
              short={match.opponentShort ?? "MRFC"}
              sizeClass="h-6 w-6 shrink-0 text-[8px]"
            />
          </div>

          <p className="mt-2 font-heading text-sm font-extrabold leading-none tracking-tight text-heading tabular-nums">
            {match.status === "completed"
              ? `${match.goalsFor} : ${match.goalsAgainst}`
              : (match.kickoff ?? "TBD")}
          </p>
          <span className="mt-0.5 font-subheading text-[8px] font-bold uppercase tracking-[0.08em] text-focus-ring">
            {match.status === "completed" ? (match.timing ?? "FT") : "IST"}
          </span>
          <p className="mt-1.5 w-full truncate font-subheading text-[9px] font-bold leading-tight text-heading">
            {match.homeShort ?? "UTFC"} • {match.opponentShort ?? "OPP"}
          </p>
        </div>

        {/* Desktop & Tablet 3-Column Row (sm+) */}
        <div className="mt-5 hidden grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:grid">
          <div className="flex min-w-0 flex-col items-center text-center">
            <ClubEmblem
              logo={match.homeLogo ?? "/images/united-crest.png"}
              name={match.homeTeam}
              short={match.homeShort ?? "UTFC"}
              sizeClass="h-14 w-14"
            />
            <p className="mt-2.5 line-clamp-2 w-full break-words font-subheading text-xs font-bold leading-tight text-heading">
              {match.homeTeam}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center px-1 text-center">
            {match.status === "completed" ? (
              <>
                <p className="font-heading text-[2.15rem] font-extrabold leading-none tracking-tight text-heading tabular-nums">
                  {match.goalsFor} : {match.goalsAgainst}
                </p>
                <span className="mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text">
                  {match.timing ?? "FT"}
                </span>
              </>
            ) : (
              <>
                <p className="font-heading text-3xl font-extrabold leading-none tracking-tight text-heading tabular-nums">
                  {match.kickoff ?? "TBD"}
                </p>
                <span className="mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                  IST
                </span>
              </>
            )}
          </div>

          <div className="flex min-w-0 flex-col items-center text-center">
            <ClubEmblem
              logo={match.opponentLogo}
              name={match.opponent}
              short={match.opponentShort ?? "MRFC"}
              sizeClass="h-14 w-14"
            />
            <p className="mt-2.5 line-clamp-2 w-full break-words font-subheading text-xs font-bold leading-tight text-heading">
              {match.opponent}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function EmptyOutcomeCard({ title, detail }) {
  return (
    <div className="overflow-hidden rounded-2xl border-0 bg-gradient-to-b from-background/90 via-background/70 to-transparent text-heading shadow-none">
      <div className="px-2 py-3 text-center sm:px-6 sm:py-7">
        <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-section sm:h-12 sm:w-12">
          <Image
            src="/images/united-crest.png"
            alt="United Thamizhagam FC"
            width={34}
            height={34}
            unoptimized
            className="h-5 w-5 object-contain opacity-65 sm:h-[34px] sm:w-[34px]"
          />
        </div>
        <p className="mt-2 font-subheading text-[11px] font-bold leading-tight text-heading sm:mt-3 sm:text-sm">
          {title}
        </p>
        <p className="mt-1 font-body text-[9px] leading-snug text-text sm:mt-1.5 sm:text-xs">
          {detail}
        </p>
        <p className="mt-2.5 font-subheading text-[8px] font-bold uppercase tracking-[0.06em] text-muted sm:mt-4 sm:text-[10px] sm:tracking-[0.14em]">
          Season 01 • DIVUP5 • 00 Matches
        </p>
      </div>
    </div>
  );
}

function buildIcsDateBlock(dateStr, timeStr = "16:30") {
  const parsed = new Date(dateStr);
  const year = Number.isNaN(parsed.getTime()) ? 2026 : parsed.getFullYear();
  const month = String(Number.isNaN(parsed.getTime()) ? 12 : parsed.getMonth() + 1).padStart(
    2,
    "0",
  );
  const day = String(Number.isNaN(parsed.getTime()) ? 20 : parsed.getDate()).padStart(2, "0");
  const [hhRaw, mmRaw] = String(timeStr).split(":");
  const hh = String(Number.parseInt(hhRaw, 10) || 16).padStart(2, "0");
  const mm = String(Number.parseInt(mmRaw, 10) || 0).padStart(2, "0");
  const endHh = String((Number.parseInt(hh, 10) + 2) % 24).padStart(2, "0");
  return {
    start: `${year}${month}${day}T${hh}${mm}00`,
    end: `${year}${month}${day}T${endHh}${mm}00`,
  };
}

function MatchDetailModal({ match, onClose }) {
  const isCompleted = match.status === "completed";
  const isOngoing = match.status === "live" || match.status === "ongoing";
  const isUpcoming = !isCompleted && !isOngoing;
  const outcome = getOutcome(match);
  const lineup = match.lineup ?? [];
  const squadCategory = match.squadCategory ?? "Team";

  const statusText = isCompleted
    ? outcome === "won"
      ? "Completed • Win"
      : outcome === "lost"
        ? "Completed • Loss"
        : `Completed • ${match.timing ?? "FT"}`
    : (match.statusLabel ?? `Upcoming • ${match.kickoff ?? "TBD"} IST`);

  const divupStandingValue = isCompleted
    ? `${match.positionFrom ?? "—"} → ${match.positionTo ?? "—"}`
    : `${match.expectedWinFrom ?? "—"} → ${match.expectedWinTo ?? "—"} (Expected if Win)`;

  const handleAddToCalendar = () => {
    const { start, end } = buildIcsDateBlock(match.date, match.kickoff ?? "16:30");
    const summaryTitle = isCompleted
      ? `${match.homeTeam} ${match.goalsFor}-${match.goalsAgainst} ${match.opponent}`
      : `${match.homeTeam} vs ${match.opponent}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//United Thamizhagam FC//Matchday Log//EN",
      "BEGIN:VEVENT",
      `UID:utfc-md-${match.matchday}@unitedfc.club`,
      "DTSTAMP:20261213T100000Z",
      `DTSTART;TZID=Asia/Kolkata:${start}`,
      `DTEND;TZID=Asia/Kolkata:${end}`,
      `SUMMARY:${summaryTitle} (${match.competition ?? "DIVUP5"})`,
      `LOCATION:${match.venue ?? "Chennai Grassroots Complex"}`,
      `DESCRIPTION:${statusText}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `utfc-matchday-${String(match.matchday).padStart(2, "0")}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-heading/25 p-2.5 backdrop-blur-[6px] sm:p-6 lg:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90svh] w-full max-w-[1140px] flex-col overflow-y-auto rounded-2xl border border-divider bg-background text-heading shadow-[0_24px_70px_rgba(34, 30, 30,0.22)] [scrollbar-width:none] lg:w-[75vw] [&::-webkit-scrollbar]:hidden"
      >
        {/* Sticky Top Modal Action Bar: Calendar (Upcoming Matches Only) + Close */}
        <div className="sticky top-0 z-20 flex items-center justify-end gap-1.5 border-b border-divider/40 bg-background/95 px-3 py-1.5 backdrop-blur-sm">
          {isUpcoming ? (
            <button
              type="button"
              onClick={handleAddToCalendar}
              aria-label="Add match to calendar"
              title="Add to Calendar"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <CalendarPlus size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close match details"
            title="Close"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <X size={22} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 p-4 sm:p-8 sm:pt-6">
          {/* Compact Scoreboard Strip */}
          <div className="rounded-xl bg-section/70 px-3 py-3.5 sm:px-8 sm:py-5">
            <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4">
              <div className="flex min-w-0 flex-col items-center text-center">
                <ClubEmblem
                  logo={match.homeLogo ?? "/images/united-crest.png"}
                  name={match.homeTeam}
                  short={match.homeShort ?? "UTFC"}
                  sizeClass="h-12 w-12 sm:h-16 sm:w-16"
                />
                <h3
                  id="match-modal-title"
                  className="mt-2 w-full break-words font-heading text-xs font-extrabold leading-tight text-heading sm:text-base"
                >
                  {match.homeTeam}
                </h3>
              </div>

              <div className="flex flex-col items-center text-center">
                {isCompleted ? (
                  <>
                    <p className="font-heading text-2xl font-extrabold leading-none tracking-tight text-heading tabular-nums sm:text-5xl">
                      {match.goalsFor} : {match.goalsAgainst}
                    </p>
                    <span className="mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                      {match.timing ?? "FT"}
                    </span>
                  </>
                ) : (
                  <>
                    <p className="font-heading text-xl font-extrabold leading-none tracking-tight text-heading tabular-nums sm:text-4xl">
                      {match.kickoff ?? "TBD"}
                    </p>
                    <span className="mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                      IST
                    </span>
                  </>
                )}
              </div>

              <div className="flex min-w-0 flex-col items-center text-center">
                <ClubEmblem
                  logo={match.opponentLogo}
                  name={match.opponent}
                  short={match.opponentShort ?? "MRFC"}
                  sizeClass="h-12 w-12 sm:h-16 sm:w-16"
                />
                <h3 className="mt-2 w-full break-words font-heading text-xs font-extrabold leading-tight text-heading sm:text-base">
                  {match.opponent}
                </h3>
              </div>
            </div>
          </div>

          {/* Essential Fixture Details Only: Date, Venue, Status & DIVUP Position */}
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg bg-section/65 px-3.5 py-2.5">
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-text">
                Date
              </dt>
              <dd className="mt-0.5 font-body text-xs font-semibold text-heading sm:text-sm">
                {match.date}
              </dd>
            </div>

            <div className="rounded-lg bg-section/65 px-3.5 py-2.5">
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-text">
                Venue
              </dt>
              <dd className="mt-0.5 font-body text-xs font-semibold text-heading sm:text-sm">
                {match.venue}
              </dd>
            </div>

            <div className="rounded-lg bg-section/65 px-3.5 py-2.5">
              <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-text">
                Status
              </dt>
              <dd className="mt-0.5 font-body text-xs font-semibold text-heading sm:text-sm">
                {statusText}
              </dd>
            </div>

            {match.isDivup ? (
              <div className="rounded-lg bg-section/65 px-3.5 py-2.5">
                <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-text">
                  {isCompleted ? "DIVUP Position" : "Expected if Win"}
                </dt>
                <dd className="mt-0.5 font-body text-xs font-semibold text-heading sm:text-sm">
                  {divupStandingValue}
                </dd>
              </div>
            ) : null}
          </dl>

          {/* Matchday Players Roster Table */}
          <div className="overflow-hidden rounded-xl border border-divider/70 bg-background">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-divider bg-section/50 px-4 py-2">
              <div className="flex items-center gap-2.5">
                <h4 className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-heading">
                  Players List
                </h4>
                <span className="rounded bg-background px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-focus-ring">
                  Squad: {squadCategory}
                </span>
              </div>
            </div>

            {/* Mobile Roster List (< 640px) */}
            <ul className="divide-y divide-divider/55 sm:hidden">
              {lineup.map((player) => {
                const goalsVal = isCompleted ? (player.goals ?? 0) : "-";
                const yellowVal = isCompleted ? (player.yellow ?? 0) : "-";
                const redVal = isCompleted ? (player.red ?? 0) : "-";
                return (
                  <li
                    key={player.id}
                    className="flex items-center justify-between gap-2.5 px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-baseline gap-2">
                      <span className="shrink-0 font-subheading text-[11px] font-bold tabular-nums text-focus-ring">
                        #{player.number}
                      </span>
                      <div className="min-w-0">
                        <p className="break-words font-body text-xs font-semibold text-heading">
                          {player.name}
                        </p>
                        <p className="font-body text-[11px] text-text">{player.role}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <div className="flex items-center gap-2 font-subheading text-[11px] tabular-nums text-heading">
                        <span title="Goals">
                          <span className="text-text">G </span>
                          <span className="font-semibold">{goalsVal}</span>
                        </span>
                        <span title="Yellow cards">
                          <span className="text-text">Y </span>
                          <span className="font-semibold">{yellowVal}</span>
                        </span>
                        <span title="Red cards">
                          <span className="text-text">R </span>
                          <span className="font-semibold">{redVal}</span>
                        </span>
                      </div>

                      <Link
                        href={`${ROUTES.SQUAD}/${player.id}`}
                        onClick={onClose}
                        className="inline-flex min-h-[44px] items-center font-subheading text-[10px] font-bold uppercase tracking-[0.1em] text-heading underline decoration-divider underline-offset-4 transition-colors hover:text-maroon hover:decoration-maroon"
                      >
                        More
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="hidden overflow-x-auto sm:block [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <table className="w-full min-w-0 text-left">
                <thead>
                  <tr className="border-b border-divider font-subheading text-[9px] font-bold uppercase tracking-[0.14em] text-text">
                    <th className="py-1.5 pl-4 pr-2">#</th>
                    <th className="px-2 py-1.5">Player</th>
                    <th className="px-2 py-1.5">Role</th>
                    <th className="px-2 py-1.5 text-center">Goals</th>
                    <th className="px-2 py-1.5 text-center">Yellow</th>
                    <th className="px-2 py-1.5 text-center">Red</th>
                    <th className="py-1.5 pl-2 pr-4 text-right">Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-divider/55 font-body text-xs">
                  {lineup.map((player) => (
                    <tr key={player.id} className="transition-colors hover:bg-section/60">
                      <td className="py-1.5 pl-4 pr-2 font-subheading text-[11px] font-bold tabular-nums text-focus-ring">
                        #{player.number}
                      </td>
                      <td className="px-2 py-1.5 font-semibold text-heading">{player.name}</td>
                      <td className="px-2 py-1.5 text-text">{player.role}</td>
                      <td className="px-2 py-1.5 text-center font-semibold tabular-nums text-heading">
                        {isCompleted ? (player.goals ?? 0) : "-"}
                      </td>
                      <td className="px-2 py-1.5 text-center font-semibold tabular-nums text-heading">
                        {isCompleted ? (player.yellow ?? 0) : "-"}
                      </td>
                      <td className="px-2 py-1.5 text-center font-semibold tabular-nums text-heading">
                        {isCompleted ? (player.red ?? 0) : "-"}
                      </td>
                      <td className="py-1.5 pl-2 pr-4 text-right">
                        <Link
                          href={`${ROUTES.SQUAD}/${player.id}`}
                          onClick={onClose}
                          className="font-subheading text-[10px] font-bold uppercase tracking-[0.1em] text-heading underline decoration-divider underline-offset-4 transition-colors hover:text-maroon hover:decoration-maroon"
                        >
                          More
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(modalContent, document.body);
}

export function MatchColumnsSection() {
  const [selectedMatch, setSelectedMatch] = useState(null);
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "start 36%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.5,
  });
  const titleScale = useTransform(smoothProgress, [0, 0.78, 1], [0.08, 1, 1]);

  const lostMatches = SHARED_MATCHES.filter((m) => getOutcome(m) === "lost");
  const allMatches = SHARED_MATCHES;
  const wonMatches = SHARED_MATCHES.filter((m) => getOutcome(m) === "won");

  const columns = [
    {
      id: "lost",
      heading: "Lost Match",
      count: lostMatches.length,
      items: lostMatches,
      emptyTitle: "0 Losses Recorded",
      emptyDetail: "United Thamizhagam FC remains unbeaten across opening DIVUP5 fixtures.",
    },
    {
      id: "matches",
      heading: "Matches",
      count: allMatches.length,
      items: allMatches,
      emptyTitle: "No Fixtures Logged",
      emptyDetail: "Matchday fixtures populate here directly from the club schedule.",
    },
    {
      id: "won",
      heading: "Won",
      count: wonMatches.length,
      items: wonMatches,
      emptyTitle: "0 Wins Recorded",
      emptyDetail: "Victories will appear here once completed results are confirmed.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="match-breakdown"
      className="scroll-mt-24 overflow-hidden bg-section py-20 text-heading md:py-28"
    >
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-3 sm:px-[var(--editorial-padding-x)]">
        {/* Top Centered Zooming Section Title: WAR LOG (Tiny Initial -> Edge-to-Edge Full Width) */}
        <div className="mb-12 flex w-full items-center justify-center overflow-hidden text-center md:mb-16">
          <motion.h2
            style={{
              fontSize: "clamp(2.75rem, 16vw, 17.5rem)",
              ...(reduceMotion ? {} : { scale: titleScale }),
            }}
            className="w-full origin-center select-none whitespace-nowrap text-center font-heading font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-heading"
          >
            WAR LOG
          </motion.h2>
        </div>

        <RevealBlock className="grid grid-cols-3 items-start gap-2 sm:gap-5 lg:gap-8">
          {columns.map((column) => (
            <div key={column.id} className="min-w-0 space-y-3 sm:space-y-5">
              {/* Vertical Column Heading */}
              <div className="flex items-baseline justify-between gap-1 border-b border-divider pb-2 sm:pb-3">
                <h3 className="font-heading text-xs font-extrabold leading-tight tracking-tight text-heading sm:text-2xl lg:text-3xl">
                  {column.heading}
                </h3>
                <span
                  className={cn(
                    "shrink-0 font-subheading text-[10px] font-bold uppercase tracking-[0.08em] tabular-nums sm:text-xs sm:tracking-[0.16em]",
                    column.count > 0 ? "text-focus-ring" : "text-muted",
                  )}
                >
                  {String(column.count).padStart(2, "0")}
                </span>
              </div>

              {/* Clean Match Cards Stack */}
              <div className="space-y-2.5 sm:space-y-5">
                {column.items.length > 0 ? (
                  column.items.map((match) => (
                    <MatchFeatureCard
                      key={`${column.id}-${match.matchday}`}
                      match={match}
                      onSelect={setSelectedMatch}
                    />
                  ))
                ) : (
                  <EmptyOutcomeCard title={column.emptyTitle} detail={column.emptyDetail} />
                )}
              </div>
            </div>
          ))}
        </RevealBlock>
      </div>

      {/* Narrow Grey Match Detail Modal Above Top/Bottom Bars with Blurred View Behind */}
      {selectedMatch ? (
        <MatchDetailModal match={selectedMatch} onClose={() => setSelectedMatch(null)} />
      ) : null}
    </section>
  );
}
