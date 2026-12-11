import Image from "next/image";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { EDITORIAL_THEMES, getEditorialTheme } from "@/constants/editorialPalette";
import { MATCHES_PAGE_DATA } from "@/data/matches";
import { cn } from "@/lib/utils";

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
    <div className={`rounded-[6px] ${cardSurface} p-6 sm:p-8`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-subheading text-xl font-bold text-heading sm:text-2xl">{title}</h3>
        <span
          className={`rounded-[6px] ${rowSurface} px-2.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text`}
        >
          {badge}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_4.5rem_4.5rem] gap-3 px-4 py-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
        <span>{columns[0]}</span>
        <span className="text-right">{columns[1]}</span>
        <span className="text-right">{columns[2]}</span>
      </div>

      {rows.length > 0 ? (
        <ul className="mt-2 space-y-2.5">
          {rows.map((entry) => (
            <li
              key={entry.player}
              className={`grid grid-cols-[1fr_4.5rem_4.5rem] items-center gap-3 rounded-[6px] ${rowSurface} px-4 py-3 font-body text-sm text-heading`}
            >
              <span className="font-semibold">{entry.player}</span>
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

function FixtureCard({
  tag,
  competition,
  homeTeam,
  awayTeam,
  centerValue,
  centerToneClass,
  details,
  cardSurface = "bg-background",
  tileSurface = "bg-section",
}) {
  return (
    <article
      className={`rounded-[6px] ${cardSurface} p-6 shadow-[0_10px_28px_rgba(34,30,30,0.05)] sm:p-8`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-primary">
          {tag}
        </p>
        <span
          className={`rounded-[6px] ${tileSurface} px-2.5 py-1 font-subheading text-[11px] font-semibold uppercase tracking-[0.14em] text-text`}
        >
          {competition}
        </span>
      </div>

      <div
        className={`mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-[6px] ${tileSurface} p-5 sm:p-6`}
      >
        <div>
          <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
            Home
          </p>
          <h3 className="mt-1 font-subheading text-lg font-extrabold leading-tight text-heading sm:text-xl">
            {homeTeam}
          </h3>
        </div>

        <span
          className={`px-2 font-sports text-5xl leading-none tracking-wider tabular-nums sm:text-6xl ${centerToneClass}`}
        >
          {centerValue}
        </span>

        <div className="text-right">
          <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
            Away
          </p>
          <h3 className="mt-1 font-subheading text-lg font-extrabold leading-tight text-heading sm:text-xl">
            {awayTeam}
          </h3>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {details.map((item) => (
          <div key={item.label} className={`rounded-[6px] ${tileSurface} p-4`}>
            <dt className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              {item.label}
            </dt>
            <dd className="mt-1.5 font-body text-sm font-medium text-heading">{item.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export default function MatchesPage() {
  const { hero, stats, matchTimeline, matchdayNotes, fixtures, upcomingChecklist } =
    MATCHES_PAGE_DATA;
  const { pastGame, nextGame, pastSection, nextSection } = fixtures;
  const { splitScore } = hero;

  const pastGameDetails = [
    { label: "Date", value: pastGame ? pastGame.date : "—" },
    { label: "Venue", value: pastGame ? pastGame.venue : "—" },
    { label: "Goal Scorers", value: pastGame ? pastGame.scorersSummary : "—" },
    { label: "Cards", value: pastGame ? pastGame.cardsSummary : "—" },
  ];

  const nextGameDetails = [
    { label: "Date", value: nextGame ? nextGame.date : "To be announced" },
    { label: "Venue", value: nextGame ? nextGame.venue : "To be confirmed" },
    {
      label: "Competition",
      value: nextGame ? nextGame.competition : "Pre-season / DIVUP5 Opener",
    },
    { label: "Status", value: nextGame ? nextGame.status : "Pending fixture confirmation" },
  ];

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
            hideWord
            backgroundNumberAriaLabel={hero.scoreAriaLabel}
            wordClassName="text-text/80"
          />
        }
        secondSection={
          <div className="relative bg-background">
            {/* Section 2: Dedicated Past Match Result Section */}
            <section
              id="past-match"
              className="relative overflow-hidden scroll-mt-24 bg-section py-20 md:py-28"
            >
              <div className="pointer-events-none absolute inset-0 select-none" aria-hidden="true">
                <Image
                  src="/images/matches-lineup-bg.jpg"
                  alt=""
                  fill
                  unoptimized
                  sizes="100vw"
                  className="object-cover object-[50%_48%] opacity-58"
                />
                <div className="absolute inset-0 bg-linear-to-b from-section/74 via-section/18 to-section/84" />
              </div>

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

                  <span className="inline-flex self-start rounded-[6px] bg-[#350008] px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-[#FBF7F6] lg:self-end">
                    {pastSection.badge}
                  </span>
                </RevealBlock>

                <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  <RevealBlock delay={0.05} className="lg:col-span-7">
                    <FixtureCard
                      tag="Past Game"
                      competition={pastGame ? pastGame.competition : "Pre-Matchday State"}
                      homeTeam="United Thamizhagam FC"
                      awayTeam={pastGame ? pastGame.opponent : "—"}
                      centerValue={pastGame ? pastGame.score : "— : —"}
                      centerToneClass="text-primary"
                      details={pastGameDetails}
                      cardSurface="bg-background"
                      tileSurface="bg-[#E8D6C5]/60"
                    />
                  </RevealBlock>

                  <RevealBlock
                    delay={0.09}
                    className="rounded-[6px] bg-background p-6 shadow-[0_10px_28px_rgba(34,30,30,0.05)] sm:p-8 lg:col-span-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-[#7A1725]">
                        Opening Day Outcome
                      </p>
                      <span className="rounded-[6px] bg-[#7A1725] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-[#FBF7F6]">
                        +3 League Pts
                      </span>
                    </div>

                    <h3 className="mt-4 font-subheading text-2xl font-extrabold leading-snug text-heading">
                      Home win sealed in the 78th minute at Chennai Grassroots Complex.
                    </h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-text">
                      Vikramaditya S. opened the scoring before Madras Sporting Club equalized after
                      halftime, with Roshan Dev curling home the decisive match-winner late in the
                      second half.
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      <div className="rounded-[6px] bg-[#E8D6C5] p-4 text-center">
                        <p className="font-sports text-3xl leading-none tracking-wide text-[#350008] tabular-nums sm:text-4xl">
                          {pastGame ? pastGame.goalsFor : "—"}
                        </p>
                        <p className="mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-[#7A1725]">
                          Goals For
                        </p>
                      </div>
                      <div className="rounded-[6px] bg-[#DED9D3] p-4 text-center">
                        <p className="font-sports text-3xl leading-none tracking-wide text-[#A64B50] tabular-nums sm:text-4xl">
                          {pastGame ? pastGame.goalsAgainst : "—"}
                        </p>
                        <p className="mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-[#111113]">
                          Conceded
                        </p>
                      </div>
                      <div className="rounded-[6px] bg-[#D6B58C] p-4 text-center">
                        <p className="font-sports text-3xl leading-none tracking-wide text-[#111113] tabular-nums sm:text-4xl">
                          +1
                        </p>
                        <p className="mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-[#350008]">
                          Goal Diff
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-[6px] bg-[#E8D6C5]/75 p-4">
                      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A1725]">
                        Verified Scoring Sequence
                      </p>
                      <p className="mt-1.5 font-body text-xs font-semibold text-heading sm:text-sm">
                        {pastGame ? pastGame.scorersSummary : "Awaiting fixture result"}
                      </p>
                    </div>
                  </RevealBlock>
                </div>
              </div>
            </section>

            {/* Section 3: Matchday Stats — Asymmetric 12-Column Card Grid */}
            <section id="match-stats" className="scroll-mt-24 bg-[#DED9D3] py-20 md:py-28">
              <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-16">
                {/* Left Column: Header + 3 Summary Stat Cards */}
                <RevealBlock className="lg:col-span-5">
                  <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#350008]">
                    {stats.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                    {stats.title}
                  </h2>
                  <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                    {stats.emptyStatus}
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {stats.summaryFields.map((field, index) => {
                      const theme = getEditorialTheme(index);
                      return (
                        <div key={field.key} className="rounded-[6px] bg-background p-5 sm:p-6">
                          <p
                            className={cn(
                              "font-sports text-5xl leading-none tracking-wide tabular-nums sm:text-6xl",
                              theme.accentText,
                            )}
                          >
                            {formatStatValue(stats.totals[field.key])}
                          </p>
                          <p className="mt-3 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading">
                            {field.label}
                          </p>
                        </div>
                      );
                    })}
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
                    cardSurface="bg-background"
                    rowSurface="bg-[#E8D6C5]/60"
                    renderRowValues={(entry) => (
                      <>
                        <span className="text-right font-sports text-xl tracking-wide text-[#A64B50] tabular-nums">
                          {entry.matches}
                        </span>
                        <span className="text-right font-sports text-xl tracking-wide text-[#350008] tabular-nums">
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
                    cardSurface="bg-background"
                    rowSurface="bg-[#DED9D3]/65"
                    renderRowValues={(entry) => (
                      <>
                        <span className="text-right font-sports text-xl tracking-wide text-[#7A1725] tabular-nums">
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

            {/* Section 4: Key Match Events & Tactical Breakdown */}
            <section id="match-breakdown" className="scroll-mt-24 bg-[#E8D6C5]/45 py-20 md:py-28">
              <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
                <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
                      {matchTimeline.eyebrow}
                    </p>
                    <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                      {matchTimeline.title}
                    </h2>
                    <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                      {matchTimeline.subtitle}
                    </p>
                  </div>

                  <span className="inline-flex self-start rounded-[6px] bg-[#111113] px-3.5 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-[#FBF7F6] lg:self-end">
                    {matchTimeline.matchTag}
                  </span>
                </RevealBlock>

                <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Left: Chronological Match Timeline Card */}
                  <RevealBlock
                    delay={0.05}
                    className="rounded-[6px] bg-background p-6 shadow-[0_10px_28px_rgba(34,30,30,0.05)] sm:p-8 lg:col-span-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-subheading text-xl font-bold text-heading sm:text-2xl">
                        Match Timeline
                      </h3>
                      <span className="rounded-[6px] bg-[#DED9D3] px-2.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-[#111113]">
                        {matchTimeline.events.length} Key Moments
                      </span>
                    </div>

                    <ol className="mt-6 space-y-3">
                      {matchTimeline.events.map((event) => {
                        const isClubGoal = event.type === "Goal" && event.team === "UTFC";
                        const isCaution = /card|yellow/i.test(event.type);
                        const eventTheme = isClubGoal
                          ? EDITORIAL_THEMES.wineRed
                          : isCaution
                            ? EDITORIAL_THEMES.antiqueGold
                            : event.type === "Goal"
                              ? EDITORIAL_THEMES.mutedRose
                              : EDITORIAL_THEMES.stoneGrey;

                        return (
                          <li
                            key={`${event.minute}-${event.title}`}
                            className={cn(
                              "grid grid-cols-[4rem_1fr] items-start gap-4 rounded-[6px] p-4 sm:grid-cols-[4.5rem_1fr] sm:p-5",
                              eventTheme.softBg,
                            )}
                          >
                            <div className="flex flex-col items-start gap-2">
                              <span
                                className={cn(
                                  "inline-flex w-full items-center justify-center rounded-[6px] px-2 py-1.5 font-sports text-2xl leading-none tracking-wide tabular-nums",
                                  isClubGoal ? eventTheme.solidBg : "bg-background text-heading",
                                )}
                              >
                                {event.minute}
                              </span>
                            </div>

                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={cn(
                                    "rounded-[6px] px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                                    eventTheme.softBadge,
                                  )}
                                >
                                  {event.type}
                                </span>
                                <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                                  {event.team}
                                </span>
                              </div>
                              <h4 className="mt-2 font-subheading text-base font-extrabold leading-snug text-heading sm:text-lg">
                                {event.title}
                              </h4>
                              <p className="mt-1.5 font-body text-sm leading-relaxed text-text">
                                {event.detail}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </RevealBlock>

                  {/* Right: Tactical Breakdown, Squad Discipline & Venue Notes Cards */}
                  <RevealBlock delay={0.1} className="space-y-5 lg:col-span-5">
                    <div className="rounded-[6px] bg-background p-6 shadow-[0_10px_28px_rgba(34,30,30,0.05)]">
                      <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-[#350008]">
                        {matchdayNotes.eyebrow}
                      </p>
                      <h3 className="mt-2 font-subheading text-2xl font-extrabold leading-tight text-heading sm:text-3xl">
                        {matchdayNotes.title}
                      </h3>
                      <p className="mt-2 font-body text-sm leading-relaxed text-text">
                        {matchdayNotes.subtitle}
                      </p>
                    </div>

                    {matchdayNotes.items.map((note, index) => {
                      const theme = getEditorialTheme(index);
                      return (
                        <article
                          key={note.code}
                          className="rounded-[6px] bg-background p-6 shadow-[0_10px_28px_rgba(34,30,30,0.05)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={cn(
                                "font-subheading text-[11px] font-bold uppercase tracking-[0.18em]",
                                theme.accentText,
                              )}
                            >
                              {note.code} • {note.category}
                            </span>
                            <span
                              className={cn(
                                "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                                theme.softBadge,
                              )}
                            >
                              {note.metric}
                            </span>
                          </div>

                          <h4 className="mt-3 font-subheading text-xl font-bold leading-snug text-heading">
                            {note.title}
                          </h4>
                          <p className="mt-2 font-body text-sm leading-relaxed text-text">
                            {note.detail}
                          </p>

                          <ul
                            className={cn(
                              "mt-4 space-y-2 rounded-[6px] p-4 font-body text-xs leading-relaxed text-heading sm:text-sm",
                              theme.softBg,
                            )}
                          >
                            {note.highlights.map((point) => (
                              <li key={point} className="flex items-start gap-2.5">
                                <span
                                  className={cn("font-bold", theme.accentText)}
                                  aria-hidden="true"
                                >
                                  +
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </article>
                      );
                    })}
                  </RevealBlock>
                </div>
              </div>
            </section>

            {/* Section 5: Dedicated Next Match Section */}
            <section
              id="next-match"
              className="scroll-mt-24 bg-[#F3EBE7] pt-20 pb-36 md:pt-28 md:pb-44"
            >
              <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
                <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
                      {nextSection.eyebrow}
                    </p>
                    <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                      {nextSection.title}
                    </h2>
                    <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                      {nextSection.subtitle}
                    </p>
                  </div>

                  <span className="inline-flex self-start rounded-[6px] bg-[#D6B58C] px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-[#111113] lg:self-end">
                    {nextSection.badge}
                  </span>
                </RevealBlock>

                {/* Featured Next Fixture Card + Matchday Access Briefing */}
                <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  <RevealBlock delay={0.05} className="lg:col-span-7">
                    <FixtureCard
                      tag="Next Game"
                      competition={nextGame ? nextGame.competition : "Post-Trials Schedule"}
                      homeTeam="United Thamizhagam FC"
                      awayTeam={nextGame ? nextGame.opponent : "TBD"}
                      centerValue={nextGame ? nextGame.kickoff : "TBD"}
                      centerToneClass="text-[#350008]"
                      details={nextGameDetails}
                      cardSurface="bg-background"
                      tileSurface="bg-[#DED9D3]/60"
                    />
                  </RevealBlock>

                  <RevealBlock
                    delay={0.09}
                    className="rounded-[6px] bg-background p-6 shadow-[0_10px_28px_rgba(34,30,30,0.05)] sm:p-8 lg:col-span-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-[#7A1725]">
                        {upcomingChecklist.eyebrow}
                      </p>
                      <span className="rounded-[6px] bg-[#111113] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-[#FBF7F6]">
                        Home Fixture
                      </span>
                    </div>

                    <h3 className="mt-4 font-subheading text-2xl font-extrabold leading-snug text-heading">
                      {upcomingChecklist.title}
                    </h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-text">
                      {upcomingChecklist.subtitle}
                    </p>

                    <dl className="mt-6 space-y-3">
                      <div className="flex items-center justify-between rounded-[6px] bg-[#E8D6C5] px-4 py-3">
                        <dt className="font-subheading text-xs font-bold uppercase tracking-[0.14em] text-[#350008]">
                          Gates Open
                        </dt>
                        <dd className="font-body text-sm font-semibold text-heading">15:30 IST</dd>
                      </div>
                      <div className="flex items-center justify-between rounded-[6px] bg-[#D6B58C]/65 px-4 py-3">
                        <dt className="font-subheading text-xs font-bold uppercase tracking-[0.14em] text-[#7A1725]">
                          Team Warm-Up
                        </dt>
                        <dd className="font-body text-sm font-semibold text-heading">15:50 IST</dd>
                      </div>
                      <div className="flex items-center justify-between rounded-[6px] bg-[#DED9D3] px-4 py-3">
                        <dt className="font-subheading text-xs font-bold uppercase tracking-[0.14em] text-[#111113]">
                          Entry Access
                        </dt>
                        <dd className="font-body text-sm font-semibold text-heading">South Gate</dd>
                      </div>
                    </dl>
                  </RevealBlock>
                </div>

                {/* 4-Column Structured Preparation & Checklist Cards */}
                <RevealBlock delay={0.12} className="mt-12">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {upcomingChecklist.items.map((item, index) => {
                      const theme = getEditorialTheme(index);
                      return (
                        <article
                          key={item.step}
                          className={cn(
                            "flex flex-col justify-between rounded-[6px] p-6",
                            theme.softBg,
                          )}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <span
                                className={cn(
                                  "font-sports text-3xl leading-none tracking-wider",
                                  theme.accentText,
                                )}
                              >
                                {item.step}
                              </span>
                              <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading">
                                {item.value}
                              </span>
                            </div>
                            <h3 className="mt-4 font-subheading text-lg font-extrabold leading-snug text-heading">
                              {item.label}
                            </h3>
                            <p className="mt-2 font-body text-sm leading-relaxed text-text">
                              {item.detail}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </RevealBlock>
              </div>
            </section>

            {/* Sticky Bottom Score Bar — Team Crests Vertically Centered Directly With Score Digits */}
            <div
              aria-label="Matchday live or last score bar"
              className="pointer-events-none sticky bottom-0 z-50 flex w-full items-end justify-center pt-7 pb-3"
              style={{
                background:
                  "linear-gradient(0deg, rgba(251, 247, 246, 0.99) 0%, rgba(251, 247, 246, 0.97) 68%, rgba(251, 247, 246, 0.72) 86%, transparent 100%)",
              }}
            >
              <div className="pointer-events-auto mx-auto inline-grid grid-cols-[auto_minmax(2.5rem,auto)_auto_minmax(2.5rem,auto)_auto] items-center gap-x-2 gap-y-1.5 text-center sm:gap-x-2.5">
                {/* Row 1 Left: Club Crest Centered Directly With Score Digit */}
                <div className="row-start-1 mr-2 flex items-center justify-center self-center sm:mr-3">
                  {splitScore.leftLogo ? (
                    <Image
                      src={splitScore.leftLogo}
                      alt={splitScore.leftLabel}
                      width={40}
                      height={40}
                      unoptimized
                      className="h-9 w-9 object-contain sm:h-10 sm:w-10"
                    />
                  ) : null}
                </div>

                {/* Row 1: Scores & Hyphen Compactly Grouped on Exact Center Baseline */}
                <span className="row-start-1 font-heading text-4xl font-extrabold leading-[0.86] tracking-tight text-primary tabular-nums sm:text-5xl">
                  {splitScore.leftScore}
                </span>
                <span className="row-start-1 font-heading text-2xl font-bold leading-[0.86] text-heading/55 sm:text-3xl">
                  -
                </span>
                <span className="row-start-1 font-heading text-4xl font-extrabold leading-[0.86] tracking-tight text-primary tabular-nums sm:text-5xl">
                  {splitScore.rightScore}
                </span>

                {/* Row 1 Right: Club Crest Centered Directly With Score Digit */}
                <div className="row-start-1 ml-2 flex items-center justify-center self-center sm:ml-3">
                  {splitScore.rightLogo ? (
                    <Image
                      src={splitScore.rightLogo}
                      alt={splitScore.rightLabel}
                      width={40}
                      height={40}
                      unoptimized
                      className="h-9 w-9 object-contain sm:h-10 sm:w-10"
                    />
                  ) : null}
                </div>

                {/* Row 2: Short Team Labels & Match Timing Aligned Under Scores */}
                <span className="col-start-2 row-start-2 font-subheading text-[10px] font-extrabold uppercase tracking-[0.16em] text-heading sm:text-[11px]">
                  {splitScore.leftShort}
                </span>
                <span className="col-start-3 row-start-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading/75">
                  {splitScore.timing}
                </span>
                <span className="col-start-4 row-start-2 font-subheading text-[10px] font-extrabold uppercase tracking-[0.16em] text-heading sm:text-[11px]">
                  {splitScore.rightShort}
                </span>
              </div>
            </div>
          </div>
        }
      />
    </main>
  );
}
