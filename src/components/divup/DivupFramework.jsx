import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { DIVUP_CONCEPT, DIVUP_SEASON_RECORDS } from "@/data/divup";
import {
  DivupPointsCorporateSection,
  DivupRecordsCorporateSection,
  DivupRoadToCfaCorporateSection,
  DivupStatusSummaryCorporateSection,
  DivupStructureCorporateSection,
} from "./DivupCorporateSections";
import { DivupFiveSpotlight } from "./DivupFiveSpotlight";
import { DivupGovernanceTabs } from "./DivupGovernanceTabs";

const CONTAINER_CLASSES =
  "mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]";

const CONCEPT_PILLAR_META = ["Competitive Mandate", "Internal Framework", "Governance Boundary"];

function DivupConceptSection() {
  return (
    <section id={DIVUP_CONCEPT.id} className="scroll-mt-24 bg-section py-24 text-heading md:py-32">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Executive Header + Borderless Fading Draft Note */}
          <div className="lg:col-span-5">
            <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
              / The Concept
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
              <span className="text-heading">What is </span>
              <span className="text-focus-ring">DIVUP?</span>
            </h2>
            <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-text sm:text-base">
              {DIVUP_CONCEPT.subtitle}
            </p>

            {/* Quick Executive Summary Strip */}
            <dl className="mt-8 grid grid-cols-3 gap-4">
              <div>
                <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-maroon">
                  Format
                </dt>
                <dd className="mt-1 font-heading text-lg font-extrabold text-heading sm:text-xl">
                  11v11
                </dd>
              </div>
              <div>
                <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-maroon">
                  Cadence
                </dt>
                <dd className="mt-1 font-heading text-lg font-extrabold text-heading sm:text-xl">
                  10 Matches
                </dd>
              </div>
              <div>
                <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-maroon">
                  Ladder
                </dt>
                <dd className="mt-1 font-heading text-lg font-extrabold text-heading sm:text-xl">
                  5 Tiers
                </dd>
              </div>
            </dl>

            {/* Borderless Gradient-Fading Governance Notice */}
            <div className="mt-8 rounded-2xl border-0 bg-gradient-to-b from-background/90 via-background/60 to-transparent p-6 pb-8">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-maroon">
                {DIVUP_CONCEPT.callout.label}
              </p>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-heading">
                {DIVUP_CONCEPT.callout.text}
              </p>
            </div>
          </div>

          {/* Right Corporate Borderless Fading Cards */}
          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            {DIVUP_CONCEPT.items.map((item, idx) => (
              <div
                key={item.number}
                className="rounded-2xl border-0 bg-gradient-to-r from-background via-background/90 to-background/35 p-6 sm:px-8 sm:py-7"
              >
                <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-4 sm:grid-cols-[3rem_1fr] sm:gap-5">
                  <span
                    className={`font-sports text-3xl leading-none tracking-wider ${
                      idx === 0 ? "text-maroon" : "text-heading"
                    }`}
                  >
                    {item.number}
                  </span>

                  <div>
                    <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                      {CONCEPT_PILLAR_META[idx] ?? "Framework Pillar"}
                    </p>
                    <h3 className="mt-1 font-subheading text-xl font-extrabold tracking-tight text-heading sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupGovernanceSection() {
  return (
    <section id="governance" className="scroll-mt-24 overflow-x-clip bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1600px]">
        <RevealBlock>
          <DivupGovernanceTabs />
        </RevealBlock>
      </div>
    </section>
  );
}

export function DivupFramework() {
  const currentDivisionStatus =
    DIVUP_SEASON_RECORDS.scorecardStats.find((stat) => stat.label === "Current Division")?.value ??
    "DIVUP5";

  return (
    <main className="overflow-x-clip bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="divup"
            description="Provisional five-division ladder, ten-match seasons, and zero shortcuts — pending full competition documentation review."
            bullets={[
              "Provisional 5-tier progression spec",
              "Shared Matches data & live 10-match ledger",
              "Club readiness path toward CFA entry",
            ]}
            bottomCenterSlot={<DivupFiveSpotlight />}
            bottomCenterLabel={currentDivisionStatus}
            bottomCenterAriaLabel={`Current DIVUP status: ${currentDivisionStatus}`}
          />
        }
        secondSection={<DivupConceptSection />}
      />
      <DivupStructureCorporateSection />
      <DivupPointsCorporateSection />
      <DivupGovernanceSection />
      <DivupRecordsCorporateSection />
      <DivupRoadToCfaCorporateSection />
      <DivupStatusSummaryCorporateSection />
    </main>
  );
}
