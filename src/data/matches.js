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
    isDivup: true,
    squadCategory: "Team",
    positionFrom: "#6",
    positionTo: "#3",
    homeTeam: "United Thamizhagam FC",
    homeShort: "UTFC",
    homeLogo: "/images/united-crest.png",
    opponent: "Madras Sporting Club",
    opponentShort: "MSC",
    opponentLogo: "/images/clubs/madras-sporting-crest.png",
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
    lineup: [
      {
        id: "team-dinesh-pandiyan",
        number: "01",
        name: "Dinesh Pandiyan",
        role: "Sweeper Keeper",
        goals: 0,
        yellow: 0,
        red: 0,
      },
      {
        id: "team-gowtham-sekar",
        number: "02",
        name: "Gowtham Sekar",
        role: "Right Back",
        goals: 0,
        yellow: 0,
        red: 0,
      },
      {
        id: "team-saravanan-elango",
        number: "03",
        name: "Saravanan Elango",
        role: "Inverted Fullback",
        goals: 0,
        yellow: 0,
        red: 0,
      },
      {
        id: "team-mithun-chakravarthy",
        number: "04",
        name: "Mithun Chakravarthy",
        role: "Center Back (C)",
        goals: 0,
        yellow: 1,
        red: 0,
      },
      {
        id: "team-nithish-babu",
        number: "05",
        name: "Nithish Babu K.",
        role: "Ball-Playing CB",
        goals: 0,
        yellow: 0,
        red: 0,
      },
      {
        id: "team-surya-prakash",
        number: "06",
        name: "Surya Prakash",
        role: "Deep Holding 6",
        goals: 0,
        yellow: 0,
        red: 0,
      },
      {
        id: "team-yuvan-shankar",
        number: "07",
        name: "Yuvan Shankar",
        role: "Right Winger",
        goals: 0,
        yellow: 0,
        red: 0,
      },
      {
        id: "team-kavin-arasu",
        number: "08",
        name: "Kavin Arasu",
        role: "Box-to-Box 8",
        goals: 0,
        yellow: 1,
        red: 0,
      },
      {
        id: "team-vikramaditya-s",
        number: "09",
        name: "Vikramaditya S.",
        role: "Center Forward",
        goals: 1,
        yellow: 0,
        red: 0,
      },
      {
        id: "team-roshan-dev",
        number: "10",
        name: "Roshan Dev",
        role: "Attacking Midfielder",
        goals: 1,
        yellow: 0,
        red: 0,
      },
      {
        id: "team-deepak-varma",
        number: "11",
        name: "Deepak Varma",
        role: "Left Inside Forward",
        goals: 0,
        yellow: 0,
        red: 0,
      },
    ],
  },
  {
    matchday: 2,
    status: "scheduled",
    isDivup: true,
    squadCategory: "Team",
    expectedWinFrom: "#3",
    expectedWinTo: "#1",
    homeTeam: "United Thamizhagam FC",
    opponent: "Mylapore Rangers FC",
    competition: "DIVUP5 • Matchday 02 (Demo)",
    kickoff: "16:30",
    date: "Dec 20, 2026",
    venue: "Chennai Grassroots Complex",
    statusLabel: "Confirmed • Kickoff 16:30 IST",
    lineup: [
      { id: "team-dinesh-pandiyan", number: "01", name: "Dinesh Pandiyan", role: "Sweeper Keeper" },
      { id: "team-gowtham-sekar", number: "02", name: "Gowtham Sekar", role: "Right Back" },
      {
        id: "team-saravanan-elango",
        number: "03",
        name: "Saravanan Elango",
        role: "Inverted Fullback",
      },
      {
        id: "team-mithun-chakravarthy",
        number: "04",
        name: "Mithun Chakravarthy",
        role: "Center Back (C)",
      },
      { id: "team-nithish-babu", number: "05", name: "Nithish Babu K.", role: "Ball-Playing CB" },
      { id: "team-surya-prakash", number: "06", name: "Surya Prakash", role: "Deep Holding 6" },
      { id: "team-yuvan-shankar", number: "07", name: "Yuvan Shankar", role: "Right Winger" },
      { id: "team-kavin-arasu", number: "08", name: "Kavin Arasu", role: "Box-to-Box 8" },
      { id: "team-vikramaditya-s", number: "09", name: "Vikramaditya S.", role: "Center Forward" },
      { id: "team-roshan-dev", number: "10", name: "Roshan Dev", role: "Attacking Midfielder" },
      { id: "team-deepak-varma", number: "11", name: "Deepak Varma", role: "Left Inside Forward" },
    ],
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
  const homeLogo = activeScoreMatch?.homeLogo ?? "/images/united-crest.png";
  const awayTeam = activeScoreMatch?.opponent ?? "Opponent";
  const awayShort = activeScoreMatch?.opponentShort ?? "OPP";
  const awayLogo = activeScoreMatch?.opponentLogo ?? null;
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
      leftLogo: homeLogo,
      rightScore: String(awayScore),
      rightLabel: awayTeam,
      rightShort: awayShort,
      rightLogo: awayLogo,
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
      "First-team matchday statistics, minute-by-minute events, tactical notes, and upcoming fixtures powered by our shared match ledger.",
    bullets: [
      "Goals, scorers & discipline ledger",
      "Key match events & tactical notes",
      "Past result & next fixture briefing",
    ],
  },
  stats: {
    eyebrow: "SEASON STATS",
    title: "Matchday Stats",
    emptyStatus:
      "Matchday numbers derived directly from the shared Matches dataset — goals, scorers, discipline, past result, and next fixture.",
    summaryFields: [
      { key: "goalsScored", label: "Goals Scored" },
      { key: "yellowCards", label: "Yellow Cards" },
      { key: "redCards", label: "Red Cards" },
    ],
    totals: MATCH_SUMMARY.totals,
    scorers: MATCH_SUMMARY.scorers,
    cards: MATCH_SUMMARY.cards,
  },
  matchTimeline: {
    eyebrow: "MATCHDAY 01 BREAKDOWN",
    title: "Key Match Events",
    subtitle:
      "Minute-by-minute goals, assists, cautions, and turning points from the opening DIVUP5 victory over Madras Sporting Club.",
    matchTag: "UTFC 2 - 1 MSC • Dec 06, 2026",
    events: [
      {
        minute: "18'",
        type: "Turning Point",
        team: "UTFC",
        title: "High press forces early territorial pin",
        detail:
          "Deepak Varma and Vikramaditya S. trap Madras Sporting Club inside their own third, forcing back-to-back corners from the left half-space.",
      },
      {
        minute: "34'",
        type: "Goal",
        team: "UTFC",
        title: "Vikramaditya S. opens the scoring (1 - 0)",
        detail:
          "Assist by Kavin Arasu. A crisp diagonal split pass through the right interior pocket releases Vikramaditya S. for a composed first-time finish.",
      },
      {
        minute: "49'",
        type: "Yellow Card",
        team: "UTFC",
        title: "Mithun Chakravarthy cautioned",
        detail:
          "Club captain steps out to halt a central counter-attack near halfway as Madras Sporting Club commit numbers forward after the break.",
      },
      {
        minute: "58'",
        type: "Goal",
        team: "MSC",
        title: "Madras Sporting Club equalize (1 - 1)",
        detail:
          "Visitors level the match off a quick touchline throw-in routine, turning a low cut-back across the six-yard corridor past the near post.",
      },
      {
        minute: "67'",
        type: "Yellow Card",
        team: "UTFC",
        title: "Kavin Arasu booked in midfield transition",
        detail:
          "Cautioned for a tactical challenge on the opposing pivot while contesting second-ball possession around the center circle.",
      },
      {
        minute: "78'",
        type: "Goal",
        team: "UTFC",
        title: "Roshan Dev restores the lead (2 - 1)",
        detail:
          "Assist by Yuvan Shankar. Driving inside from the right wing, Yuvan finds Roshan Dev on the half-turn at the arc to curl home the match-winner.",
      },
      {
        minute: "89'",
        type: "Turning Point",
        team: "UTFC",
        title: "Stoppage-time defensive lock",
        detail:
          "Surya Prakash and Mithun Chakravarthy clear consecutive late set pieces to seal a full three-point start in DIVUP5.",
      },
    ],
  },
  matchdayNotes: {
    eyebrow: "TECHNICAL DESK",
    title: "Tactical Breakdown & Notes",
    subtitle:
      "Post-match review covering pressing shape, squad discipline, and pitch operations at Chennai Grassroots Complex.",
    items: [
      {
        code: "01",
        category: "Tactical Takeaways",
        metric: "4-3-3 Press",
        title: "Half-space rotations unlocked the final third",
        detail:
          "United Thamizhagam FC created their clearest chances when Roshan Dev and Kavin Arasu arrived in staggered interior pockets behind the Madras Sporting Club midfield.",
        highlights: [
          "Vertical counter-press forced 6 high-zone turnovers inside the opening 35 minutes",
          "Quick wide-to-central switches through Yuvan Shankar set up the 78' winner",
        ],
      },
      {
        code: "02",
        category: "Squad Discipline",
        metric: "2Y • 0R",
        title: "Controlled intensity with zero dissent cautions",
        detail:
          "Both yellow cards came from tactical transition fouls rather than dead-ball disputes, keeping the entire matchday squad disciplined through stoppage time.",
        highlights: [
          "Mithun Chakravarthy (49') & Kavin Arasu (67') remain available for Matchday 02",
          "Zero red cards and zero late-game set-piece penalties conceded",
        ],
      },
      {
        code: "03",
        category: "Venue & Pitch Notes",
        metric: "Chennai Turf",
        title: "Consistent ground surface favored crisp buildup",
        detail:
          "Chennai Grassroots Complex offered even ball pace under late-afternoon coastal breeze, rewarding one-touch midfield combinations over long aerial clearances.",
        highlights: [
          "Structured hydration breaks timed cleanly around the 25' and 70' marks",
          "Volunteer match-ops desk logged verified scorer & card times live on touchline",
        ],
      },
    ],
  },
  fixtures: {
    eyebrow: "MATCHDAY DISPLAY",
    title: "Past & Next Game",
    pastSection: {
      eyebrow: "PAST MATCH • MATCHDAY 01",
      title: "Past Match Result",
      subtitle:
        "Complete full-time summary from our opening DIVUP5 victory over Madras Sporting Club — goals scored, caution log, and venue record.",
      badge: "FT • 90' • Win (+3 Pts)",
    },
    nextSection: {
      eyebrow: "NEXT MATCH • MATCHDAY 02",
      title: "Next Match Fixture",
      subtitle:
        "Scheduled home fixture details, stadium entry gates, supporter timings, and matchday preparation ahead of Mylapore Rangers FC.",
      badge: "MD02 • Dec 20, 2026 • 16:30 IST",
    },
    pastGame: MATCH_SUMMARY.pastGame,
    nextGame: MATCH_SUMMARY.nextGame,
  },
  upcomingChecklist: {
    eyebrow: "NEXT FIXTURE BRIEFING",
    title: "Matchday 02 Preparation & Checklist",
    subtitle:
      "Confirmed kickoff timings, supporter access, and tactical priorities ahead of United Thamizhagam FC vs Mylapore Rangers FC.",
    fixtureBadge: "MD02 • Dec 20, 2026 • 16:30 IST",
    items: [
      {
        step: "01",
        label: "Kickoff & Arrival",
        value: "16:30 IST",
        detail:
          "Touchline gates open at 15:30 IST, first-team pitch warm-ups begin at 15:50 IST, and verified matchday lineups post at 16:05 IST.",
      },
      {
        step: "02",
        label: "Venue Entry",
        value: "South Gate",
        detail:
          "Hosted at Chennai Grassroots Complex. Supporters enter via the South Gate volunteer checkpoint with direct access to the viewing touchline.",
      },
      {
        step: "03",
        label: "Supporter Guidelines",
        value: "Fan-Owned Code",
        detail:
          "Wear club colours, bring refillable bottles for hydration stations, keep technical touchline zones clear, and stay for the post-match circle.",
      },
      {
        step: "04",
        label: "Match Focus",
        value: "Mylapore Rangers FC",
        detail:
          "Training focus centers on tracking Mylapore Rangers' rapid wide transitions and tightening zonal marking on second-phase corners.",
      },
    ],
  },
};
