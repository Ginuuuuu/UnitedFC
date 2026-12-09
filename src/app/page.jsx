import {
  AboutSection,
  ClubVoicesSection,
  HeroSection,
  JourneySection,
  NewsApertureSection,
  ProductsSection,
  QuoteBannerSection,
  SponsorMarqueeSection,
  SquadShowcaseSection,
  StatsSection,
} from "@/components/home";

export const metadata = {
  title: "Home",
  description:
    "United Thamizhagam FC — One Club. One Identity. Built on passion. Driven by ambition.",
};

export default function HomePage() {
  return (
    <main className="bg-background">
      <HeroSection />
      <NewsApertureSection />
      <ProductsSection />
      <QuoteBannerSection />
      <StatsSection />
      <SquadShowcaseSection />
      <AboutSection />
      <JourneySection />
      <ClubVoicesSection />
      <SponsorMarqueeSection />
    </main>
  );
}
