import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { PlayersOfWeekSection } from "@/components/squad/PlayersOfWeekSection";
import { SquadDirectory } from "@/components/squad/SquadDirectory";
import { SquadPngShowcase } from "@/components/squad/SquadPngShowcase";
import { SquadTacticalCorporateSection } from "@/components/squad/SquadTacticalCorporateSection";
import { SquadTrialsCorporateSection } from "@/components/squad/SquadTrialsCorporateSection";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { SQUAD_DATA } from "@/data/clubPages";

export const metadata = {
  title: "Squad",
  description:
    "United Thamizhagam FC Players of the Week across Main Team, U19, and U16, interactive squad showcase, tactical structure, and first-team roster.",
};

export default function SquadPage() {
  const { system, roster, trialsBanner } = SQUAD_DATA;

  return (
    <main className="overflow-x-clip bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="squad"
            description="High-tempo pressing, clean ball progression, and a dressing room locked in for all ninety minutes."
            bullets={[
              "4-3-3 vertical press identity",
              "Main Team, U19 & U16 matchweek standouts",
              "Open trials every ten-match cycle",
            ]}
          />
        }
        secondSection={<PlayersOfWeekSection />}
      />

      <SquadPngShowcase />

      {/* Section 03: Corporate Tactical Identity (Charcoal Background) */}
      <SquadTacticalCorporateSection system={system} />

      <section id="roster" className="scroll-mt-24 bg-background py-24 md:py-32">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {roster.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl xl:text-[3.5rem]">
                {roster.title}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="font-body text-base leading-relaxed text-text sm:text-lg">
                {roster.subtitle} Select any player to open their full spotlight and season
                performance table.
              </p>
            </div>
          </RevealBlock>

          <SquadDirectory />
        </div>
      </section>

      {/* Open Selection & Priority Trial Slots (Charcoal Background) */}
      <SquadTrialsCorporateSection trialsBanner={trialsBanner} />
    </main>
  );
}
