import { JoinFaqSection } from "@/components/join/JoinFaqSection";
import { JoinRegistrationSection } from "@/components/join/JoinRegistrationSection";
import { MembershipShowcase } from "@/components/join/MembershipShowcase";
import { OnboardingTrackSection } from "@/components/join/OnboardingTrackSection";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";

export const metadata = {
  title: "Join the Club",
  description:
    "Four provisional membership tiers (Fan, Super Fan, Member, Super Member), interactive rights comparison, pre-launch onboarding steps, supporter sign-up, and governance FAQs.",
};

export default function JoinPage() {
  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="wanna join"
            description="Four provisional membership tiers for our 100% fan-owned club — compare voting rights, switch billing cycles, and register supporter interest ahead of gateway launch."
            bullets={[
              "Fan (Free) to Super Member (₹50,000/yr)",
              "Provisional draft policy • Not yet finalized by ENOMOTIA",
              "Zero online charging until gateway setup goes live",
            ]}
          />
        }
        secondSection={<MembershipShowcase />}
      />

      <OnboardingTrackSection />

      <JoinRegistrationSection />

      <JoinFaqSection />
    </main>
  );
}
