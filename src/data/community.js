export const COMMUNITY_VOTING_DATA = {
  hero: {
    word: "community",
    description:
      "Four open supporter suggestion polls, a structured poll-to-pitch workflow, and private secret ballots gated to voting membership tiers.",
    bullets: [
      "Four live public polls replacing comment counts",
      "Structured poll-to-pitch workflow & seasonal cadence",
      "Private secret-ballot governance for paying members",
    ],
  },
  publicSection: {
    eyebrow: "MODE 01 / PUBLIC VOTING",
    title: "Open Community Suggestions.",
    subtitle:
      "Open to all supporters — vote on kit details, matchday traditions, programme spotlights, and grassroots clinics with live tallies instead of counting replies by hand in Instagram comments.",
    polls: [
      {
        id: "kit-accent-direction",
        topic: "KIT STYLE SUGGESTION",
        statusLabel: "CYCLE 01 • OPEN POLL",
        question: "Which trim detail should define our first supporter training top?",
        context:
          "Guides fabric trim direction for our inaugural pre-match supporter warm-up range.",
        options: [
          {
            id: "kolam-cuff",
            label: "Champagne Sand Sikku Kolam Collar & Cuff Pattern",
            votes: 48,
          },
          {
            id: "tahr-chest",
            label: "Tonal Maroon Jacquard Nilgiri Tahr Texture",
            votes: 37,
          },
          {
            id: "clean-classic",
            label: "Clean Deep Maroon with Minimal Gold Crest Embroidery",
            votes: 29,
          },
        ],
      },
      {
        id: "crest-story-spot",
        topic: "CREST & MATCHDAY IDENTITY",
        statusLabel: "CYCLE 01 • OPEN POLL",
        question: "What should lead our pre-kickoff matchday programme notes?",
        context:
          "Sets the opening editorial page distributed on touchlines before DIVUP5 home fixtures.",
        options: [
          {
            id: "tamil-roots",
            label: "Local Chennai Neighbourhood Ground & Day-Count Diary",
            votes: 62,
          },
          {
            id: "crest-elements",
            label: "Spotlight on One Crest Symbol & Player Story Each Match",
            votes: 44,
          },
          {
            id: "fan-quotes",
            label: "Featured Supporter Questions & Community Poll Summary",
            votes: 31,
          },
        ],
      },
      {
        id: "matchday-supporter-chant",
        topic: "MATCHDAY CHANT & ANTHEM",
        statusLabel: "CYCLE 01 • OPEN POLL",
        question: "Which terrace tradition should kick off every home touchline walkout?",
        context:
          "Coordinates with our volunteer Fan Zone hosts to establish a unified matchday rhythm.",
        options: [
          {
            id: "parai-rhythm",
            label: "Tamil Parai Percussion Cue & Full-Stand Clap",
            votes: 57,
          },
          {
            id: "anthem-chorus",
            label: "Bilingual Tamil–English Club Anthem Chorus Before Kickoff",
            votes: 51,
          },
          {
            id: "captain-call",
            label: "Crest Call-and-Response Led by the Fan Zone Crew",
            votes: 34,
          },
        ],
      },
      {
        id: "grassroots-open-day",
        topic: "GRASSROOTS CLINIC & OPEN DAY",
        statusLabel: "CYCLE 01 • OPEN POLL",
        question: "What format should our first Chennai supporter open-pitch day prioritize?",
        context:
          "Shapes our post-trials community gathering once friendly match logistics lock in.",
        options: [
          {
            id: "u16-clinic",
            label: "U14 & U16 Neighbourhood Conditioning & Ball-Mastery Clinic",
            votes: 64,
          },
          {
            id: "supporter-five",
            label: "Mixed Supporter 5v5 Festival Alongside First-Team Warmups",
            votes: 49,
          },
          {
            id: "tactical-qa",
            label: "Open Training Session With Coaching & Volunteer Desk Walkthrough",
            votes: 27,
          },
        ],
      },
    ],
  },
  communityRoutine: {
    id: "community-routine",
    eyebrow: "COMMUNITY ROUTINE • PROPOSAL STANDARDS",
    title: "From Open Poll to Matchday Execution.",
    subtitle:
      "Public polls replace unstructured social media comment threads with a predictable four-step routine — turning supporter input into verified club action.",
    proposalStandards: [
      {
        step: "01",
        phase: "OPEN INTAKE",
        title: "Supporter Idea Collection",
        rule: "Every supporter — including free Fan tier followers — can propose kit accents, terrace chants, programme features, and grassroots open-day ideas ahead of each cycle.",
        standard: "Open to all supporters • Zero paywall",
      },
      {
        step: "02",
        phase: "OPS CHECK",
        title: "Feasibility & Integrity Filter",
        rule: "Club operations review ground rules, production timelines, and DIVUP competition boundaries before polling so every listed option is genuinely deliverable.",
        standard: "Sporting rules stay non-negotiable",
      },
      {
        step: "03",
        phase: "LIVE TALLY",
        title: "Transparent Multi-Option Voting",
        rule: "Shortlisted ideas publish on this board with live percentages and vote counts — replacing manual tallies across scattered social posts.",
        standard: "One saved choice per browser • Live count",
      },
      {
        step: "04",
        phase: "EXECUTION",
        title: "Scheduled Delivery & Dispatch",
        rule: "Winning community directions move into the next matchday or club production block, with outcomes logged openly in Club News dispatches.",
        standard: "Tracked openly from poll to pitch",
      },
    ],
    seasonalSchedule: {
      eyebrow: "SEASONAL VOTING CADENCE",
      title: "Recurring Community Voting Windows.",
      note: "Creative and supporter-experience polls follow our 10-match DIVUP season rhythm (~1 friendly every 2–3 weeks), while binding governance ballots await payment gateway activation.",
      windows: [
        {
          code: "WINDOW 01",
          cadence: "PRE-SEASON",
          title: "Kit Trims & Identity",
          detail:
            "Supporter training-top details, programme themes, and terrace visual identity locked prior to Matchday 01.",
        },
        {
          code: "WINDOW 02",
          cadence: "EVERY 2–3 WEEKS",
          title: "Matchday & Optional Opponents",
          detail:
            "Walkout chants, matchday spotlights, and optional fixture picks whenever multiple vetted opponents are shortlisted.",
        },
        {
          code: "WINDOW 03",
          cadence: "QUARTERLY",
          title: "Grassroots & Open Days",
          detail:
            "Chennai youth conditioning clinics, mixed supporter 5v5 festivals, and volunteer fan-zone hosting plans.",
        },
        {
          code: "WINDOW 04",
          cadence: "POST-CYCLE",
          title: "Cycle Review & Ballot Prep",
          detail:
            "Post-season feedback on public initiatives alongside secret-ballot readiness once entity banking goes live.",
        },
      ],
    },
  },
  privateSection: {
    id: "private-voting",
    eyebrow: "MODE 02 / PRIVATE VOTING",
    title: "Secret Ballot & Election Governance.",
    subtitle:
      "Restricted strictly to verified voting members once club membership activation and payment-gateway onboarding are complete. Individual ballots stay private; only final quorum outcomes publish.",
    gateStatus: {
      badge: "LOCKED • PROVISIONAL DRAFT",
      label: "CURRENT BALLOT STATUS • LOCKED PENDING MEMBERSHIP GATEWAY",
      detail:
        "Private voting activates the moment paid supporter tiers (Super Fan, Member, Super Member) and registered-entity payments go live. No live election ballots are open yet.",
    },
    governanceRulesEyebrow: "BALLOT SAFEGUARDS",
    governanceRulesTitle: "Private Governance Rules & Standards.",
    governanceRules: [
      {
        code: "RULE 01",
        title: "Strict Secret Ballot Privacy",
        detail:
          "Individual votes cast by verified Super Fan, Member, and Super Member accounts remain confidential; only aggregate totals and quorum results publish.",
      },
      {
        code: "RULE 02",
        title: "Verified Gateway Activation",
        detail:
          "No private governance ballot or leadership vote opens until registered club entity setup, banking, and merchant payment verification are complete.",
      },
      {
        code: "RULE 03",
        title: "Cycle-Based Election Standing",
        detail:
          "Super Fan holds voting rights only; Member earns candidacy after repeating payment in a later cycle; Super Member stands for election immediately.",
      },
      {
        code: "RULE 04",
        title: "Provisional Draft Policy",
        detail:
          "Tier fees, quorum rules, and governance schedules remain a provisional club draft subject to formal ratification ahead of live gateway launch.",
      },
    ],
    eligibilityTiers: [
      {
        tier: "Fan",
        cost: "Free",
        voteAccess: "No private vote (Public polls only)",
        electionAccess: "Cannot stand for election",
        eligible: false,
      },
      {
        tier: "Super Fan",
        cost: "₹300 / year",
        voteAccess: "Votes in private secret ballots",
        electionAccess: "Voting only",
        eligible: true,
      },
      {
        tier: "Member",
        cost: "₹15,000 × 2 / year",
        voteAccess: "Votes in private secret ballots",
        electionAccess: "Stand for election only after repeat payment in a later cycle",
        eligible: true,
      },
      {
        tier: "Super Member",
        cost: "₹50,000 / year",
        voteAccess: "Votes in private secret ballots",
        electionAccess: "Can stand for election immediately",
        eligible: true,
      },
    ],
  },
};
