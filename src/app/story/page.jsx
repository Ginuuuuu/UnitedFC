import { HoveringGradientSection } from "@/components/layout/SectionTransition";
import { JourneyTunnelHero } from "@/components/story/JourneyTunnelHero";

export const metadata = {
  title: "Story & Journey",
  description: "How and where UnitedFC came from — our story and journey.",
};

export default function StoryPage() {
  return (
    <main className="bg-background">
      <JourneyTunnelHero />

      <HoveringGradientSection>
        <section className="mx-auto min-h-[65svh] max-w-[var(--container-max)] bg-transparent px-[var(--section-padding-x)] py-[var(--section-padding-y)]">
          <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Story &amp; Journey
          </p>
          <h2 className="mt-3 font-heading text-[var(--section-title-size)] font-bold text-heading">
            From Humble Pitches to One Club.
          </h2>
          <p className="mt-4 max-w-2xl font-body text-[var(--body-size)] text-text">
            Story &amp; Journey timeline and club milestones will be added in upcoming development
            phases.
          </p>
        </section>
      </HoveringGradientSection>
    </main>
  );
}
