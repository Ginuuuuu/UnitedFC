import {
  AboutSection,
  ClubVoicesSection,
  HeroSection,
  JourneySection,
  NewsSection,
  QuoteBannerSection,
  SponsorMarqueeSection,
  StatsSection,
} from "@/components/home";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";

export const metadata = {
  title: "Home",
  description: "UnitedFC — One Club. One Identity. Built on passion. Driven by ambition.",
};

export default function HomePage() {
  return (
    <main className="bg-background">
      <SectionTransitionPair firstSection={<HeroSection />} secondSection={<AboutSection />} />
      <QuoteBannerSection />
      <StatsSection />
      <JourneySection />
      <NewsSection />
      <ClubVoicesSection />
      <SponsorMarqueeSection />
    </main>
  );
}
