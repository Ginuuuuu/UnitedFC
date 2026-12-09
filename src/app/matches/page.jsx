import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { MATCHES_PAGE_DATA } from "@/data/matches";

export const metadata = {
  title: "Matches",
  description:
    "United Thamizhagam FC matchday stats (goals scored, scorers, yellow and red cards), past-game summary, and next-game fixture display.",
};

function formatStatValue(value) {
  return value === null || value === undefined ? "—" : String(value);
}

export default function MatchesPage() {
  const { hero, stats, fixtures } = MATCHES_PAGE_DATA;
  const { pastGame, nextGame } = fixtures;
  const { splitScore } = hero;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
            splitScore={splitScore}
            scorePlacement="below"
            backgroundNumberAriaLabel={hero.scoreAriaLabel}
            wordClassName="text-text/80"
          />
        }
        secondSection={
          <div className="relative bg-surface">
            {/* Section 2: Matchday Stats — Balanced Density & Scannable Rhythm */}
            <section className="bg-section py-20 md:py-24">
              <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
                <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                      {stats.eyebrow}
                    </p>
                    <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                      {stats.title}
                    </h2>
                  </div>

                  <p className="font-body text-sm leading-relaxed text-text sm:text-base lg:col-span-5 lg:col-start-8">
                    {stats.emptyStatus}
                  </p>
                </RevealBlock>

                {/* Team Totals Strip */}
                <RevealBlock delay={0.05} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {stats.summaryFields.map((field) => (
                    <div key={field.key} className="bg-background/60 px-6 py-6">
                      <p className="font-sports text-5xl leading-none tracking-wide text-primary tabular-nums sm:text-6xl">
                        {formatStatValue(stats.totals[field.key])}
                      </p>
                      <p className="mt-3 font-body text-xs font-bold uppercase tracking-[0.16em] text-heading">
                        {field.label}
                      </p>
                    </div>
                  ))}
                </RevealBlock>

                {/* Scorers & Discipline Ledgers */}
                <RevealBlock
                  delay={0.1}
                  className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12"
                >
                  {/* Scorer Table */}
                  <div>
                    <div className="flex items-baseline justify-between gap-4 pb-3">
                      <h3 className="font-heading text-xl font-bold text-heading sm:text-2xl">
                        Scorers
                      </h3>
                      <span className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                        Season Tallies
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-[1fr_5rem_5rem] gap-4 px-4 py-2 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                      <span>Player</span>
                      <span className="text-right">Matches</span>
                      <span className="text-right">Goals</span>
                    </div>

                    {stats.scorers.length > 0 ? (
                      <ul className="mt-1 space-y-1.5">
                        {stats.scorers.map((entry, idx) => (
                          <li
                            key={entry.player}
                            className={`grid grid-cols-[1fr_5rem_5rem] items-baseline gap-4 px-4 py-3.5 font-body text-sm text-heading ${
                              idx % 2 === 0 ? "bg-background/65" : "bg-background/35"
                            }`}
                          >
                            <span className="font-semibold">{entry.player}</span>
                            <span className="text-right font-sports text-xl tracking-wide text-text tabular-nums">
                              {entry.matches}
                            </span>
                            <span className="text-right font-sports text-xl tracking-wide text-primary tabular-nums">
                              {entry.goals}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 bg-background/50 px-4 py-4 font-body text-sm text-text">
                        No goal scorers recorded yet — awaits opening fixture after trials.
                      </p>
                    )}
                  </div>

                  {/* Yellow / Red Cards Table */}
                  <div>
                    <div className="flex items-baseline justify-between gap-4 pb-3">
                      <h3 className="font-heading text-xl font-bold text-heading sm:text-2xl">
                        Yellow &amp; Red Cards
                      </h3>
                      <span className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                        Discipline Log
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-[1fr_5rem_5rem] gap-4 px-4 py-2 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                      <span>Player</span>
                      <span className="text-right">Yellow</span>
                      <span className="text-right">Red</span>
                    </div>

                    {stats.cards.length > 0 ? (
                      <ul className="mt-1 space-y-1.5">
                        {stats.cards.map((entry, idx) => (
                          <li
                            key={entry.player}
                            className={`grid grid-cols-[1fr_5rem_5rem] items-baseline gap-4 px-4 py-3.5 font-body text-sm text-heading ${
                              idx % 2 === 0 ? "bg-background/65" : "bg-background/35"
                            }`}
                          >
                            <span className="font-semibold">{entry.player}</span>
                            <span className="text-right font-sports text-xl tracking-wide text-heading tabular-nums">
                              {entry.yellow}
                            </span>
                            <span className="text-right font-sports text-xl tracking-wide text-primary tabular-nums">
                              {entry.red}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 bg-background/50 px-4 py-4 font-body text-sm text-text">
                        No yellow or red cards recorded yet — awaits opening fixture after trials.
                      </p>
                    )}
                  </div>
                </RevealBlock>
              </div>
            </section>

            {/* Section 3: Past-Game & Next-Game Display (Generous Bottom Clearance Above Sticky Bar) */}
            <section className="bg-surface pt-20 pb-28 md:pt-24 md:pb-32">
              <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
                <RevealBlock>
                  <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    {fixtures.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                    {fixtures.title}
                  </h2>
                </RevealBlock>

                <RevealBlock
                  delay={0.08}
                  className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10"
                >
                  {/* Past Game Display */}
                  <div className="bg-background/55 p-7 sm:p-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
                        Past Game
                      </p>
                      <span className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-text">
                        {pastGame ? pastGame.competition : "Pre-Matchday State"}
                      </span>
                    </div>

                    {/* Balanced 3-Column Scoreboard — Zero Cramping */}
                    <div className="mt-7 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                      <div>
                        <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                          Home
                        </p>
                        <h3 className="mt-1 font-heading text-lg font-extrabold leading-tight text-heading sm:text-xl">
                          United Thamizhagam FC
                        </h3>
                      </div>

                      <span className="px-2 font-sports text-5xl leading-none tracking-wider text-primary tabular-nums sm:text-6xl">
                        {pastGame ? pastGame.score : "— : —"}
                      </span>

                      <div className="text-right">
                        <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                          Away
                        </p>
                        <h3 className="mt-1 font-heading text-lg font-extrabold leading-tight text-heading sm:text-xl">
                          {pastGame ? pastGame.opponent : "—"}
                        </h3>
                      </div>
                    </div>

                    <dl className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                          Date
                        </dt>
                        <dd className="mt-1 font-body text-sm font-medium text-heading">
                          {pastGame ? pastGame.date : "—"}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                          Venue
                        </dt>
                        <dd className="mt-1 font-body text-sm font-medium text-heading">
                          {pastGame ? pastGame.venue : "—"}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                          Goal Scorers
                        </dt>
                        <dd className="mt-1 font-body text-sm font-medium text-heading">
                          {pastGame ? pastGame.scorersSummary : "—"}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                          Cards
                        </dt>
                        <dd className="mt-1 font-body text-sm font-medium text-heading">
                          {pastGame ? pastGame.cardsSummary : "—"}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Next Game Display */}
                  <div className="bg-background/80 p-7 sm:p-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
                        Next Game
                      </p>
                      <span className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-text">
                        {nextGame ? nextGame.competition : "Post-Trials Schedule"}
                      </span>
                    </div>

                    {/* Balanced 3-Column Fixture Header */}
                    <div className="mt-7 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                      <div>
                        <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                          Home
                        </p>
                        <h3 className="mt-1 font-heading text-lg font-extrabold leading-tight text-heading sm:text-xl">
                          United Thamizhagam FC
                        </h3>
                      </div>

                      <span className="px-2 font-sports text-5xl leading-none tracking-wider text-heading/70 tabular-nums sm:text-6xl">
                        {nextGame ? nextGame.kickoff : "TBD"}
                      </span>

                      <div className="text-right">
                        <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                          Away
                        </p>
                        <h3 className="mt-1 font-heading text-lg font-extrabold leading-tight text-heading sm:text-xl">
                          {nextGame ? nextGame.opponent : "TBD"}
                        </h3>
                      </div>
                    </div>

                    <dl className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                          Date
                        </dt>
                        <dd className="mt-1 font-body text-sm font-medium text-heading">
                          {nextGame ? nextGame.date : "To be announced"}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                          Venue
                        </dt>
                        <dd className="mt-1 font-body text-sm font-medium text-heading">
                          {nextGame ? nextGame.venue : "To be confirmed"}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                          Competition
                        </dt>
                        <dd className="mt-1 font-body text-sm font-medium text-heading">
                          {nextGame ? nextGame.competition : "Pre-season / DIVUP5 Opener"}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                          Status
                        </dt>
                        <dd className="mt-1 font-body text-sm font-medium text-heading">
                          {nextGame ? nextGame.status : "Pending fixture confirmation"}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </RevealBlock>
              </div>
            </section>

            {/* Sticky Bottom Score Bar — Full-Width Seamless Navbar-Style Gradient, Centered 20%-Width Content */}
            <div
              aria-label="Matchday live or last score bar"
              className="pointer-events-none sticky bottom-0 z-50 flex w-full items-end justify-center pt-10 pb-3"
              style={{
                background:
                  "linear-gradient(0deg, rgba(251, 247, 246, 0.96) 0%, rgba(251, 247, 246, 0.86) 38%, rgba(251, 247, 246, 0.52) 68%, rgba(251, 247, 246, 0.16) 86%, transparent 100%)",
              }}
            >
              <div className="pointer-events-auto mx-auto grid w-[220px] grid-cols-[1fr_auto_1fr] items-center gap-3 text-center sm:w-[20vw] sm:min-w-[240px]">
                {/* Home Score + Short Team Name Below */}
                <div className="flex flex-col items-center">
                  <span className="font-heading text-4xl font-extrabold leading-none tracking-tight text-primary tabular-nums sm:text-5xl">
                    {splitScore.leftScore}
                  </span>
                  <span className="mt-1 font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-heading sm:text-[11px]">
                    {splitScore.leftShort}
                  </span>
                </div>

                {/* Center Timing & Hyphen */}
                <div className="flex flex-col items-center justify-center">
                  <span className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-heading/75">
                    {splitScore.timing}
                  </span>
                  <span className="font-heading text-2xl font-bold leading-none text-heading/55">
                    -
                  </span>
                </div>

                {/* Away Score + Short Team Name Below */}
                <div className="flex flex-col items-center">
                  <span className="font-heading text-4xl font-extrabold leading-none tracking-tight text-primary tabular-nums sm:text-5xl">
                    {splitScore.rightScore}
                  </span>
                  <span className="mt-1 font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-heading sm:text-[11px]">
                    {splitScore.rightShort}
                  </span>
                </div>
              </div>
            </div>
          </div>
        }
      />
    </main>
  );
}
