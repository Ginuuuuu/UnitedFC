/**
 * Full-screen minimalist editorial hero for all non-Home pages.
 * Remains stationary while subsequent sections glide cleanly over it.
 */
function splitTeamNameTwoLines(name = "") {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return [name, ""];
  }
  if (words.length === 2) {
    return [words[0], words[1]];
  }
  return [words[0], words.slice(1).join(" ")];
}

export function EditorialPageHero({
  word,
  description = "",
  bullets = [],
  backgroundNumber = null,
  splitScore = null,
  scorePlacement = "behind",
  backgroundNumberAriaLabel = "",
  wordClassName = "text-text/80",
  hideWord = false,
  bottomCenterLabel = "",
  bottomCenterAriaLabel = "",
}) {
  const factor = word.length <= 5 ? word.length * 0.62 : word.length * 0.54;
  const displayWidthStyle = {
    fontSize: `clamp(3.75rem, calc(94vw / ${factor.toFixed(2)}), 22rem)`,
  };
  const [leftTeamLine1, leftTeamLine2] = splitTeamNameTwoLines(splitScore?.leftLabel);
  const [rightTeamLine1, rightTeamLine2] = splitTeamNameTwoLines(splitScore?.rightLabel);

  return (
    <section className="hero-original-typography flex h-[100svh] w-full flex-col overflow-hidden bg-background pt-[var(--navbar-height)]">
      <div className="mx-auto flex h-full w-full max-w-[var(--container-max)] flex-col justify-between px-[var(--section-padding-x)] pb-8 pt-4 sm:pb-10">
        {splitScore && scorePlacement === "below" ? (
          hideWord ? (
            <div className="relative flex flex-1 items-center justify-center overflow-hidden">
              <h1 className="sr-only">
                {word}
                {backgroundNumberAriaLabel ? ` — ${backgroundNumberAriaLabel}` : ""}
              </h1>

              <div
                aria-hidden="true"
                className="grid w-full max-w-[82rem] select-none grid-cols-3 gap-x-1 px-1 sm:gap-x-6 sm:px-6"
              >
                {/* Row 1: Giant Score Numbers & Hyphen Centered Vertically & Horizontally */}
                <div className="flex items-center justify-center">
                  <span
                    className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-primary tabular-nums"
                    style={{ fontSize: "clamp(6.25rem, min(32vw, 48svh), 32rem)" }}
                  >
                    {splitScore.leftScore}
                  </span>
                </div>

                <div className="flex items-center justify-center">
                  <span
                    className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-heading/35"
                    style={{ fontSize: "clamp(4rem, min(20vw, 32svh), 22rem)" }}
                  >
                    -
                  </span>
                </div>

                <div className="flex items-center justify-center">
                  <span
                    className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-primary tabular-nums"
                    style={{ fontSize: "clamp(6.25rem, min(32vw, 48svh), 32rem)" }}
                  >
                    {splitScore.rightScore}
                  </span>
                </div>

                {/* Row 2: Crisp Team Labels & Match Meta Aligned Cleanly Beneath Scores */}
                <div className="mt-2 flex flex-col items-center text-center sm:mt-3">
                  <p className="font-heading text-[11px] font-extrabold uppercase leading-snug tracking-[0.1em] text-heading sm:text-sm sm:tracking-[0.14em] md:text-base">
                    <span className="block">{leftTeamLine1}</span>
                    {leftTeamLine2 ? <span className="block">{leftTeamLine2}</span> : null}
                  </p>
                </div>

                <div className="mt-2 flex flex-col items-center text-center leading-snug sm:mt-3">
                  <span className="font-heading text-[10px] font-extrabold uppercase tracking-[0.1em] text-heading sm:text-xs sm:tracking-[0.14em] md:text-sm">
                    {splitScore.competition}
                  </span>
                  <span className="mt-0.5 font-body text-[10px] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs sm:tracking-[0.16em]">
                    {splitScore.timing}
                  </span>
                </div>

                <div className="mt-2 flex flex-col items-center text-center sm:mt-3">
                  <p className="font-heading text-[11px] font-extrabold uppercase leading-snug tracking-[0.1em] text-heading sm:text-sm sm:tracking-[0.14em] md:text-base">
                    <span className="block">{rightTeamLine1}</span>
                    {rightTeamLine2 ? <span className="block">{rightTeamLine2}</span> : null}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative flex flex-1 flex-col items-center justify-start overflow-hidden pt-2 sm:pt-4">
              {/* Large Top Headline Shifted High Over Top Edge of Scores */}
              <h1
                className={`relative z-20 w-full select-none whitespace-nowrap text-center font-heading font-semibold lowercase leading-[0.8] tracking-[-0.02em] ${wordClassName}`}
                style={displayWidthStyle}
              >
                {word}
                {backgroundNumberAriaLabel ? (
                  <span className="sr-only"> — {backgroundNumberAriaLabel}</span>
                ) : null}
              </h1>

              {/* Unified 3-Column Scoreboard Centered Vertically & Shifted 15px Up */}
              <div
                aria-hidden="true"
                className="relative z-10 flex w-full flex-1 select-none items-center justify-center"
              >
                <div className="grid w-full -translate-y-[15px] grid-cols-3 items-end gap-2 px-2 sm:gap-6 sm:px-8">
                  {/* Left Column: Score 2 with 2-Line Team Name Right Below */}
                  <div className="flex flex-col items-center justify-end text-center">
                    <span
                      className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-primary/45 tabular-nums"
                      style={{ fontSize: "clamp(6.5rem, min(25vw, 37svh), 21rem)" }}
                    >
                      {splitScore.leftScore}
                    </span>
                    <p className="mt-3 font-heading text-xs font-extrabold uppercase leading-snug tracking-[0.14em] text-heading/85 sm:text-sm md:text-base">
                      <span className="block">{leftTeamLine1}</span>
                      {leftTeamLine2 ? <span className="block">{leftTeamLine2}</span> : null}
                    </p>
                  </div>

                  {/* Center Column: Hyphen + Match Name & Timing Right Below */}
                  <div className="flex flex-col items-center justify-end text-center">
                    <span
                      className="font-heading font-extrabold leading-[0.78] tracking-tight text-heading/35"
                      style={{ fontSize: "clamp(5.5rem, min(18vw, 25svh), 15rem)" }}
                    >
                      -
                    </span>
                    <div className="mt-3 flex flex-col items-center leading-snug">
                      <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-heading sm:text-xs md:text-sm">
                        {splitScore.competition}
                      </span>
                      <span className="mt-0.5 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary sm:text-xs">
                        {splitScore.timing}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Score 1 with 2-Line Team Name Right Below */}
                  <div className="flex flex-col items-center justify-end text-center">
                    <span
                      className="text-center font-heading font-extrabold leading-[0.78] tracking-tight text-primary/45 tabular-nums"
                      style={{ fontSize: "clamp(6.5rem, min(25vw, 37svh), 21rem)" }}
                    >
                      {splitScore.rightScore}
                    </span>
                    <p className="mt-3 font-heading text-xs font-extrabold uppercase leading-snug tracking-[0.14em] text-heading/85 sm:text-sm md:text-base">
                      <span className="block">{rightTeamLine1}</span>
                      {rightTeamLine2 ? <span className="block">{rightTeamLine2}</span> : null}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        ) : (
          <div className="relative flex flex-1 items-center justify-center overflow-hidden">
            {splitScore ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-between px-1 sm:px-4"
              >
                <div className="flex max-w-[46%] flex-col items-start text-left">
                  <span
                    className="font-sports font-normal leading-[0.82] text-primary/35"
                    style={{ fontSize: "clamp(5.25rem, 23vw, 24rem)" }}
                  >
                    {splitScore.leftScore}
                  </span>
                  <span className="mt-2 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-heading/75 sm:text-xs md:text-sm">
                    {splitScore.leftLabel}
                  </span>
                </div>

                <div className="flex max-w-[46%] flex-col items-end text-right">
                  <span
                    className="font-sports font-normal leading-[0.82] text-primary/35"
                    style={{ fontSize: "clamp(5.25rem, 23vw, 24rem)" }}
                  >
                    {splitScore.rightScore}
                  </span>
                  <span className="mt-2 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-heading/75 sm:text-xs md:text-sm">
                    {splitScore.rightLabel}
                  </span>
                </div>
              </div>
            ) : backgroundNumber ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center whitespace-nowrap font-sports font-normal leading-none tracking-[0.06em] text-primary/35"
                style={{ fontSize: "clamp(6.5rem, 26vw, 27rem)" }}
              >
                {backgroundNumber}
              </span>
            ) : null}

            <h1
              className={`relative z-10 w-full select-none whitespace-nowrap text-center font-heading font-semibold lowercase leading-[0.88] tracking-[-0.02em] ${wordClassName}`}
              style={displayWidthStyle}
            >
              {word}
              {backgroundNumberAriaLabel ? (
                <span className="sr-only"> — {backgroundNumberAriaLabel}</span>
              ) : null}
            </h1>
          </div>
        )}

        {bottomCenterLabel ? (
          description || bullets.length > 0 ? (
            <div className="grid w-full grid-cols-1 items-end gap-6 md:grid-cols-[1fr_auto_1fr]">
              <p className="max-w-sm font-body text-base font-medium leading-snug text-heading sm:text-lg lg:max-w-md">
                {description}
              </p>

              <div className="flex items-end justify-center">
                <p
                  aria-label={bottomCenterAriaLabel || bottomCenterLabel}
                  className="text-center font-heading font-extrabold uppercase leading-none tracking-[0.06em] text-primary"
                  style={{ fontSize: "clamp(2.25rem, 4.5vw, 4rem)" }}
                >
                  {bottomCenterLabel}
                </p>
              </div>

              {bullets.length > 0 ? (
                <ul className="space-y-1.5 font-body text-xs font-medium text-text sm:text-sm md:justify-self-end">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2.5">
                      <span className="font-bold text-primary" aria-hidden="true">
                        +
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div aria-hidden="true" />
              )}
            </div>
          ) : (
            <div className="flex w-full items-center justify-center">
              <p
                aria-label={bottomCenterAriaLabel || bottomCenterLabel}
                className="text-center font-heading font-extrabold uppercase leading-none tracking-[0.06em] text-primary"
                style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.75rem)" }}
              >
                {bottomCenterLabel}
              </p>
            </div>
          )
        ) : (
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-md font-body text-base font-medium leading-snug text-heading sm:text-lg">
              {description}
            </p>

            {bullets.length > 0 ? (
              <ul className="space-y-1.5 font-body text-xs font-medium text-text sm:text-sm">
                {bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2.5">
                    <span className="font-bold text-primary" aria-hidden="true">
                      +
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
