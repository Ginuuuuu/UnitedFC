import Image from "next/image";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { MatchColumnsSection } from "@/components/matches/MatchColumnsSection";
import { MatchStatsMobilePanel } from "@/components/matches/MatchStatsMobilePanel";
import { NextMatchCorporateSection } from "@/components/matches/NextMatchCorporateSection";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { PlayerCutoutCollage } from "@/components/ui/PlayerCutoutCollage";
import { MATCHES_PAGE_DATA } from "@/data/matches";

export const metadata = {
  title: "Matches",
  description:
    "United Thamizhagam FC past match result, matchday stats (goals scored, scorers, yellow and red cards), minute-by-minute events, tactical notes, and next match fixture display.",
};

function formatStatValue(value) {
  return value === null || value === undefined ? "—" : String(value);
}

function LedgerCard({
  title,
  badge,
  columns,
  rows,
  emptyMessage,
  renderRowValues,
  cardSurface = "bg-background",
  rowSurface = "bg-section",
}) {
  return (
    <div className={`rounded-[6px] ${cardSurface} p-4 sm:p-8`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-subheading text-xl font-bold text-heading sm:text-2xl">{title}</h3>
        <span
          className={`rounded-[6px] ${rowSurface} px-2.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text`}
        >
          {badge}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_4.25rem_3.5rem] gap-2 px-3 py-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.08em] text-primary sm:grid-cols-[1fr_4.5rem_4.5rem] sm:gap-3 sm:px-4 sm:tracking-[0.16em]">
        <span>{columns[0]}</span>
        <span className="text-right">{columns[1]}</span>
        <span className="text-right">{columns[2]}</span>
      </div>

      {rows.length > 0 ? (
        <ul className="mt-2 space-y-2.5">
          {rows.map((entry) => (
            <li
              key={entry.player}
              className={`grid grid-cols-[minmax(0,1fr)_4.25rem_3.5rem] items-center gap-2 rounded-[6px] ${rowSurface} px-3 py-2.5 font-body text-sm text-heading sm:grid-cols-[1fr_4.5rem_4.5rem] sm:gap-3 sm:px-4 sm:py-3`}
            >
              <span className="min-w-0 break-words font-semibold">{entry.player}</span>
              {renderRowValues(entry)}
            </li>
          ))}
        </ul>
      ) : (
        <p className={`mt-3 rounded-[6px] ${rowSurface} px-4 py-3 font-body text-sm text-text`}>
          {emptyMessage}
        </p>
      )}
    </div>
  );
}

function PastMatchScorecard({ pastGame, splitScore }) {
  const venue = pastGame?.venue ?? "Chennai Grassroots Complex";
  const competition = pastGame?.competition ?? "DIVUP5 • Matchday 01";
  const homeTeam = pastGame?.homeTeam ?? splitScore?.leftLabel ?? "United Thamizhagam FC";
  const awayTeam = pastGame?.opponent ?? splitScore?.rightLabel ?? "Madras Sporting Club";
  const homeLogo = pastGame?.homeLogo ?? splitScore?.leftLogo;
  const awayLogo = pastGame?.opponentLogo ?? splitScore?.rightLogo;
  const scoreDisplay = pastGame
    ? `${pastGame.goalsFor} - ${pastGame.goalsAgainst}`
    : `${splitScore?.leftScore ?? "—"} - ${splitScore?.rightScore ?? "—"}`;
  const timingDisplay = pastGame?.timing ?? splitScore?.timing ?? "FT";

  return (
    <article
      aria-label="Past match scorecard"
      className="mx-auto flex w-full flex-col justify-between rounded-2xl bg-background px-4 py-5 text-heading shadow-[0_20px_60px_rgba(34, 30, 30,0.08)] sm:min-h-[380px] sm:rounded-[20px] sm:px-12 sm:py-10 lg:w-3/4 lg:min-h-[430px] lg:px-16 lg:py-12"
    >
      <style>{`
        @keyframes matchLogoFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .match-logo-flow { animation: none !important; }
        }
      `}</style>

      {/* Top Center: Stadium / Venue & Matchweek */}
      <header className="text-center">
        <p className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-heading sm:text-base sm:tracking-[0.22em] lg:text-lg">
          {venue}
        </p>
        <p className="mt-1 font-body text-[11px] font-medium tracking-[0.06em] text-text sm:mt-2 sm:text-sm">
          {competition}
        </p>
      </header>

      {/* Center 3-Column Scoreboard with Flowing Team Logos */}
      <div className="my-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 py-2 sm:my-auto sm:gap-8 sm:py-6 lg:gap-12">
        {/* Left: Home Crest + Name + Home Label */}
        <div className="flex min-w-0 flex-col items-center text-center">
          <div className="match-logo-flow flex h-11 w-11 items-center justify-center rounded-full bg-section p-1.5 shadow-[0_12px_32px_rgba(34, 30, 30,0.08)] transition-transform duration-500 hover:scale-105 animate-[matchLogoFloat_6s_ease-in-out_infinite] sm:h-28 sm:w-28 sm:p-4 lg:h-36 lg:w-36">
            {homeLogo ? (
              <Image
                src={homeLogo}
                alt={homeTeam}
                width={140}
                height={140}
                unoptimized
                className="h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(34, 30, 30,0.12)]"
              />
            ) : null}
          </div>
          <h3 className="mt-2 w-full break-words font-subheading text-[11px] font-bold leading-tight text-heading sm:mt-4 sm:text-xl lg:text-2xl">
            {homeTeam}
          </h3>
          <p className="mt-0.5 font-body text-[10px] font-medium text-text sm:mt-1 sm:text-sm">
            Home
          </p>
        </div>

        {/* Center: Large Score + Match Minute/Status */}
        <div className="flex flex-col items-center justify-center px-1 text-center sm:px-6">
          <p className="font-heading text-3xl font-extrabold leading-none tracking-tight text-heading tabular-nums sm:text-7xl lg:text-8xl">
            {scoreDisplay}
          </p>
          <p className="mt-1.5 font-subheading text-[11px] font-semibold tracking-[0.12em] text-text sm:mt-4 sm:text-base lg:text-lg">
            {timingDisplay}
          </p>
        </div>

        {/* Right: Away Crest + Name + Away Label */}
        <div className="flex min-w-0 flex-col items-center text-center">
          <div className="match-logo-flow flex h-11 w-11 items-center justify-center rounded-full bg-section p-1.5 shadow-[0_12px_32px_rgba(34, 30, 30,0.08)] transition-transform duration-500 hover:scale-105 animate-[matchLogoFloat_6s_ease-in-out_infinite_1.2s] sm:h-28 sm:w-28 sm:p-4 lg:h-36 lg:w-36">
            {awayLogo ? (
              <Image
                src={awayLogo}
                alt={awayTeam}
                width={140}
                height={140}
                unoptimized
                className="h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(34, 30, 30,0.12)]"
              />
            ) : null}
          </div>
          <h3 className="mt-2 w-full break-words font-subheading text-[11px] font-bold leading-tight text-heading sm:mt-4 sm:text-xl lg:text-2xl">
            {awayTeam}
          </h3>
          <p className="mt-0.5 font-body text-[10px] font-medium text-text sm:mt-1 sm:text-sm">
            Away
          </p>
        </div>
      </div>

      {/* Bottom: Subtle Match Date & Scorers Summary */}
      <footer className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center font-body text-[11px] text-text sm:gap-x-6 sm:text-sm">
        <span>{pastGame?.date ?? "—"}</span>
        <span aria-hidden="true">&bull;</span>
        <span>{pastGame?.scorersSummary ?? "Awaiting fixture result"}</span>
      </footer>
    </article>
  );
}

export default function MatchesPage() {
  const { hero, stats, fixtures, upcomingChecklist } = MATCHES_PAGE_DATA;
  const { pastGame, nextGame, pastSection, nextSection } = fixtures;
  const { splitScore } = hero;

  return (
    <main className="overflow-x-clip bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <div className="relative bg-background">
            {/* Section 2: Dedicated Past Match Result Section */}
            <section
              id="past-match"
              className="relative overflow-hidden scroll-mt-24 bg-section py-20 text-heading md:py-28"
            >
              <PlayerCutoutCollage variant="flanks" />

              <div className="relative z-10 mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
                <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                      {pastSection.eyebrow}
                    </p>
                    <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                      {pastSection.title}
                    </h2>
                    <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                      {pastSection.subtitle}
                    </p>
                  </div>

                  <span className="inline-flex self-start rounded-[6px] bg-background px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-primary lg:self-end">
                    {pastSection.badge}
                  </span>
                </RevealBlock>

                <div className="mt-12 space-y-10">
                  <RevealBlock delay={0.05}>
                    <PastMatchScorecard pastGame={pastGame} splitScore={splitScore} />
                  </RevealBlock>

                  <RevealBlock
                    delay={0.09}
                    className="mx-auto w-full rounded-xl bg-gradient-to-b from-background via-background/90 to-transparent p-4 text-heading sm:rounded-[6px] sm:bg-none sm:bg-background sm:p-8 sm:shadow-[0_10px_28px_rgba(34, 30, 30,0.05)] lg:w-3/4"
                  >
                    <div className="flex items-center justify-between gap-2 sm:flex-wrap sm:gap-3">
                      <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs sm:tracking-[0.2em]">
                        Opening Day Outcome
                      </p>
                      <span className="shrink-0 rounded-[6px] bg-primary px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                        +3 League Pts
                      </span>
                    </div>

                    <h3 className="mt-3 font-subheading text-lg font-extrabold leading-snug text-heading sm:mt-4 sm:text-2xl">
                      Home win sealed in the 78th minute at Chennai Grassroots Complex.
                    </h3>
                    <p className="mt-2 font-body text-xs leading-relaxed text-text sm:mt-3 sm:text-sm">
                      Vikramaditya S. opened the scoring before Madras Sporting Club equalized after
                      halftime, with Roshan Dev curling home the decisive match-winner late in the
                      second half.
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-6 sm:grid-cols-4 sm:gap-3">
                      <div className="rounded-lg bg-gradient-to-b from-section to-section/30 px-2 py-2.5 text-center sm:rounded-[6px] sm:bg-none sm:bg-section sm:p-4">
                        <p className="font-sports text-2xl leading-none tracking-wide text-primary tabular-nums sm:text-4xl">
                          {pastGame ? pastGame.goalsFor : "—"}
                        </p>
                        <p className="mt-1 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-heading sm:mt-1.5 sm:text-[10px] sm:tracking-[0.14em]">
                          Goals For
                        </p>
                      </div>
                      <div className="rounded-lg bg-gradient-to-b from-section to-section/30 px-2 py-2.5 text-center sm:rounded-[6px] sm:bg-none sm:bg-section sm:p-4">
                        <p className="font-sports text-2xl leading-none tracking-wide text-heading tabular-nums sm:text-4xl">
                          {pastGame ? pastGame.goalsAgainst : "—"}
                        </p>
                        <p className="mt-1 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-heading sm:mt-1.5 sm:text-[10px] sm:tracking-[0.14em]">
                          Conceded
                        </p>
                      </div>
                      <div className="rounded-lg bg-gradient-to-b from-section to-section/30 px-2 py-2.5 text-center sm:rounded-[6px] sm:bg-none sm:bg-section sm:p-4">
                        <p className="font-sports text-2xl leading-none tracking-wide text-primary tabular-nums sm:text-4xl">
                          +1
                        </p>
                        <p className="mt-1 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-heading sm:mt-1.5 sm:text-[10px] sm:tracking-[0.14em]">
                          Goal Diff
                        </p>
                      </div>
                      <div className="col-span-3 flex items-center justify-between gap-3 rounded-lg bg-gradient-to-b from-section to-section/30 px-3 py-2.5 text-left sm:col-span-1 sm:block sm:rounded-[6px] sm:bg-none sm:bg-section sm:p-4 sm:text-center">
                        <span className="shrink-0 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text sm:hidden">
                          Cards
                        </span>
                        <p className="text-right font-subheading text-[11px] font-bold leading-snug text-heading sm:text-center sm:text-sm">
                          {pastGame ? pastGame.cardsSummary : "—"}
                        </p>
                        <p className="hidden font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text sm:mt-1.5 sm:block">
                          Cards
                        </p>
                      </div>
                    </div>
                  </RevealBlock>
                </div>
              </div>
            </section>

            {/* Section 3: Matchday Stats — Mobile Interactive Ledger + Desktop Asymmetric 12-Column Grid */}
            <section id="match-stats" className="scroll-mt-24 bg-background py-16 md:py-28">
              <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] md:hidden">
                <MatchStatsMobilePanel stats={stats} />
              </div>

              <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] md:grid lg:grid-cols-12 lg:gap-16">
                {/* Left Column: Header + 3 Summary Stat Cards */}
                <RevealBlock className="lg:col-span-5">
                  <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    {stats.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                    {stats.title}
                  </h2>
                  <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                    {stats.emptyStatus}
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-4">
                    {stats.summaryFields.map((field) => (
                      <div key={field.key} className="rounded-[6px] bg-surface p-3.5 sm:p-6">
                        <p className="font-sports text-3xl leading-none tracking-wide text-primary tabular-nums sm:text-6xl">
                          {formatStatValue(stats.totals[field.key])}
                        </p>
                        <p className="mt-2 font-subheading text-[10px] font-bold uppercase tracking-[0.1em] text-heading sm:mt-3 sm:text-[11px] sm:tracking-[0.14em]">
                          {field.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </RevealBlock>

                {/* Right Column: Scorers Card & Discipline Card */}
                <RevealBlock delay={0.08} className="space-y-6 lg:col-span-6 lg:col-start-7">
                  <LedgerCard
                    title="Scorers"
                    badge="Season Tallies"
                    columns={["Player", "Matches", "Goals"]}
                    rows={stats.scorers}
                    emptyMessage="No goal scorers recorded yet — awaits opening fixture after trials."
                    cardSurface="bg-surface"
                    rowSurface="bg-background"
                    renderRowValues={(entry) => (
                      <>
                        <span className="text-right font-sports text-xl tracking-wide text-text tabular-nums">
                          {entry.matches}
                        </span>
                        <span className="text-right font-sports text-xl tracking-wide text-primary tabular-nums">
                          {entry.goals}
                        </span>
                      </>
                    )}
                  />

                  <LedgerCard
                    title="Yellow & Red Cards"
                    badge="Discipline Log"
                    columns={["Player", "Yellow", "Red"]}
                    rows={stats.cards}
                    emptyMessage="No yellow or red cards recorded yet — awaits opening fixture after trials."
                    cardSurface="bg-surface"
                    rowSurface="bg-background"
                    renderRowValues={(entry) => (
                      <>
                        <span className="text-right font-sports text-xl tracking-wide text-heading tabular-nums">
                          {entry.yellow}
                        </span>
                        <span className="text-right font-sports text-xl tracking-wide text-primary tabular-nums">
                          {entry.red}
                        </span>
                      </>
                    )}
                  />
                </RevealBlock>
              </div>
            </section>

            {/* Section 4: Three-Column Matches Record (Lost | Matches | Won) */}
            <MatchColumnsSection />

            {/* Section 5: Corporate Styled Interactive Next Match Fixture */}
            <NextMatchCorporateSection
              nextGame={nextGame}
              nextSection={nextSection}
              upcomingChecklist={upcomingChecklist}
            />
          </div>
        }
      />
    </main>
  );
}
