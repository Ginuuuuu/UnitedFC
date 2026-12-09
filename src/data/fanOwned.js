import { ROUTES } from "@/constants";

export const FAN_OWNED_DATA = {
  hero: {
    word: "fan-owned",
    description:
      "What 100% supporter ownership actually means in plain words — plus our open Annual Transparency Report ledger.",
    bullets: [
      "No private owner can sell or move the club",
      "Real supporter votes on club direction",
      "Annual Transparency Report structure ready for Year 01",
    ],
  },
  explainer: {
    eyebrow: "01 / PLAIN-LANGUAGE GUIDE",
    title: "What Does 100% Fan-Owned Actually Mean?",
    subtitle:
      "If you have never heard the phrase 'fan-owned club' before, think of it simply: instead of one wealthy owner calling every shot behind closed doors, the supporters who care about the badge guide the club together.",
    points: [
      {
        number: "01",
        title: "Nobody Can Buy Out or Relocate the Club",
        detail:
          "At most football teams, a single private owner can sell the club, rename it, or change everything overnight. Here, the club is protected by its supporter structure so its home, crest, and Tamil roots stay with the community.",
      },
      {
        number: "02",
        title: "Supporters Hold Real Votes — Not Just Likes",
        detail:
          "Voting members don't just cheer from the touchline. Paid voting tiers take part in private secret ballots for major club decisions and leadership elections, while open public polls let everyone weigh in on creative suggestions.",
      },
      {
        number: "03",
        title: "Every Rupee Supports Football on the Pitch",
        detail:
          "Because there are no private shareholders taking profits out, club income stays inside the game — paying for ground rentals, match balls, kits, referees, open trials, and safe matchday operations.",
      },
      {
        number: "04",
        title: "Start Free or Step Into Governance",
        detail:
          "You never have to pay to follow the team or share open suggestions (Fan tier is Free). Whenever you want a formal vote or want to stand for club elections, provisional voting tiers start at ₹300 a year.",
      },
    ],
  },
  transparencyReport: {
    id: "transparency-report",
    eyebrow: "02 / ANNUAL TRANSPARENCY REPORT",
    title: "Open Club Accounts. Year 01 Stub.",
    statusNote:
      "This report is genuinely empty right now because United Thamizhagam FC has just closed its opening trials and has not yet completed its first financial or match year. The reporting structure lives here from day one so Year 01's real figures publish directly without rebuilding.",
    periods: [{ year: "Year 01 (Inaugural Cycle)", status: "Cycle Not Yet Completed — Empty" }],
    ledgerRows: [
      {
        label: "Reporting Cycle",
        value: "Year 01",
        note: "Inaugural club operating period (in progress)",
      },
      {
        label: "Membership Inflows",
        value: "—",
        note: "Opens once club entity & payment gateway launch",
      },
      {
        label: "Matchday & Ground Ops",
        value: "—",
        note: "Pitch hire, match balls, officiating & logistics",
      },
      {
        label: "Trials & Player Welfare",
        value: "—",
        note: "Open trial operations, kits & medical cover",
      },
      {
        label: "Closing Reserve Balance",
        value: "—",
        note: "Audited balance carried into Year 02",
      },
      {
        label: "Audit Sign-Off",
        value: "Pending",
        note: "Published openly after Year 01 completes",
      },
    ],
    ctas: {
      primary: { label: "See Membership Tiers", href: ROUTES.JOIN },
      secondary: { label: "Go to Community Voting", href: ROUTES.COMMUNITY },
    },
  },
};
