import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { StoryRoadmapSection } from "@/components/story/StoryRoadmapSection";

export const metadata = {
  title: "Story & Journey",
  description: "How and where UnitedFC came from — our story and stepped club roadmap.",
};

export default function StoryPage() {
  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="journey"
            description="Every ground, matchday chapter, and turning point shaping UnitedFC from day one."
            bullets={[
              "Roots from clay pitches in 2001",
              "Interactive stepped club archive",
              "Twenty-five years toward official league play",
            ]}
          />
        }
        secondSection={<StoryRoadmapSection />}
      />
    </main>
  );
}
