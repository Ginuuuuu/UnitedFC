import { ROUTES } from "@/constants";

export const HERO_DATA = {
  eyebrow: "More Than a Football Club",
  titleLines: ["One Club.", "One Identity."],
  subtitle: "Built on passion. Driven by ambition.",
  ctaLabel: "Explore Our Story",
  ctaHref: ROUTES.STORY,
  image: "/images/hero-stadium.jpg",
  imageAlt: "Packed football stadium illuminated under night floodlights",
};

export const ABOUT_DATA = {
  eyebrow: "Club News • Dec 2026",
  title: "UnitedFC Prepares for Inaugural DIVUP5 Season",
  description:
    "United Thamizhagam FC steps onto the pitch for a ten-match competitive campaign — building squad chemistry, tactical discipline, and matchday culture from day one.",
  ctaLabel: "Follow the Campaign",
  ctaHref: ROUTES.DIVUP,
  image: "/images/news-pitch.jpg",
  imageAlt: "UnitedFC match football on the pitch ahead of the DIVUP5 kickoff",
};

export const CLUB_STATS = [
  { value: "25+", label: "Years of Glory" },
  { value: "12", label: "Trophies" },
  { value: "1", label: "Club Family" },
];

export const CLUB_REEL_IMAGES = [
  "/images/about-team.jpg",
  "/images/news-pitch.jpg",
  "/images/news-academy.jpg",
  "/images/news-chapter.jpg",
  "/images/journey-stadium.jpg",
  "/images/hero-stadium.jpg",
];

export const FOOTBALL_SPONSORS = {
  eyebrow: "Global Football Standards",
  title: "Built Beside the Game's Biggest Partners",
  rowOne: [
    { name: "ADIDAS", tag: "Match Kits" },
    { name: "NIKE", tag: "Performance" },
    { name: "PUMA", tag: "Footwear" },
    { name: "EMIRATES", tag: "Aviation Partner" },
    { name: "QATAR AIRWAYS", tag: "Global Carrier" },
    { name: "ETIHAD AIRWAYS", tag: "Stadium Partner" },
  ],
  rowTwo: [
    { name: "STANDARD CHARTERED", tag: "Banking" },
    { name: "SPOTIFY", tag: "Audio & Culture" },
    { name: "RAKUTEN", tag: "Technology" },
    { name: "UMBRO", tag: "Heritage Apparel" },
    { name: "NEW BALANCE", tag: "Training Gear" },
    { name: "JEEP", tag: "Mobility" },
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

export const NEWS_DATA = {
  heading: "Latest News",
  ctaLabel: "View All News",
  ctaHref: ROUTES.DIVUP,
  items: [
    {
      date: "Dec 1, 2025",
      title: "UnitedFC Announces New Academy Program",
      image: "/images/news-academy.jpg",
      alt: "Football boots and match ball on turf before training",
    },
    {
      date: "Nov 28, 2025",
      title: "A New Chapter for UnitedFC",
      image: "/images/news-chapter.jpg",
      alt: "Championship trophy and match ball on the pitch",
    },
    {
      date: "Nov 20, 2025",
      title: "Our Fans, Our Strength",
      image: "/images/news-pitch.jpg",
      alt: "Match ball ready on the pitch under dramatic stadium sky",
    },
  ],
};
