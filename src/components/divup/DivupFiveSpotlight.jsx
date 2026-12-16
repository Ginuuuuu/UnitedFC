import { DIVUP_SEASON_RECORDS, DIVUP_STRUCTURE } from "@/data/divup";

function findScorecardStat(label) {
  return DIVUP_SEASON_RECORDS.scorecardStats.find((stat) => stat.label === label)?.value;
}

function parseLeadingNumber(str, fallback = 0) {
  const match = String(str ?? "").match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : fallback;
}

/**
 * Clean, completely outline-free corporate DIVUP standing spotlight displayed in the
 * bottom-center zone of the DIVUP hero section.
 */
export function DivupFiveSpotlight() {
  const currentDivisionName = findScorecardStat("Current Division") ?? "DIVUP5";
  const seasonNumber = findScorecardStat("Season") ?? "01";
  const matchesPlayed =
    findScorecardStat("Matches Played") ?? findScorecardStat("Matches Logged") ?? "0 / 10";
  const pointsTarget = findScorecardStat("Points / Target") ?? "0 / 18";

  const currentDivision =
    DIVUP_STRUCTURE.divisions.find((division) => division.name === currentDivisionName) ??
    DIVUP_STRUCTURE.divisions.find((division) => division.isStart) ??
    DIVUP_STRUCTURE.divisions[DIVUP_STRUCTURE.divisions.length - 1];

  const divisionNumber = currentDivisionName.replace(/^DIVUP/i, "").trim();
  const [earnedPointsRaw, targetPointsRaw] = pointsTarget.split("/").map((part) => part.trim());
  const earnedPoints = earnedPointsRaw || "0";
  const promotionPoints =
    targetPointsRaw || currentDivision?.threshold?.replace(/\D+/g, "") || "18";
  const maxPointsMatch = currentDivision?.meta?.match(/MAX\s+(\d+)\s+PTS/i);
  const maxPoints = maxPointsMatch?.[1] ?? "30";

  const earnedNum = parseLeadingNumber(earnedPoints, 0);
  const promoNum = Math.max(1, parseLeadingNumber(promotionPoints, 18));
  const progressPct = Math.min(100, Math.round((earnedNum / promoNum) * 100));

  const displayPosition = divisionNumber ? `DIVUP ${divisionNumber}` : currentDivisionName;
  const ariaSummary = `Current position ${displayPosition}, Season ${seasonNumber}, ${earnedPoints} of ${maxPoints} points, ${promotionPoints} points for promotion, ${matchesPlayed} played`;

  return (
    <div
      className="flex max-w-full flex-col items-center border-0 px-2 pb-1 text-center shadow-none"
      aria-label={ariaSummary}
    >
      <div className="inline-flex items-center gap-2 rounded-full border-0 bg-section/85 px-3.5 py-1">
        <span className="h-1.5 w-1.5 rounded-full bg-maroon" aria-hidden="true" />
        <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-focus-ring sm:text-[11px]">
          Current Position • Season {seasonNumber}
        </p>
      </div>

      <p
        className="mt-2 font-heading font-extrabold uppercase leading-none tracking-[0.06em] tabular-nums"
        style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
      >
        <span className="text-heading">DIVUP</span>
        {divisionNumber ? (
          <>
            {" "}
            <span className="text-maroon">{divisionNumber}</span>
          </>
        ) : null}
      </p>

      {/* Soft Borderless Progress Bar */}
      <div
        className="mt-2.5 h-[3px] w-44 overflow-hidden rounded-full border-0 bg-section sm:w-52"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-maroon transition-all duration-300"
          style={{ width: `${Math.max(progressPct, 8)}%` }}
        />
      </div>

      <p className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text tabular-nums sm:text-[11px]">
        <span className="text-heading">
          {earnedPoints} / {maxPoints} PTS
        </span>
        <span aria-hidden="true" className="text-maroon">
          •
        </span>
        <span>{promotionPoints} PTS FOR PROMOTION</span>
        <span aria-hidden="true" className="text-maroon">
          •
        </span>
        <span className="text-focus-ring">{matchesPlayed} PLAYED</span>
      </p>
    </div>
  );
}
