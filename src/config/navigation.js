import { ROUTES } from "@/constants";

export const mainNavigation = [
  {
    label: "Story & Journey",
    href: ROUTES.STORY,
    description: "The history and journey of UnitedFC",
  },
  {
    label: "Founding Team",
    href: ROUTES.FOUNDING_TEAM,
    description: "The founders behind UnitedFC",
  },
  {
    label: "Squad",
    href: ROUTES.SQUAD,
    description: "UnitedFC squad overview",
  },
  {
    label: "DIVUP",
    href: ROUTES.DIVUP,
    description: "DIVUP explainer, statistics, past game and next game information",
  },
  {
    label: "News",
    href: ROUTES.NEWS,
    description: "Official UnitedFC match logs, squad updates, and club announcements",
  },
  {
    label: "Contact Us",
    href: ROUTES.CONTACT,
    description: "Get in touch with UnitedFC",
  },
];

export const footerColumns = [
  {
    heading: "Club",
    links: [
      { label: "Home", href: ROUTES.HOME },
      { label: "Story & Journey", href: ROUTES.STORY },
      { label: "Founding Team", href: ROUTES.FOUNDING_TEAM },
      { label: "Squad", href: ROUTES.SQUAD },
    ],
  },
  {
    heading: "DIVUP",
    links: [
      { label: "DIVUP Explainer", href: ROUTES.DIVUP },
      { label: "Statistics", href: ROUTES.DIVUP },
      { label: "Past Games", href: ROUTES.DIVUP },
      { label: "Next Game", href: ROUTES.DIVUP },
    ],
  },
  {
    heading: "Heritage",
    links: [
      { label: "Our Roots", href: ROUTES.STORY },
      { label: "Club Timeline", href: ROUTES.STORY },
      { label: "Leadership", href: ROUTES.FOUNDING_TEAM },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "First Team", href: ROUTES.SQUAD },
      { label: "Latest News", href: ROUTES.HOME },
      { label: "Club Identity", href: ROUTES.HOME },
      { label: "Volunteers", href: `${ROUTES.CONTACT}#volunteers` },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Contact Us", href: ROUTES.CONTACT },
      { label: "Club Inquiries", href: ROUTES.CONTACT },
    ],
  },
];
