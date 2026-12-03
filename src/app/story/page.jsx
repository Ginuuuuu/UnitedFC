import { JourneyTunnelHero } from "@/components/story/JourneyTunnelHero";
import { Lifeline } from "@/components/ui/Lifeline";
import { journeyLifeline, JOURNEY_TIMELINE_HEADER } from "@/data/journey";

export const metadata = {
  title: "Story & Journey",
  description: "How and where UnitedFC came from — our story and scroll-driven club timeline.",
};

export default function StoryPage() {
  return (
    <main className="bg-background">
      <JourneyTunnelHero />

      <section
        aria-label={JOURNEY_TIMELINE_HEADER.title}
        className="mx-auto w-full bg-background pt-12 md:pt-16"
      >
        <div className="mx-auto max-w-[1152px] px-6 pb-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
            {JOURNEY_TIMELINE_HEADER.eyebrow}
          </p>
          <h2 className="mt-2 font-[var(--font-heading)] text-2xl font-bold tracking-tight text-heading md:text-4xl">
            {JOURNEY_TIMELINE_HEADER.title}
          </h2>
          <p className="mt-2 text-sm text-text">{JOURNEY_TIMELINE_HEADER.subtitle}</p>
        </div>

        <div className="h-[74svh] min-h-[540px] w-full">
          <Lifeline
            markers={journeyLifeline.markers}
            birthYear={journeyLifeline.birthYear}
            title={journeyLifeline.name}
            mode="embed"
            className="h-full"
          />
        </div>
      </section>
    </main>
  );
}
