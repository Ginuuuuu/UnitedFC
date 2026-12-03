import { defineLifeline } from "@/lib/lifeline-data";

export const JOURNEY_TIMELINE_HEADER = {
  eyebrow: "OUR TIMELINE",
  title: "Every Chapter of UnitedFC.",
  subtitle: "Scroll, drag, or use arrow keys to move through every season.",
};

export const journeyLifeline = defineLifeline({
  slug: "unitedfc",
  name: "UnitedFC",
  birthYear: 2001,
  endYear: 2026,
  description:
    "How and where UnitedFC came from — from neighborhood dust pitches in 2001 to a full-scale club identity.",
  milestones: {
    2001: {
      id: "founded-2001",
      age: "Y0",
      events: [
        {
          text: "First kickabout on red-clay grounds in Chennai with eleven boots and one stitched ball.",
          image: {
            src: "/images/news-pitch.jpg",
            alt: "UnitedFC grassroots clay pitch origins in 2001",
          },
        },
        "Founding seven players agree on one crest, one kit color, and weekend training before sunrise.",
      ],
      photos: [
        {
          src: "/images/news-pitch.jpg",
          alt: "2001 grassroots pitch",
          x: 0.25,
          y: 26,
          rotate: -3.5,
          width: 175,
        },
      ],
    },
    2006: {
      id: "shield-2006",
      age: "Y5",
      events: [
        {
          text: "Lifted the District Senior Shield unbeaten after six knockout ties under floodlights.",
          image: {
            src: "/images/hero-stadium.jpg",
            alt: "UnitedFC first major knockout shield under stadium lights",
          },
          effect: "fireworks",
        },
        "Established our permanent home ground and Saturday supporter terrace.",
      ],
      photos: [
        {
          src: "/images/hero-stadium.jpg",
          alt: "2006 floodlit shield final",
          x: 0.4,
          y: 34,
          rotate: 2.8,
          width: 185,
        },
      ],
    },
    2012: {
      id: "academy-2012",
      age: "Y11",
      events: [
        {
          text: "Opened the UnitedFC Youth Pathway for U-13, U-15, and U-18 local talent.",
          image: {
            src: "/images/news-academy.jpg",
            alt: "UnitedFC Youth Academy session on fresh turf",
          },
        },
        "First three academy graduates earned senior first-team debuts in the same season.",
      ],
      photos: [
        {
          src: "/images/news-academy.jpg",
          alt: "Youth pathway launch",
          x: 0.3,
          y: 28,
          rotate: -2.2,
          width: 180,
        },
      ],
    },
    2018: {
      id: "identity-2018",
      age: "Y17",
      events: [
        {
          text: "United seven regional squads under the official UnitedFC banner and tactical philosophy.",
          image: {
            src: "/images/about-team.jpg",
            alt: "UnitedFC senior squad pre-match huddle",
          },
        },
        "Adopted high-press positional play and matchday video analysis across every division.",
      ],
      photos: [
        {
          src: "/images/about-team.jpg",
          alt: "Senior squad huddle",
          x: 0.35,
          y: 32,
          rotate: 3.1,
          width: 185,
        },
      ],
    },
    2022: {
      id: "home-2022",
      age: "Y21",
      events: [
        {
          text: "Rebuilt the UnitedFC Arena stand and full-size match pitch for regional derby nights.",
          image: {
            src: "/images/journey-stadium.jpg",
            alt: "UnitedFC home ground bathed in floodlights",
          },
        },
        "Recorded back-to-back top-two finishes with the youngest average XI in the league.",
      ],
      photos: [
        {
          src: "/images/journey-stadium.jpg",
          alt: "UnitedFC matchnight arena",
          x: 0.28,
          y: 26,
          rotate: -3,
          width: 185,
        },
      ],
    },
    2026: {
      id: "chapter-2026",
      age: "Y25",
      events: [
        {
          text: "25 years on from those clay courts: twenty-five+ seasons, 12 trophies, and one club family.",
          image: {
            src: "/images/news-chapter.jpg",
            alt: "UnitedFC silverware and crest in 2026",
          },
          effect: "fireworks",
        },
        "Built on passion. Driven by ambition — click here to celebrate 25 years.",
      ],
      photos: [
        {
          src: "/images/news-chapter.jpg",
          alt: "UnitedFC 2026 silver chapter",
          x: 0.25,
          y: 30,
          rotate: 2.5,
          width: 185,
        },
      ],
    },
  },
});

export const JOURNEY_MILESTONES = journeyLifeline.markers.filter(
  (marker) => marker.events.length > 0,
);
