import { FoundingBoardShowcase } from "@/components/founding/FoundingBoardShowcase";
import { FoundingCharterShowcaseSection } from "@/components/founding/FoundingCharterShowcaseSection";
import { FoundingMilestonesTimelineSection } from "@/components/founding/FoundingMilestonesTimelineSection";
import { FoundingStandardsInteractiveSection } from "@/components/founding/FoundingStandardsInteractiveSection";
import { FoundingWingsInteractiveSection } from "@/components/founding/FoundingWingsInteractiveSection";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { FOUNDING_TEAM_DATA } from "@/data/foundingTeam";

export const metadata = {
  title: "Founding Team",
  description:
    "Seven founding seats — four confirmed profiles including ENOMOTIA leadership and three seats queued To Be Announced.",
};

export default function FoundingTeamPage() {
  const { hero, thesis, pillars, principles, milestones } = FOUNDING_TEAM_DATA;

  return (
    <main className="overflow-x-clip bg-background">
      {/* Section 1 Hero + Section 2 Founding Charter Accordion & Overlapping Players */}
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={<FoundingCharterShowcaseSection thesis={thesis} />}
      />

      {/* Section 3: Interactive Master-Detail 7-Founder Board */}
      <FoundingBoardShowcase />

      {/* Section 4A: Interactive Three Operating Wings */}
      <FoundingWingsInteractiveSection pillars={pillars} />

      {/* Section 4B: Interactive Non-Negotiable Standards */}
      <FoundingStandardsInteractiveSection principles={principles} />

      {/* Section 5: Horizontal Player-Silhouette Rollout Milestones */}
      <FoundingMilestonesTimelineSection milestones={milestones} />
    </main>
  );
}
