export const COMMUNITY_VOTING_DATA = {
  hero: {
    word: "community",
    description:
      "Public community suggestion polls open to everyone, alongside private secret ballots gated to voting membership tiers.",
    bullets: [
      "Public voting replacing Instagram comment counts",
      "Live interactive community suggestion tallies",
      "Private secret-ballot governance for paying members",
    ],
  },
  publicSection: {
    eyebrow: "MODE 01 / PUBLIC VOTING",
    title: "Open Community Suggestions.",
    subtitle:
      "Open to all supporters — vote on creative, visual, and matchday community ideas and watch live tallies update immediately instead of counting replies by hand in Instagram comments.",
    polls: [
      {
        id: "kit-accent-direction",
        topic: "KIT STYLE SUGGESTION",
        question: "Which trim detail should define our first supporter training top?",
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
        question: "What should lead our pre-kickoff matchday programme notes?",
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
    ],
  },
  privateSection: {
    eyebrow: "MODE 02 / PRIVATE VOTING",
    title: "Secret Ballot & Election Governance.",
    subtitle:
      "Restricted strictly to verified voting members once club membership activation and payment-gateway onboarding are complete. Individual ballots stay private; only final quorum outcomes publish.",
    gateStatus: {
      label: "CURRENT BALLOT STATUS • LOCKED PENDING MEMBERSHIP GATEWAY",
      detail:
        "Private voting activates the moment paid supporter tiers (Super Fan, Member, Super Member) and registered-entity payments go live. No live election ballots are open yet.",
    },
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
