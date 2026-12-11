import { ROUTES } from "@/constants";

export const FOUNDING_TEAM_DATA = {
  hero: {
    word: "founders",
    eyebrow: "PROJECT 2047 • SEVEN FOUNDING SEATS",
    title: "SEVEN FOUNDERS. BUILT IN THE OPEN.",
    description:
      "Seven founding seats supporting a transparent partial rollout — four confirmed leaders live and three marked To Be Announced.",
    subtitle:
      "Supporting a clean partial rollout — four founding seats confirmed (anchored operationally with ENOMOTIA) and three seats marked To Be Announced.",
    bullets: [
      "04 confirmed seats including CEO of ENOMOTIA",
      "03 seats clearly queued To Be Announced",
      "100% fan-owned governance standards",
    ],
  },
  thesis: {
    eyebrow: "01 / THE FOUNDING CHARTER",
    title: "Seven Founding Seats. Partial Rollout Live.",
    description:
      "Rather than waiting behind closed doors until every seat is finalized, United Thamizhagam FC publishes its seven-seat founding architecture now — showcasing four confirmed leaders anchored with ENOMOTIA alongside three upcoming seats clearly marked To Be Announced.",
    anchorNote: {
      label: "STRATEGIC BACKING",
      text: "Anchored operationally with the CEO of ENOMOTIA — embedding transparent governance, shared match telemetry, and long-term club discipline from day one.",
      highlights: [
        "Unified Matches & DIVUP5 telemetry schema live from day one",
        "Provisional membership tiers remain club-owned, never pre-signed by ENOMOTIA",
        "Structured for deferred legal entity, banking, and gateway onboarding",
      ],
    },
    ctaLabel: "Seats",
    metrics: [
      {
        value: "07",
        label: "Total Founding Seats",
        detail: "Fixed seven-seat charter across Governance, Ops, Media & Treasury",
      },
      {
        value: "04",
        label: "Confirmed Founders Live",
        detail: "Governance and Football Ops operating post-150/150 trial completion",
      },
      {
        value: "03",
        label: "Seats To Be Announced",
        detail: "Culture, Community & Finance reserved for Phase 03 public naming",
      },
      {
        value: "2047",
        label: "Long-Horizon Club Roadmap",
        detail: "21-year Project 2047 institutional continuity and league runway",
      },
    ],
  },
  leaders: {
    eyebrow: "02 / THE SEVEN FOUNDERS",
    title: "Four Confirmed. Three To Be Announced.",
    subtitle:
      "Select any seat to inspect confirmed operational mandates, deliverables, or upcoming founding roles queued for public announcement.",
    categories: ["ALL", "CONFIRMED", "TO BE ANNOUNCED"],
    members: [
      {
        index: "01",
        name: "Raghavan Murugesan",
        role: "Co-Founder & CEO of ENOMOTIA",
        category: "CONFIRMED",
        wing: "GOVERNANCE",
        badge: "CEO of ENOMOTIA",
        status: "Active Seat",
        tenure: "Phase 01 • Founding Charter",
        desk: "Institutional Systems & Telemetry",
        isTba: false,
        focus: "Institutional Backing, Shared Club Architecture & Strategic Governance",
        bio: "Leads ENOMOTIA as CEO while anchoring United Thamizhagam FC's institutional backbone — architecting unified Matches and DIVUP5 data systems, pre-gateway readiness controls, and multi-decade Project 2047 continuity while keeping provisional membership drafts strictly club-owned.",
        mandates: [
          "Operational alignment between ENOMOTIA technical stewardship and club front office",
          "Single shared data schema powering Matches ledgers and DIVUP5 standings",
          "Deferred-dependency runway planning ahead of club entity and banking activation",
          "Zero-placeholder auditability standards across public scorecards and club pages",
        ],
        deliverables: [
          "Unified Matches & DIVUP5 shared scorecard pipeline",
          "Pre-launch entity, hosting & gateway readiness tracker",
          "Quarterly systems continuity & ledger integrity review",
        ],
      },
      {
        index: "02",
        name: "Aravindhan Selvam",
        role: "Co-Founder & Club President",
        category: "CONFIRMED",
        wing: "GOVERNANCE",
        badge: "Confirmed",
        status: "Active Seat",
        tenure: "Phase 01 • Founding Charter",
        desk: "Charter, Fan Ownership & CFA Pathway",
        isTba: false,
        focus: "Project 2047 Vision, 100% Fan-Owned Charter & League Roadmap",
        bio: "Steers the Day 01 mission to answer 'no football culture' with a genuine 100% fan-owned club — overseeing legal entity formation, provisional four-tier membership policy reviews, role-based club desks, and long-term alignment toward CFA Fourth Division admission.",
        mandates: [
          "100% fan-owned club constitution protecting crest, home base, and supporter control",
          "Provisional policy governance across Fan, Super Fan, Member, and Super Member tiers",
          "Registered legal entity setup, club banking onboarding, and merchant gateway launch",
          "External institutional partnerships and formal football association liaison",
        ],
        deliverables: [
          "Draft club constitution & provisional tier policy charter",
          "Phase 02 registered entity & club banking dossier",
          "CFA Fourth Division prerequisite & admission roadmap",
        ],
      },
      {
        index: "03",
        name: "Karthik Subramanian",
        role: "Co-Founder & Head of Football Operations",
        category: "CONFIRMED",
        wing: "FOOTBALL OPS",
        badge: "Confirmed",
        status: "Active Seat",
        tenure: "Phase 01 • Founding Charter",
        desk: "Fixtures, Venues & Match Standards",
        isTba: false,
        focus: "DIVUP5 Match Logistics, Opponent Vetting & Officiating Compliance",
        bio: "Translates 150/150 trial completion into disciplined 11-a-side matchday operations — vetting independent Chennai opponents, enforcing pre-kickoff DIVUP5 fixture designation and officiating panels, securing grassroots pitches on a 2–3 week cadence, and logging verified scorecards.",
        mandates: [
          "11-a-side friendly scheduling every 2–3 weeks across the 10-match DIVUP5 cycle",
          "Pre-kickoff qualifying designation and agreed match-condition documentation",
          "Qualified referee panels, touchline equipment, and medical standby compliance",
          "Verified matchday ledger updates for goals, scorers, and discipline cards",
        ],
        deliverables: [
          "10-match DIVUP5 seasonal fixture calendar",
          "Pre-match condition & officiating compliance sheets",
          "Post-match verified scorecard sync within 24 hours",
        ],
      },
      {
        index: "04",
        name: "Pranav Narayanan",
        role: "Co-Founder & Sporting Director",
        category: "CONFIRMED",
        wing: "FOOTBALL OPS",
        badge: "Confirmed",
        status: "Active Seat",
        tenure: "Phase 01 • Founding Charter",
        desk: "Trials, Scouting & Squad Standards",
        isTba: false,
        focus: "Merit Trial Evaluation, Coaching Alignment & Squad Pathways",
        bio: "Oversees scouting, training standards, and post-trial squad formation strictly on merit — grading conditioning, positional discipline, and attitude across Senior, U19, and U16 cohorts without politics or recommendations while keeping upcoming trial windows open via the Players desk.",
        mandates: [
          "Post-150/150 open trial evaluation dossiers and merit-only squad selection",
          "Coaching staff integration, tactical session structure, and match fitness benchmarks",
          "Open trial waitlist and upcoming scouting cycles via the Players desk",
          "Unified player progression pathways spanning U16, U19, and Senior squads",
        ],
        deliverables: [
          "Completed 150/150 inaugural trial evaluation ledger",
          "DIVUP5 Matchday 01 squad readiness & positional depth chart",
          "Next open-trial window notice via the Players desk",
        ],
      },
      {
        index: "05",
        name: "To Be Announced",
        role: "Founding Member • Seat 05",
        category: "TO BE ANNOUNCED",
        wing: "CULTURE & MEDIA",
        badge: "To Be Announced",
        status: "Queued • Phase 03",
        tenure: "Opens Phase 03",
        desk: "Brand, Matchday Film & Dispatches",
        isTba: true,
        focus: "Storytelling, Visual Direction & Supporter Dispatches",
        bio: "Seat reserved in the seven-founder governance structure. Upon Phase 03 appointment, this founding officer directs visual identity, crest and kit storytelling, matchday documentary capture, and verified club News dispatches — published openly here once confirmed.",
        mandates: [
          "Visual identity stewardship across matchday graphics, kits, and crest heritage",
          "Touchline documentary reels, photography, and post-match supporter stories",
          "Official club News cadence coordinated directly with Football Ops",
        ],
        deliverables: [
          "Reserved seat ready for Phase 03 public appointment",
          "Matchday media capture & supporter dispatch calendar",
          "Full named profile & mandate published on confirmation",
        ],
      },
      {
        index: "06",
        name: "To Be Announced",
        role: "Founding Member • Seat 06",
        category: "TO BE ANNOUNCED",
        wing: "COMMUNITY & VOLUNTEERS",
        badge: "To Be Announced",
        status: "Queued • Phase 03",
        tenure: "Opens Phase 03",
        desk: "Supporter Polls & Volunteer Crew",
        isTba: true,
        focus: "Supporter Voting, Volunteer Crews & Fan-Owned Engagement",
        bio: "Seat reserved in the seven-founder governance structure. Upon Phase 03 appointment, this founding officer manages the four matchday volunteer crews, moderates public community suggestion polls, and oversees member secret-ballot routines once paid tiers activate.",
        mandates: [
          "Four-track volunteer crew onboarding and matchday touchline rosters",
          "Public Community Routine polls replacing manual Instagram comment counts",
          "Secret-ballot quorum administration for Super Fan, Member, and Super Member tiers",
        ],
        deliverables: [
          "Reserved seat ready for Phase 03 public appointment",
          "Matchday volunteer roster & community poll schedule",
          "Full named profile & mandate published on confirmation",
        ],
      },
      {
        index: "07",
        name: "To Be Announced",
        role: "Founding Member • Seat 07",
        category: "TO BE ANNOUNCED",
        wing: "FINANCE & TRANSPARENCY",
        badge: "To Be Announced",
        status: "Queued • Phase 03",
        tenure: "Opens Phase 03",
        desk: "Treasury, Compliance & Audit Ledger",
        isTba: true,
        focus: "Treasury Controls, Entity Banking & Annual Transparency Report",
        bio: "Seat reserved in the seven-founder governance structure. Upon Phase 03 appointment, this founding officer anchors club banking controls, merchant payment-gateway reconciliation, sponsorship ledgering, and independent audit sign-off for the Year 01 Annual Transparency Report.",
        mandates: [
          "Registered-entity treasury controls, dual-signoff disbursements, and banking",
          "Payment-gateway verification before live collection of member dues",
          "Year 01 Annual Transparency Report accounting and open audit publication",
        ],
        deliverables: [
          "Reserved seat ready for Phase 03 public appointment",
          "Cycle 01 Annual Transparency Report accounting schedule",
          "Full named profile & mandate published on confirmation",
        ],
      },
    ],
  },
  pillars: {
    eyebrow: "03 / FRONT-OFFICE ARCHITECTURE",
    title: "Seven Seats. Partial Rollout Support.",
    subtitle:
      "The club ships transparency before perfection — four confirmed seats operate today across Governance and Football Ops while three announced seats plug cleanly into Wing 03 once named.",
    items: [
      {
        code: "WING 01",
        status: "Active • Phase 01",
        title: "Governance & Institutional Backing",
        seats: "Seats 01 & 02 • Incl. CEO of ENOMOTIA",
        summary:
          "Constitutional structure, ENOMOTIA technical stewardship, legal entity onboarding, and long-horizon Project 2047 planning.",
        deliverables: [
          "100% fan-owned charter & provisional tier policy framework",
          "Legal entity registration, banking & merchant gateway coordination",
          "Shared Matches & DIVUP5 ledger data architecture",
        ],
      },
      {
        code: "WING 02",
        status: "Active • Phase 01",
        title: "Football Ops & Trials Selection",
        seats: "Seats 03 & 04 • Match & Squad Ops",
        summary:
          "Post-trials squad formation, DIVUP5 10-match scheduling, independent opponent vetting, and merit-first player pathways.",
        deliverables: [
          "150/150 open trial evaluation dossiers & merit selection",
          "11-a-side friendly fixtures scheduled every 2–3 weeks",
          "Verified matchday stats, scorers & discipline logging",
        ],
      },
      {
        code: "WING 03",
        status: "Queued • Phase 03",
        title: "Community, Media & Treasury",
        seats: "Seats 05–07 • Queued (To Be Announced)",
        summary:
          "Dedicated seats reserved for supporter voting routines, documentary storytelling, volunteer crews, and annual financial transparency.",
        deliverables: [
          "Four-track volunteer crew & matchday host operations",
          "Public suggestion polls & member secret-ballot governance",
          "Cycle 01 Annual Transparency Report & treasury audit controls",
        ],
      },
    ],
  },
  principles: {
    eyebrow: "04 / NON-NEGOTIABLE STANDARDS",
    title: "Standards Inside the Crest.",
    subtitle:
      "Four binding operating guardrails governing every founding seat, open trial, fixture record, and rupee inside United Thamizhagam FC.",
    items: [
      {
        code: "STD-01",
        title: "Ship Truth, Not Placeholders",
        detail:
          "Where profiles, fixtures, or financial cycles are still in progress, the site states it honestly instead of fabricating names, match scores, or account balances.",
        enforcement: "Public TBA seat states & empty Year 01 ledger stubs until verified",
      },
      {
        code: "STD-02",
        title: "Merit Over Connections",
        detail:
          "Every seat on the pitch and inside the club remains accountable to work rate, discipline, and supporter trust rather than personal recommendations.",
        enforcement: "150/150 merit-scored trial evaluations & pre-designated DIVUP5 fixtures",
      },
      {
        code: "STD-03",
        title: "100% Fan-Owned Accountability",
        detail:
          "Private secret ballots, provisional tier disclosures, and annual financial summaries are engineered so members always see how decisions and funds move.",
        enforcement: "Secret-ballot member governance & Annual Transparency Report audit",
      },
      {
        code: "STD-04",
        title: "No Gatekeeping Allowed",
        detail:
          "Any footballer, matchday volunteer, or supporter who brings discipline and hunger has a clear, role-based door into building Tamil football culture.",
        enforcement: "Four open role-based desks (Sponsorship, Membership, Players, Volunteers)",
      },
    ],
  },
  milestones: {
    eyebrow: "05 / INSTITUTIONAL ROLLOUT",
    title: "Project 2047 Institutional Rollout Milestones.",
    subtitle:
      "A transparent four-phase roadmap tracking how the club progresses from four confirmed founding seats to registered entity onboarding, full board appointment, and annual supporter governance.",
    items: [
      {
        code: "PHASE 01",
        status: "Live",
        isActive: true,
        seats: "Seats 01–04",
        title: "Phase 01: 4 Confirmed Seats & Charter",
        summary:
          "Four confirmed founders active across Governance and Football Ops, publishing the seven-seat charter with ENOMOTIA operational backing while closing the 150/150 inaugural trial intake.",
        deliverables: [
          "7-seat charter & open TBA status published publicly",
          "150/150 open player trial slate completed in Chennai",
          "Shared Matches & DIVUP5 progression model live",
        ],
      },
      {
        code: "PHASE 02",
        status: "In Progress",
        isActive: false,
        seats: "Governance & Legal",
        title: "Phase 02: Entity & Banking Setup",
        summary:
          "Completing registered club entity incorporation, dedicated bank account setup, hosting, and verified merchant payment gateway readiness before accepting any live membership dues.",
        deliverables: [
          "Registered club legal entity & dedicated bank account",
          "Verified merchant payment gateway integration",
          "Provisional four-tier membership policy review",
        ],
      },
      {
        code: "PHASE 03",
        status: "Upcoming",
        isActive: false,
        seats: "Seats 05–07",
        title: "Phase 03: Seats 05–07 Public Appointment",
        summary:
          "Confirming and publishing named founding officers for Culture & Media, Community & Volunteers, and Finance & Transparency directly into the live founding board ledger.",
        deliverables: [
          "Seat 05 Culture & Media officer onboarded publicly",
          "Seat 06 Community & Volunteer lead appointed",
          "Seat 07 Finance & Transparency lead confirmed",
        ],
      },
      {
        code: "PHASE 04",
        status: "Target • Year 01",
        isActive: false,
        seats: "Full 7-Seat Board",
        title: "Phase 04: Inaugural Annual Assembly",
        summary:
          "Convening the first member governance cycle once paid tiers activate — opening private secret-ballot elections, auditing Year 01 accounts, and publishing the inaugural Annual Transparency Report.",
        deliverables: [
          "Private secret-ballot governance voting goes live",
          "Year 01 inflows, matchday spend & reserves audited",
          "Inaugural Annual Transparency Report published",
        ],
      },
    ],
  },
  closing: {
    eyebrow: "06 / JOIN THE MOVEMENT",
    title: "Four Founders Live. Three Seats Incoming.",
    description:
      "Explore our four provisional membership tiers, read how 100% supporter ownership works, or review open club accountability before gateway launch.",
    highlights: [
      { value: "04 / 07", label: "Active Founding Seats" },
      { value: "100%", label: "Fan-Owned Charter" },
      { value: "₹0", label: "Charged Until Gateway Live" },
    ],
    cardTitle: "Supporter Pathways",
    cardDescription:
      "Register provisional tier interest ahead of payment activation or inspect our plain-language 100% fan-owned governance guide.",
    primaryCta: { label: "Join", href: ROUTES.JOIN },
    secondaryCta: { label: "Ownership", href: ROUTES.FAN_OWNED },
  },
};
