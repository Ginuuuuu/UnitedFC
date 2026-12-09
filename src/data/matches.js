/**
 * Single shared Matches data source powering both `/matches` stats/displays
 * and `/divup` Season Records.
 */
export const SHARED_SEASON_META = {
  division: "DIVUP5",
  seasonNumber: "01",
  matchesPerSeason: 10,
  promotionTarget: 18,
};

/**
 * Demo fixtures populated for showcase preview across Matches & DIVUP.
 */
export const SHARED_MATCHES = [
  {
    matchday: 1,
    status: "completed",
    homeTeam: "United Thamizhagam FC",
    homeShort: "UTFC",
    opponent: "Madras Sporting Club",
    opponentShort: "MSC",
    goalsFor: 2,
    goalsAgainst: 1,
    competition: "DIVUP5 • Matchday 01 (Demo)",
    date: "Dec 06, 2026",
    timing: "FT • 90'",
    venue: "Chennai Grassroots Complex",
    scorers: [
      { player: "Vikramaditya S.", count: 1 },
      { player: "Roshan Dev", count: 1 },
    ],
    cards: [
      { player: "Mithun Chakravarthy", yellow: 1, red: 0 },
      { player: "Kavin Arasu", yellow: 1, red: 0 },
    ],
    scorersSummary: "Vikramaditya S. (34'), Roshan Dev (78')",
    cardsSummary: "2 Yellow (Mithun C., Kavin A.) • 0 Red",
  },
  {
    matchday: 2,
    status: "scheduled",
    homeTeam: "United Thamizhagam FC",
    opponent: "Mylapore Rangers FC",
    competition: "DIVUP5 • Matchday 02 (Demo)",
    kickoff: "16:30",
    date: "Dec 20, 2026",
    venue: "Chennai Grassroots Complex",
    statusLabel: "Confirmed • Kickoff 16:30 IST",
  },
];

function buildDivupScorecard() {
  const completed = SHARED_MATCHES.filter((match) => match.status === "completed");
  const playedCount = completed.length;

  let wins = 0;
  let draws = 0;
  let losses = 0;
  let goalsFor = 0;
  let goalsAgainst = 0;
  let points = 0;

  for (const match of completed) {
    goalsFor += match.goalsFor ?? 0;
    goalsAgainst += match.goalsAgainst ?? 0;

    if ((match.goalsFor ?? 0) > (match.goalsAgainst ?? 0)) {
      wins += 1;
      points += 3;
    } else if ((match.goalsFor ?? 0) === (match.goalsAgainst ?? 0)) {
      draws += 1;
      points += 1;
    } else {
      losses += 1;
    }
  }

  return [
    { label: "Current Division", value: SHARED_SEASON_META.division },
    { label: "Season", value: SHARED_SEASON_META.seasonNumber },
    {
      label: "Matches Played",
      value: `${playedCount} / ${SHARED_SEASON_META.matchesPerSeason}`,
    },
    { label: "Record (W-D-L)", value: `${wins} - ${draws} - ${losses}` },
    { label: "Goals (GF / GA)", value: `${goalsFor} / ${goalsAgainst}` },
    {
      label: "Points / Target",
      value: `${points} / ${SHARED_SEASON_META.promotionTarget}`,
    },
  ];
}

function buildDivupFixturesLog() {
  return Array.from({ length: SHARED_SEASON_META.matchesPerSeason }, (_, index) => {
    const md = String(index + 1).padStart(2, "0");
    const entry = SHARED_MATCHES.find((match) => Number(match.matchday) === index + 1);

    if (!entry) {
      return { md, opponent: "To be confirmed", result: "—", points: "—" };
    }

    return {
      md,
      opponent: entry.opponent,
      result:
        entry.status === "completed" ? `${entry.goalsFor} - ${entry.goalsAgainst}` : "Scheduled",
      points:
        entry.status === "completed"
          ? String(
              entry.goalsFor > entry.goalsAgainst
                ? 3
                : entry.goalsFor === entry.goalsAgainst
                  ? 1
                  : 0,
            )
          : "—",
    };
  });
}

function buildMatchesSummary() {
  const completed = SHARED_MATCHES.filter((match) => match.status === "completed");
  const live = SHARED_MATCHES.find((match) => match.status === "live") ?? null;
  const pastGameRaw = completed.length > 0 ? completed[completed.length - 1] : null;
  const nextGameRaw = SHARED_MATCHES.find((match) => match.status === "scheduled") ?? null;

  const activeScoreMatch = live ?? pastGameRaw;
  const homeTeam = activeScoreMatch?.homeTeam ?? "United Thamizhagam FC";
  const homeShort = activeScoreMatch?.homeShort ?? "UTFC";
  const awayTeam = activeScoreMatch?.opponent ?? "Opponent";
  const awayShort = activeScoreMatch?.opponentShort ?? "OPP";
  const homeScore = activeScoreMatch ? activeScoreMatch.goalsFor : 0;
  const awayScore = activeScoreMatch ? activeScoreMatch.goalsAgainst : 0;

  let goalsScored = 0;
  let yellowCards = 0;
  let redCards = 0;
  const scorerMap = new Map();
  const cardMap = new Map();

  for (const match of completed) {
    goalsScored += match.goalsFor ?? 0;

    for (const goal of match.scorers ?? []) {
      const existing = scorerMap.get(goal.player) ?? { player: goal.player, matches: 0, goals: 0 };
      existing.matches += 1;
      existing.goals += goal.count ?? 1;
      scorerMap.set(goal.player, existing);
    }

    for (const card of match.cards ?? []) {
      const existing = cardMap.get(card.player) ?? { player: card.player, yellow: 0, red: 0 };
      existing.yellow += card.yellow ?? 0;
      existing.red += card.red ?? 0;
      yellowCards += card.yellow ?? 0;
      redCards += card.red ?? 0;
      cardMap.set(card.player, existing);
    }
  }

  return {
    splitScore: {
      leftScore: String(homeScore),
      leftLabel: homeTeam,
      leftShort: homeShort,
      rightScore: String(awayScore),
      rightLabel: awayTeam,
      rightShort: awayShort,
      statusTag: live ? "LIVE" : "LAST MATCH",
      timing: activeScoreMatch?.timing ?? (live ? "LIVE" : "FT"),
      competition: activeScoreMatch?.competition ?? "DIVUP5",
    },
    totals:
      completed.length === 0
        ? { goalsScored: null, yellowCards: null, redCards: null }
        : { goalsScored, yellowCards, redCards },
    scorers: Array.from(scorerMap.values()),
    cards: Array.from(cardMap.values()),
    pastGame: pastGameRaw
      ? {
          ...pastGameRaw,
          score: `${pastGameRaw.goalsFor} - ${pastGameRaw.goalsAgainst}`,
        }
      : null,
    nextGame: nextGameRaw
      ? {
          ...nextGameRaw,
          status: nextGameRaw.statusLabel ?? "Scheduled",
        }
      : null,
  };
}

const MATCH_SUMMARY = buildMatchesSummary();

export const DIVUP_DERIVED_RECORDS = {
  scorecardStats: buildDivupScorecard(),
  fixtures: buildDivupFixturesLog(),
};

export const MATCHES_PAGE_DATA = {
  hero: {
    word: "matches",
    splitScore: MATCH_SUMMARY.splitScore,
    scoreAriaLabel: `${MATCH_SUMMARY.splitScore.leftLabel} ${MATCH_SUMMARY.splitScore.leftScore} vs ${MATCH_SUMMARY.splitScore.rightLabel} ${MATCH_SUMMARY.splitScore.rightScore}`,
    description:
      "First-team matchday statistics, past results, and upcoming fixtures powered by our shared match ledger.",
    bullets: [
      "Goals scored & scorer ledger",
      "Yellow & red card discipline",
      "Past-game & next-game display",
    ],
  },
  stats: {
    eyebrow: "SEASON STATS",
    title: "Matchday Stats",
    emptyStatus:
      "Showing demo matchday stats from the shared Matches dataset — goals, scorers, discipline, past game, and next fixture.",
    summaryFields: [
      { key: "goalsScored", label: "Goals Scored" },
      { key: "yellowCards", label: "Yellow Cards" },
      { key: "redCards", label: "Red Cards" },
    ],
    totals: MATCH_SUMMARY.totals,
    scorers: MATCH_SUMMARY.scorers,
    cards: MATCH_SUMMARY.cards,
  },
  fixtures: {
    eyebrow: "MATCHDAY DISPLAY",
    title: "Past & Next Game",
    pastGame: MATCH_SUMMARY.pastGame,
    nextGame: MATCH_SUMMARY.nextGame,
  },
};
