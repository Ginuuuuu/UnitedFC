export const siteConfig = {
  name: "UnitedFC",
  shortName: "UnitedFC",
  description: "Official website of UnitedFC.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
