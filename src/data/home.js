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
  eyebrow: "About the Club",
  titleLines: ["A Legacy", "That Lives On."],
  description: "UnitedFC is more than a club — it's a community, a culture and a family.",
  ctaLabel: "Learn More",
  ctaHref: ROUTES.FOUNDING_TEAM,
  image: "/images/about-team.jpg",
  imageAlt: "UnitedFC players gathered together in a team huddle on the pitch",
};

export const CLUB_STATS = [
  { value: "25+", label: "Years of Glory" },
  { value: "12", label: "Trophies" },
  { value: "1", label: "Club Family" },
];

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
