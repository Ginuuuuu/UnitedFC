import { ROUTES } from "@/constants";

export const NEWS_PAGE_DATA = {
  hero: {
    word: "news",
    description:
      "Official club dispatches, open trial recaps, supporter updates, and pre-season milestones from United Thamizhagam FC.",
    bullets: [
      "150/150 open trial milestones",
      "Club ownership & voting launches",
      "Volunteer crew & pre-season updates",
    ],
  },
  featured: {
    eyebrow: "CLUB DISPATCH • POST-TRIALS",
    title: "150 / 150 Trialists Evaluated as United Thamizhagam FC Prepares for Matchday 01.",
    summary:
      "With all 150 open trial slots closed in Chennai and no official matches played yet, the club is finalizing matchday operations and preparing its provisional DIVUP5 opening fixture.",
    image: "/images/news-pitch.jpg",
    imageAlt: "Match ball ready on the turf pitch ahead of opening fixtures",
    ctaLabel: "View Matches & Stats",
    ctaHref: ROUTES.MATCHES,
    metrics: [
      { label: "TRIAL SLOTS CLOSED", value: "150 / 150" },
      { label: "MATCHES PLAYED", value: "0" },
      { label: "CYCLE LENGTH", value: "10 MATCHES" },
      { label: "STARTING TIER", value: "DIVUP5" },
    ],
  },
  categories: ["ALL", "TRIALS", "GOVERNANCE", "DIVUP", "VOLUNTEERS"],
  articles: [
    {
      id: "trials-closed-150",
      date: "DEC 2026",
      category: "TRIALS",
      readTime: "3 MIN READ",
      title: "Landmark 150/150 Open Player Trial Intake Officially Closes in Chennai.",
      excerpt:
        "Across open 11-a-side sessions built purely on merit and fitness, United Thamizhagam FC completed its inaugural 150-player trial slate.",
      details:
        "Selectors reviewed every trialist without recommendations or shortcuts. Upcoming trial cycles will be announced cleanly via the Players desk.",
      image: "/images/news-academy.jpg",
      imageAlt: "Players lacing boots beside training balls before open trial sessions",
      ctaHref: ROUTES.CONTACT,
      ctaLabel: "Contact Players Desk",
    },
    {
      id: "divup-provisional-spec",
      date: "NOV 2026",
      category: "DIVUP",
      readTime: "4 MIN READ",
      title: "DIVUP Provisional Progression Ladder Shared Ahead of First Fixture.",
      excerpt:
        "Our five-division challenge model and empty 0/10 scorecard go live alongside the shared Matches page ahead of final rules review.",
      details:
        "No fixtures have kicked off yet — the public DIVUP scorecard and Matches ledger share one unified data source so matchday numbers appear accurately from game one.",
      image: "/images/news-chapter.jpg",
      imageAlt: "Official match football on turf ahead of club fixtures",
      ctaHref: ROUTES.DIVUP,
      ctaLabel: "Read Provisional Spec",
    },
    {
      id: "supporters-strength",
      date: "NOV 2026",
      category: "VOLUNTEERS",
      readTime: "2 MIN READ",
      title: "Matchday Volunteer Crew & Supporter Voting Routines Announced.",
      excerpt:
        "Volunteers now run across match ops, media capture, stats logging, and fan-zone hosting while community polls open online.",
      details:
        "Explore public community polls and how paid member tiers govern club ballots through our Community Routine and 100% Fan-Owned pages.",
      image: "/images/about-team.jpg",
      imageAlt: "United Thamizhagam FC team gathered before matchday operations",
      ctaHref: `${ROUTES.CONTACT}#volunteers`,
      ctaLabel: "Join Volunteer Crew",
    },
    {
      id: "fan-owned-transparency",
      date: "NOV 2026",
      category: "GOVERNANCE",
      readTime: "3 MIN READ",
      title: "100% Fan-Owned Governance & Annual Transparency Report Structure Live.",
      excerpt:
        "We published a plain-language guide to supporter ownership alongside an empty transparency report ledger ready for Cycle 01.",
      details:
        "Built so visitors new to supporter-owned football can understand member rights clearly while tracking club accountability from day one.",
      image: "/images/journey-stadium.jpg",
      imageAlt: "Packed night stadium illuminated under match floodlights",
      ctaHref: ROUTES.FAN_OWNED,
      ctaLabel: "Explore 100% Fan-Owned",
    },
  ],
};
