import { ROUTES } from "@/constants";

export const NEWS_PAGE_DATA = {
  hero: {
    word: "news",
    description:
      "Official club dispatches, match reports, academy milestones, and open trial windows from United Thamizhagam FC.",
    bullets: [
      "First-team match logs & tactical reports",
      "Academy & grassroots pathway updates",
      "Open trial dates & volunteer announcements",
    ],
  },
  featured: {
    eyebrow: "LEAD DISPATCH • DEC 2026",
    title: "UnitedFC Prepares for Inaugural DIVUP5 Season Kickoff.",
    summary:
      "Following twelve weeks of tactical conditioning and three intrasquad block fixtures in Chennai, United Thamizhagam FC has finalized its 22-player first-team ledger for the opening ten-match DIVUP5 cycle.",
    image: "/images/news-pitch.jpg",
    imageAlt: "Match ball ready on the turf pitch ahead of DIVUP5 opening kickoff",
    ctaLabel: "View DIVUP Framework",
    ctaHref: ROUTES.DIVUP,
    metrics: [
      { label: "SQUAD REGISTERED", value: "22" },
      { label: "CYCLE LENGTH", value: "10 MATCHES" },
      { label: "TARGET PROMOTION", value: "18+ PTS" },
      { label: "BASE GROUND", value: "CHENNAI HQ" },
    ],
  },
  categories: ["ALL", "MATCHDAY", "ACADEMY", "SQUAD & TRIALS", "CLUB OPS"],
  articles: [
    {
      id: "academy-program-launch",
      date: "DEC 01, 2026",
      category: "ACADEMY",
      readTime: "3 MIN READ",
      title: "UnitedFC Announces New Youth & Academy Pathway Program.",
      excerpt:
        "Evening technical blocks open across Chennai for U-18 and U-21 players focused on first-touch progression, 4-3-3 spatial awareness, and clean video feedback.",
      details:
        "Sessions run twice weekly at Chennai Grassroots Complex under lead coaching oversight. Zero registration fees apply for shortlisted talent stepping out of open merit trials.",
      image: "/images/news-academy.jpg",
      imageAlt: "Players lacing boots beside training balls before academy session",
      ctaHref: ROUTES.CONTACT,
      ctaLabel: "Register Trial Interest",
    },
    {
      id: "new-chapter-divup",
      date: "NOV 28, 2026",
      category: "MATCHDAY",
      readTime: "4 MIN READ",
      title: "A New Chapter: Full Compliance Verified Ahead of DIVUP Cycle One.",
      excerpt:
        "ENOMOTIA confirms complete administrative clearance, official matchday volunteer rosters, and match-telemetry verification protocols before opening whistle.",
      details:
        "All fixture logs, substitution timings, and positional KPIs are recorded pitchside and published transparently after every qualifying game on our DIVUP ledger.",
      image: "/images/news-chapter.jpg",
      imageAlt: "Matchday trophy and official match football on the pitch before kickoff",
      ctaHref: ROUTES.DIVUP,
      ctaLabel: "Read DIVUP Specs",
    },
    {
      id: "supporters-strength",
      date: "NOV 20, 2026",
      category: "CLUB OPS",
      readTime: "2 MIN READ",
      title: "Our Supporters, Our Spine: Matchday Fan Zone & Volunteer Roster Opens.",
      excerpt:
        "Home match nights expand with dedicated supporter check-ins, touchline crew operations, and pitchside documentary reels.",
      details:
        "Volunteers cover four operational tracks — match operations, live media capture, stats logging, and community hosting — keeping grassroots nights operating at first-division standards.",
      image: "/images/about-team.jpg",
      imageAlt: "UnitedFC squad gathered in an intense pre-match pitch huddle",
      ctaHref: `${ROUTES.CONTACT}#volunteers`,
      ctaLabel: "Join Volunteer Crew",
    },
    {
      id: "trial-window-q1",
      date: "NOV 12, 2026",
      category: "SQUAD & TRIALS",
      readTime: "3 MIN READ",
      title: "Open Competitive Trial Window Scheduled Ahead of Next Ten-Match Block.",
      excerpt:
        "Selectors will evaluate goalkeepers, ball-playing center backs, box-to-box midfielders, and direct wingers in full 11-a-side tactical scrimmages.",
      details:
        "Trialists are assessed strictly on conditioning, decision speed under press, and tactical discipline. Bring molded cleats, shin guards, and match readiness.",
      image: "/images/journey-stadium.jpg",
      imageAlt: "Packed night stadium illuminated under match floodlights",
      ctaHref: `${ROUTES.SQUAD}#trials`,
      ctaLabel: "View Trial Requirements",
    },
  ],
};
