import { ROUTES } from "@/constants";

export const HERO_DATA = {
  eyebrow: "More Than a Football Club",
  titleLines: ["One Club.", "One Identity."],
  subtitle: "Built on passion. Driven by ambition.",
  ctaLabel: "Explore Our Story",
  ctaHref: ROUTES.STORY,
  image: "/images/journey-stadium.jpg",
  imageAlt: "Supporters filling the stadium tiers on match night",
  revealImage: "/images/hero-stadium.jpg",
};

export const ABOUT_SLIDES = [
  {
    eyebrow: "Club News • Dec 2026",
    title: "UnitedFC Prepares for Inaugural DIVUP5 Season",
    description:
      "United Thamizhagam FC steps onto the pitch for a ten-match competitive campaign — building squad chemistry, tactical discipline, and matchday culture from day one.",
    ctaLabel: "Follow the Campaign",
    ctaHref: ROUTES.DIVUP,
    src: "/images/news-pitch.jpg",
    imageAlt: "UnitedFC match football on the pitch ahead of the DIVUP5 kickoff",
  },
  {
    eyebrow: "Club News • Academy Pathway",
    title: "UnitedFC Launches Chennai Youth Conditioning Block",
    description:
      "Bi-weekly tactical development sessions open for U-18 and U-21 players focused on high-tempo pressing triggers, positional rotations, and match video review.",
    ctaLabel: "Explore News Updates",
    ctaHref: ROUTES.NEWS,
    src: "/images/news-academy.jpg",
    imageAlt: "Players preparing on pitch beside match footballs for youth training",
  },
  {
    eyebrow: "Club News • Road to CFA",
    title: "Matchday Operations & Open Trial Schedule Confirmed",
    description:
      "Full front-office governance, volunteer touchline crews, and competitive 11-a-side selection windows lock in ahead of our next qualifying ten-match block.",
    ctaLabel: "View Trial Schedule",
    ctaHref: ROUTES.SQUAD,
    src: "/images/news-chapter.jpg",
    imageAlt: "Championship silverware and official match football on turf before kickoff",
  },
];

export const CLUB_STATS = [
  { value: "25+", label: "Years of Glory" },
  { value: "12", label: "Trophies" },
  { value: "1", label: "Club Family" },
];

export const CLUB_REEL_IMAGES = [
  "/images/reel/action-01.jpg",
  "/images/reel/action-02.jpg",
  "/images/reel/action-03.jpg",
  "/images/reel/action-04.jpg",
  "/images/reel/action-05.jpg",
  "/images/reel/action-06.jpg",
  "/images/reel/action-07.jpg",
  "/images/reel/action-08.jpg",
  "/images/reel/action-09.jpg",
  "/images/reel/action-10.jpg",
  "/images/reel/action-11.jpg",
  "/images/reel/action-12.jpg",
  "/images/reel/action-13.jpg",
  "/images/reel/action-14.jpg",
  "/images/reel/action-15.jpg",
  "/images/reel/action-16.jpg",
  "/images/reel/action-17.jpg",
  "/images/reel/action-18.jpg",
  "/images/reel/action-19.jpg",
  "/images/reel/action-20.jpg",
  "/images/reel/action-21.jpg",
  "/images/reel/action-22.jpg",
  "/images/reel/action-23.jpg",
  "/images/reel/action-24.jpg",
  "/images/reel/action-25.jpg",
  "/images/reel/action-26.jpg",
  "/images/reel/action-27.jpg",
  "/images/reel/action-28.jpg",
  "/images/reel/action-29.jpg",
  "/images/reel/action-30.jpg",
  "/images/about-team.jpg",
  "/images/news-pitch.jpg",
  "/images/news-academy.jpg",
  "/images/news-chapter.jpg",
  "/images/journey-stadium.jpg",
];

export const CLUB_PRODUCTS = {
  eyebrow: "OFFICIAL KIT & MERCH",
  title: "Wear the Crest on Matchday.",
  subtitle: "Engineered in deep maroon and champagne sand for players and supporters.",
  items: [
    {
      id: "player-edition",
      badge: "PLAYER EDITION • 2026",
      name: "UnitedFC Official Home Match Jersey",
      price: "₹2,499",
      description:
        "Lightweight breathable match-knit cut worn by the first team across ten-match DIVUP5 nights.",
      specs: "Laser-cut ventilation • Heat-applied crest • Slim match fit",
      image: "/images/merch/player-jersey.png",
      imageAlt: "UnitedFC Official Player Edition Home Match Jersey in deep maroon",
      ctaHref: ROUTES.CONTACT,
      ctaLabel: "Order Player Edition",
    },
    {
      id: "fan-edition",
      badge: "FAN EDITION • 2026",
      name: "UnitedFC Fan Edition Supporter Jersey",
      price: "₹1,299",
      description:
        "Everyday stadium comfort in warm ivory and champagne trim built for Saturday terrace chants.",
      specs: "Combed supporter weave • Embroidered crest • Relaxed terrace fit",
      image: "/images/merch/fan-jersey.png",
      imageAlt: "UnitedFC Fan Edition Supporter Jersey in warm ivory and maroon trim",
      ctaHref: ROUTES.CONTACT,
      ctaLabel: "Order Fan Edition",
    },
  ],
};

export const HOME_SQUAD_LINEUP = {
  eyebrow: "2026 MATCHDAY LINEUP",
  headline: "THE SQUAD",
  ctaLabel: "Explore Full Squad →",
  ctaHref: ROUTES.SQUAD,
  players: [
    {
      number: "01",
      name: "Dinesh Pandiyan",
      position: "Sweeper Keeper",
      image: "/images/squad/cutout-p1.png",
    },
    {
      number: "04",
      name: "Mithun Chakravarthy",
      position: "Center Back (C)",
      image: "/images/squad/cutout-p2.png",
    },
    {
      number: "06",
      name: "Surya Prakash",
      position: "Deep Holding 6",
      image: "/images/squad/cutout-p3.png",
    },
  ],
};

export const FOOTBALL_SPONSORS = {
  eyebrow: "Global Football Standards",
  title: "Built Beside the Game's Biggest Partners",
  rowOne: [
    { name: "ENOMOTIA", tag: "Founding Club Partner" },
    { name: "NIKE", tag: "Performance" },
    { name: "ADIDAS", tag: "Match Kits" },
  ],
  rowTwo: [
    { name: "ROLEX", tag: "Official Timekeeper" },
    { name: "REDTAPE", tag: "Team Footwear & Travel" },
    { name: "EMIRATES", tag: "Global Aviation Partner" },
  ],
};

export const QUOTE_DATA = {
  eyebrow: "Touchline Truth",
  quote:
    "Every established club treats an upcoming team like a warm-up fixture — right up until minute eighty, when they are time-wasting at the corner flag.",
  attribution: "UnitedFC • Still Taking Notes",
};

export const JOURNEY_DATA = {
  eyebrow: "Our Journey",
  titleLines: ["From Our Roots", "to Greater Heights."],
  description: "A journey of dedication, teamwork and unbreakable spirit.",
  ctaLabel: "Discover Our History",
  ctaHref: ROUTES.STORY,
  image: "/images/journey-stadium.jpg",
  imageAlt: "Football stadium and packed stands at match night",
};

export const CLUB_VOICES = [
  {
    name: "Mithun",
    role: "Club Captain & Defense",
    mark: "unitedfc",
    image: "/images/voices/cutout-1.png",
    segments: [
      { text: "The real ", highlight: true },
      { text: "strength of UnitedFC ", highlight: false },
      { text: "is the dressing room. It's like ", highlight: true },
      { text: "having 22 ", highlight: false },
      { text: "brothers on ", highlight: true },
      { text: "match night.", highlight: false },
    ],
  },
  {
    name: "Surya Prakash",
    role: "Deep Holding Midfielder",
    mark: "divup",
    image: "/images/voices/cutout-2.png",
    segments: [
      { text: "Every fixture ", highlight: true },
      { text: "under the floodlights ", highlight: false },
      { text: "tests ten months of ", highlight: true },
      { text: "tactical discipline ", highlight: false },
      { text: "until the ", highlight: true },
      { text: "final whistle.", highlight: false },
    ],
  },
  {
    name: "Dinesh Pandiyan",
    role: "First Team Goalkeeper",
    mark: "enomotia",
    image: "/images/voices/cutout-3.png",
    segments: [
      { text: "Clean sheets ", highlight: true },
      { text: "begin long before ", highlight: false },
      { text: "kickoff — inside ", highlight: true },
      { text: "Chennai sessions ", highlight: false },
      { text: "built on ", highlight: true },
      { text: "zero shortcuts.", highlight: false },
    ],
  },
  {
    name: "Arjun Tamizh",
    role: "Sporting Strategy",
    mark: "project2047",
    image: "/images/voices/cutout-4.png",
    segments: [
      { text: "One badge ", highlight: true },
      { text: "forged from grassroots ", highlight: false },
      { text: "ambition, proving ", highlight: true },
      { text: "talent meets ", highlight: false },
      { text: "structure on ", highlight: true },
      { text: "every pitch.", highlight: false },
    ],
  },
];

export const CLUB_ECOSYSTEM_DATA = {
  zoomBannerWord: "UNITED FC",
  crestSrc: "/images/united-crest.png",
  crestAlt: "United Thamizhagam FC Official Crest",
  signature: "United Forever",
  partnerNode: {
    eyebrow: "OFFICIAL PARTNER",
    name: "ENOMOTIA",
    description:
      "Title strategic partner powering club governance, squad analytics & Project 2047.",
  },
  divupNode: {
    eyebrow: "04 / COMPETITIVE PATHWAY",
    title: "DIVUP 10-Match Block",
    description:
      "Five merit divisions pushing ten high-tempo fixtures toward official league play.",
    image: "/images/news-chapter.jpg",
    imageAlt: "Championship silverware and official football on matchday turf",
  },
  attackStrategy: {
    eyebrow: "01 / ATTACK STRATEGY",
    title: "Vertical Wing Overloads",
    description:
      "Half-space third-man sprints, fast 3-pass switches, and front-three high pressing.",
    image: "/images/news-academy.jpg",
    imageAlt: "Match football and player boots on turf",
  },
  tempoPressing: {
    eyebrow: "02 / MATCHDAY TEMPO",
    title: "5-Second Recovery Press",
    description:
      "Immediate counter-pressing traps upon turnover, locking opposition inside wide lanes.",
    image: "/images/news-pitch.jpg",
    imageAlt: "Match football poised cleanly on natural green pitch",
  },
  defenseStrategy: {
    eyebrow: "03 / DEFENSE STRATEGY",
    title: "Compact Block & Trap",
    description:
      "30m vertical compactness, touchline pressing traps, and decisive near-post structure.",
    image: "/images/about-team.jpg",
    imageAlt: "UnitedFC squad grouped together before kickoff",
  },
  bestPlayer: {
    eyebrow: "05 / BEST PLAYER OF THE WEEK",
    name: "Karthik",
    meta: "Forward • #09 • 9.2 MVP",
    stats: "2 Goals • 1 Assist • 11.4 km",
    description: "Two clinical finishes inside the six-yard box sealed three points.",
    image: "/images/squad/player-1.jpg",
    imageAlt: "Karthik — Best Player of the Week",
  },
  keeperCommand: {
    eyebrow: "06 / GOALKEEPING & SET PIECES",
    title: "Box Command & Sweeping",
    description:
      "Sweeper-keeper distribution splitting midfields alongside rehearsed attacking corners.",
    image: "/images/squad/player-4.jpg",
    imageAlt: "UnitedFC goalkeeper distributing play cleanly",
  },
  fanClub: {
    eyebrow: "07 / FAN CLUB",
    title: "Chennai Twelfth Man",
    description:
      "Matchday brass drums, hand-painted tifos, away convoys, and open community pitch nights.",
    image: "/images/journey-stadium.jpg",
    imageAlt: "Supporters filling the stadium stands on match night",
  },
};
