import { ROUTES } from "@/constants";

export const FOUNDING_TEAM_DATA = {
  hero: {
    eyebrow: "PROJECT 2047 • LEADERSHIP & ARCHITECTS",
    title: "FOUNDING TEAM. ZERO GATEKEEPING.",
    subtitle:
      "Built like a disciplined tech venture, played with full Tamil grassroots grit — no fake corporate fluff, no NPC energy, just receipts on and off the pitch.",
  },
  thesis: {
    eyebrow: "01 / OPERATING THESIS",
    title: "Why we started from scratch instead of chasing shortcuts.",
    description:
      "Most upcoming clubs talk big on social feeds and ghost by Matchday 4. United Thamizhagam FC runs like a tight front office: transparent match records, merit-based minutes, structured ten-match DIVUP cycles, and zero politics over team selection.",
    metrics: [
      { value: "2047", label: "Long-Horizon Club Roadmap" },
      { value: "05", label: "Internal DIVUP Tiers Before CFA" },
      { value: "100%", label: "Merit-First Squad Selection" },
      { value: "00", label: "Free Rides or Ego Passes" },
    ],
  },
  leaders: {
    eyebrow: "02 / BOARD & OPERATIONS",
    title: "The People Keeping the Lights On.",
    subtitle:
      "Founders, sporting brains, operations leads, and content builders putting real work behind every ninety minutes.",
    members: [
      {
        index: "01",
        name: "Aravindhan Selvam",
        role: "Club President & Vision Lead",
        focus: "Governance, CFA Roadmap & Institutional Partnerships",
        bio: "Architect behind Project 2047. Focused on turning local clay-pitch hustle into a financially clean, league-ready football institution — low-key obsessed with long-term structure.",
      },
      {
        index: "02",
        name: "Karthik Subramanian",
        role: "Head of Football Operations",
        focus: "Match Logistics, Opposition Shortlists & DIVUP Compliance",
        bio: "Runs fixture verification, pitch bookings, referee standards, and post-match scorecards. If a friendly isn't logged before kickoff, it doesn't count — simple as.",
      },
      {
        index: "03",
        name: "Pranav Narayanan",
        role: "Sporting & Recruitment Director",
        focus: "Squad Architecture, Scouting & Tactical Identity",
        bio: "Oversees player trials and positional profiling. Zero hype bias — tracks stamina, pressing triggers, and work rate when legs get heavy after minute seventy.",
      },
      {
        index: "04",
        name: "Vigneshwaran Raj",
        role: "Academy & Youth Pathway Director",
        focus: "U-15 / U-18 Development & Street-to-Pitch Scouting",
        bio: "Bridges local neighbourhood ballers into 11-a-side tactical shape without coaching away their flair. Certified anti-boringly-safe-backpass advocate.",
      },
      {
        index: "05",
        name: "Divya Darshini",
        role: "Brand, Media & Matchday Chief",
        focus: "Creative Direction, Supporter Culture & Digital Presence",
        bio: "Leads visual storytelling, matchday reels, and transparent supporter updates. Makes grassroots Tamil football look as sharp as top-flight cinema.",
      },
      {
        index: "06",
        name: "Santhosh Kumar",
        role: "Community & Volunteers Lead",
        focus: "Matchday Crew, Supporter Polls & Grassroots Outreach",
        bio: "Coordinates volunteers on touchlines, hydration stations, kit logistics, and supporter voting nights — proof that real clubs are powered by their people.",
      },
    ],
  },
  principles: {
    eyebrow: "03 / FRONT-OFFICE STANDARDS",
    title: "Non-Negotiables Inside the Crest.",
    items: [
      {
        code: "STD-01",
        title: "Receipts Over Talks",
        detail:
          "Every promise backs into a public match log, verified scoreline, or completed training block.",
      },
      {
        code: "STD-02",
        title: "Main Character Accountability",
        detail:
          "Show up early, respect the kit, run for the teammate beside you — ego gets subbed off at halftime.",
      },
      {
        code: "STD-03",
        title: "Corporate Clarity, Street Soul",
        detail:
          "Structured calendars, crisp reporting, and sponsor readiness paired with unfiltered touchline passion.",
      },
      {
        code: "STD-04",
        title: "No Gatekeeping Allowed",
        detail:
          "Any player, volunteer, or coach who brings discipline and hunger gets a fair shot in the building.",
      },
    ],
  },
};

export const SQUAD_DATA = {
  hero: {
    eyebrow: "FIRST TEAM ROSTER • DIVUP5 SEASON 01",
    title: "LOCKED IN FOR NINETY MINUTES.",
    subtitle:
      "Zero passengers, high-tempo pressing, and clean ball progression — twenty-one squad players ready to cook from the first whistle.",
  },
  featured: {
    headline: "Get to know the squad behind the crest. Ballers, grinders, and matchwinners.",
    note: "We're a locked-in football bunch who take matchday seriously. Just not our ego.",
    closingPrimary: "Every player committed from",
    closingHighlight: "first whistle to final minute.",
    discoverTitle: "Discover team UnitedFC",
    discoverBody:
      "Meet the players, discipline, and matchday culture keeping our football sharp and our nights loud.",
    discoverLabel: "Explore Full Directory",
    members: [
      {
        number: "01",
        name: "Dinesh Pandiyan",
        role: "Sweeper Keeper",
        meta: "GK • Right Foot",
        kpiValue: "84%",
        kpiLabel: "Save rate and box distribution across 14 fixtures.",
        image: "/images/squad/player-1.jpg",
      },
      {
        number: "04",
        name: "Mithun Chakravarthy",
        role: "Center Back (C)",
        meta: "DEF • Right Foot",
        kpiValue: "91%",
        kpiLabel: "Aerial & ground duel win rate in high-line games.",
        image: "/images/squad/player-2.jpg",
      },
      {
        number: "06",
        name: "Surya Prakash",
        role: "Deep Holding 6",
        meta: "MID • Right Foot",
        kpiValue: "93%",
        kpiLabel: "Progressive pass accuracy under high press.",
        image: "/images/squad/player-3.jpg",
      },
      {
        number: "09",
        name: "Vikramaditya S.",
        role: "Center Forward",
        meta: "FWD • Right Foot",
        kpiValue: "18+",
        kpiLabel: "Goal involvements across DIVUP league nights.",
        image: "/images/squad/player-4.jpg",
      },
      {
        number: "05",
        name: "Nithish Babu K.",
        role: "Ball-Playing CB",
        meta: "DEF • Left Foot",
        kpiValue: "89%",
        kpiLabel: "Line-breaking passes from defensive build-up.",
        image: "/images/squad/player-5.jpg",
      },
      {
        number: "10",
        name: "Roshan Dev",
        role: "Attacking Midfielder",
        meta: "MID • Left Foot",
        kpiValue: "34",
        kpiLabel: "Chances created from half-space combinations.",
        image: "/images/squad/player-6.jpg",
      },
      {
        number: "07",
        name: "Yuvan Shankar",
        role: "Right Winger",
        meta: "FWD • Left Foot",
        kpiValue: "76%",
        kpiLabel: "Successful final-third take-ons & cutbacks.",
        image: "/images/squad/player-7.jpg",
      },
      {
        number: "08",
        name: "Kavin Arasu",
        role: "Box-to-Box 8",
        meta: "MID • Right Foot",
        kpiValue: "11.4",
        kpiLabel: "Kilometres covered per matchday in midfield.",
        image: "/images/squad/player-8.jpg",
      },
      {
        number: "02",
        name: "Gowtham Sekar",
        role: "Inverted Right Back",
        meta: "DEF • Right Foot",
        kpiValue: "29",
        kpiLabel: "High recoveries & final-third crosses delivered.",
        image: "/images/squad/player-9.jpg",
      },
      {
        number: "03",
        name: "Saravanan Elango",
        role: "Wing Back",
        meta: "DEF • Left Foot",
        kpiValue: "86%",
        kpiLabel: "Back-post defensive interceptions & transitions.",
        image: "/images/squad/player-10.jpg",
      },
      {
        number: "11",
        name: "Deepak Varma",
        role: "Left Inside Forward",
        meta: "FWD • Right Foot",
        kpiValue: "14+",
        kpiLabel: "Direct goal contributions off the left flank.",
        image: "/images/squad/player-11.jpg",
      },
      {
        number: "13",
        name: "Harish Murali",
        role: "Wide Forward",
        meta: "FWD • Left Foot",
        kpiValue: "22",
        kpiLabel: "Progressive carries & shots on target created.",
        image: "/images/squad/player-12.jpg",
      },
    ],
  },
  system: {
    eyebrow: "01 / TACTICAL IDENTITY",
    title: "How UnitedFC Sets Up On Matchday.",
    description:
      "Built around a fluid 4-3-3 vertical press that squeezes midfield pockets and attacks half-spaces directly. Training sessions lock tactical triggers twice a week alongside matchday conditioning.",
    specs: [
      { label: "BASE SHAPE", value: "4-3-3 Press" },
      { label: "AVG SQUAD AGE", value: "21.4 YRS" },
      { label: "SEASON TARGET", value: "18+ PTS" },
      { label: "WEEKLY LOAD", value: "3 SESSIONS" },
    ],
  },
  roster: {
    eyebrow: "02 / REGISTERED PLAYERS",
    title: "First Team Directory.",
    subtitle: "Filter by unit across the matchday squad.",
    positions: ["ALL", "GOALKEEPERS", "DEFENDERS", "MIDFIELDERS", "FORWARDS"],
    players: [
      {
        number: "01",
        name: "Dinesh Pandiyan",
        unit: "GOALKEEPERS",
        role: "Sweeper Keeper",
        foot: "Right",
        note: "Calm distributor under high press; talks nonstop organizing backline lines.",
      },
      {
        number: "13",
        name: "Harish Murali",
        unit: "GOALKEEPERS",
        role: "Shot Stopper",
        foot: "Left",
        note: "Quick reflexes inside the six-yard box with elite penalty instincts.",
      },
      {
        number: "02",
        name: "Gowtham Sekar",
        unit: "DEFENDERS",
        role: "Right Back",
        foot: "Right",
        note: "Overlaps all day with zero stamina bar depletion; clean early crosses.",
      },
      {
        number: "04",
        name: "Mithun Chakravarthy",
        unit: "DEFENDERS",
        role: "Center Back (C)",
        foot: "Right",
        note: "Line leader and aerial magnet; shuts down counter-attacks before they start.",
      },
      {
        number: "05",
        name: "Nithish Babu K.",
        unit: "DEFENDERS",
        role: "Ball-Playing CB",
        foot: "Left",
        note: "Breaks midfield lines with diagonal switches and composure on the ball.",
      },
      {
        number: "03",
        name: "Saravanan Elango",
        unit: "DEFENDERS",
        role: "Inverted Fullback",
        foot: "Left",
        note: "Steps smoothly into central midfield build-up without breaking structure.",
      },
      {
        number: "15",
        name: "Bala Murugan",
        unit: "DEFENDERS",
        role: "Center Back",
        foot: "Right",
        note: "No-nonsense 1v1 defender; recovers pace fast when lines sit high.",
      },
      {
        number: "06",
        name: "Surya Prakash",
        unit: "MIDFIELDERS",
        role: "Deep Holding 6",
        foot: "Right",
        note: "Press-resistant anchor who dictates tempo like his heartbeat stays at 60 bpm.",
      },
      {
        number: "08",
        name: "Kavin Arasu",
        unit: "MIDFIELDERS",
        role: "Box-to-Box 8",
        foot: "Right",
        note: "Zero chill off the ball — wins tackles in minute ten and arrives late in minute eighty-five.",
      },
      {
        number: "10",
        name: "Roshan Dev",
        unit: "MIDFIELDERS",
        role: "Attacking Midfielder",
        foot: "Left",
        note: "Thread-the-needle passer in tight pockets; thrives where space looks fake.",
      },
      {
        number: "16",
        name: "Ajith Kumar R.",
        unit: "MIDFIELDERS",
        role: "Mezzala",
        foot: "Right",
        note: "Carries the ball cleanly upfield under double teams.",
      },
      {
        number: "07",
        name: "Yuvan Shankar",
        unit: "FORWARDS",
        role: "Right Winger",
        foot: "Left",
        note: "Cuts inside cleanly onto his left; serious end-product mentality.",
      },
      {
        number: "11",
        name: "Deepak Varma",
        unit: "FORWARDS",
        role: "Left Inside Forward",
        foot: "Right",
        note: "Direct 1v1 runner who attacks defenders on sight without hesitation.",
      },
      {
        number: "09",
        name: "Vikramaditya S.",
        unit: "FORWARDS",
        role: "Center Forward",
        foot: "Right",
        note: "Clinical back-to-goal link player; lives in the six-yard danger zone.",
      },
      {
        number: "19",
        name: "Praveen Antony",
        unit: "FORWARDS",
        role: "Impact Striker",
        foot: "Right",
        note: "Pure chaos off the bench against tired center backs.",
      },
    ],
  },
  trialsBanner: {
    eyebrow: "OPEN SELECTION",
    title: "Think You Belong in This Dressing Room?",
    description:
      "We run open competitive trials before every new ten-match DIVUP cycle. Bring boots, fitness, and zero excuses.",
    ctaLabel: "Apply for Trials",
    ctaHref: ROUTES.CONTACT,
  },
};

export const CONTACT_DATA = {
  hero: {
    eyebrow: "CLUB HQ • CONNECT WITH UNITEDFC",
    title: "SLIDE IN. LET'S BUILD SOMETHING REAL.",
    subtitle:
      "Trials, volunteers, opposition fixtures, or brand partnerships — fast corporate turnaround with zero runaround.",
  },
  desks: {
    eyebrow: "01 / DIRECT CHANNELS",
    title: "Reach the Exact Desk You Need.",
    items: [
      {
        code: "DESK-01",
        title: "General Club & Corporate Inquiries",
        detail: "hello@unitedfc.club",
        meta: "Response SLA: Within 24 business hours",
      },
      {
        code: "DESK-02",
        title: "Friendly Match & Opposition Bookings",
        detail: "fixtures@unitedfc.club",
        meta: "11-a-side DIVUP qualifying match scheduling",
      },
      {
        code: "DESK-03",
        title: "Volunteers & Matchday Crew",
        detail: "volunteers@unitedfc.club",
        meta: "Touchline operations, media reels & fan zone",
      },
      {
        code: "DESK-04",
        title: "Training Base & Matchday HQ",
        detail: "Chennai Grassroots Complex, Tamil Nadu",
        meta: "Weekend training & matchday operations",
      },
    ],
  },
  tracks: [
    "Matchday Volunteers",
    "Open Squad Trials",
    "Friendly Fixture Request",
    "Brand & Partnership",
    "General Club Inquiry",
  ],
  volunteers: {
    id: "volunteers",
    eyebrow: "02 / VOLUNTEERS PROGRAM",
    title: "Run the Matchday With Us.",
    subtitle:
      "Big-club atmosphere does not build itself. Our volunteer crew keeps touchlines crisp, cameras rolling, and supporters locked in — no gatekeeping, real sports-ops experience.",
    roles: [
      {
        number: "01",
        title: "Touchline & Match Operations",
        description:
          "Manage equipment zones, match balls, hydration benches, scoreboard updates, and referee hospitality from warm-up to full-time.",
      },
      {
        number: "02",
        title: "Media, Photo & Reels Crew",
        description:
          "Shoot touchline clips, post-match locker reactions, and rapid vertical cuts that give grassroots players big-stadium shine.",
      },
      {
        number: "03",
        title: "Stats & Performance Logging",
        description:
          "Track possession intervals, shot zones, substitutions, and official DIVUP ten-match verification records live from the sidelines.",
      },
      {
        number: "04",
        title: "Community & Fan Zone Hosts",
        description:
          "Run supporter check-ins, matchday chants, opponent polls, and first-time visitor welcomes with immaculate club energy.",
      },
    ],
  },
};
