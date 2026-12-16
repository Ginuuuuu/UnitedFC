import {
  GovernanceCadenceSection,
  PlainLanguageGuideSection,
  StructuralSafeguardsSection,
  TransparencyReportSection,
} from "@/components/fan-owned/FanOwnedSections";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { FAN_OWNED_DATA } from "@/data/fanOwned";

export const metadata = {
  title: "100% Fan-Owned",
  description:
    "Plain-language guide to 100% fan ownership at United Thamizhagam FC, four structural safeguards, annual governance cadence, and the Year 01 Annual Transparency Report stub.",
};

export default function FanOwnedPage() {
  const { hero, explainer, safeguards, governanceCycle, transparencyReport } = FAN_OWNED_DATA;

  return (
    <main className="overflow-x-clip bg-background pb-24 md:pb-32">
      {/* Section 1 Hero + Section 2 Plain-Language Guide (Policies sticky scrollspy) */}
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <PlainLanguageGuideSection explainer={explainer} nextSectionId={safeguards.id} />
        }
      />

      {/* Section 3: Structural Safeguards (Interactive 4-column bento + Enforcement Dossier) */}
      <StructuralSafeguardsSection safeguards={safeguards} nextSectionId={governanceCycle.id} />

      {/* Section 4: Annual Governance Cadence (Cardless horizontal 4-stage stepper) */}
      <GovernanceCadenceSection
        governanceCycle={governanceCycle}
        nextSectionId={transparencyReport.id}
      />

      {/* Section 5: Year 01 Transparency Report Ledger (Filterable open statement + Methodology) */}
      <TransparencyReportSection transparencyReport={transparencyReport} />
    </main>
  );
}
