import { ROUTES } from "@/constants";
import type { NavigationConfig } from "@/types";

export const mainNavigation: NavigationConfig = [
  {
    label: "Home",
    href: ROUTES.HOME,
    description: "UnitedFC home page",
  },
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
    label: "Contact Us",
    href: ROUTES.CONTACT,
    description: "Get in touch with UnitedFC",
  },
];
