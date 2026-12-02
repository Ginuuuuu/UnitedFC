import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "UnitedFC",
  shortName: "UnitedFC",
  description: "Official website of UnitedFC.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
