import {
  ClubVoicesSection,
  HeroSection,
  HomePathwaySquadStage,
  JourneySection,
  NewsApertureSection,
  ProductsSection,
  QuoteBannerSection,
  SponsorMarqueeSection,
} from "@/components/home";

export const metadata = {
  title: "Home",
  description:
    "United Thamizhagam FC — One Club. One Identity. Built on passion. Driven by ambition.",
};

export default function HomePage() {
  return (
    <main className="overflow-x-clip bg-background">
      <HeroSection />
      <NewsApertureSection />
      <ProductsSection />
      <QuoteBannerSection />
      <HomePathwaySquadStage />
      <ClubVoicesSection />
      <JourneySection />
      <SponsorMarqueeSection />
    </main>
  );
}
