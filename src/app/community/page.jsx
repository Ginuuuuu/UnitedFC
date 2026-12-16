import {
  CommunityRoutineSection,
  PrivateBallotGateSection,
  SeasonalCadenceSection,
} from "@/components/community/CommunitySections";
import { CommunityVotingBoard } from "@/components/community/CommunityVotingBoard";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { COMMUNITY_VOTING_DATA } from "@/data/community";

export const metadata = {
  title: "Community Routine",
  description:
    "Four open supporter suggestion polls, seasonal proposal standards, and secret-ballot governance tiers for United Thamizhagam FC.",
};

export default function CommunityPage() {
  const { hero, communityRoutine, privateSection } = COMMUNITY_VOTING_DATA;

  return (
    <main className="overflow-x-clip bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={<CommunityVotingBoard />}
      />

      <CommunityRoutineSection communityRoutine={communityRoutine} />

      <SeasonalCadenceSection seasonalSchedule={communityRoutine.seasonalSchedule} />

      <PrivateBallotGateSection privateSection={privateSection} />
    </main>
  );
}
