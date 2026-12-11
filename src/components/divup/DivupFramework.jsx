import { ArrowRight } from "lucide-react";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import {
  DIVUP_CONCEPT,
  DIVUP_ONE_PAGE_SUMMARY,
  DIVUP_POINTS,
  DIVUP_ROAD_TO_CFA,
  DIVUP_SEASON_RECORDS,
  DIVUP_STRUCTURE,
} from "@/data/divup";
import { DivupFiveSpotlight } from "./DivupFiveSpotlight";
import { DivupGovernanceTabs } from "./DivupGovernanceTabs";
import { DivupLedgerNote, DivupNumberedCard, DivupSectionHeader } from "./DivupPrimitives";

const CONTAINER_CLASSES =
  "mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]";

function DivupConceptSection() {
  return (
    <section
      id={DIVUP_CONCEPT.id}
      className="scroll-mt-24 bg-primary py-20 text-on-primary md:py-28"
    >
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_CONCEPT.eyebrow}
              title={DIVUP_CONCEPT.title}
              subtitle={DIVUP_CONCEPT.subtitle}
              inverted
            />

            <div className="mt-8">
              <DivupLedgerNote
                label={DIVUP_CONCEPT.callout.label}
                text={DIVUP_CONCEPT.callout.text}
                tone="section"
              />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            {DIVUP_CONCEPT.items.map((item) => (
              <DivupNumberedCard
                key={item.number}
                number={item.number}
                title={item.title}
                description={item.description}
                tone="background"
                layout="inline"
              />
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupStructureSection() {
  const lastStepIndex = DIVUP_STRUCTURE.progressionPath.length - 1;

  return (
    <section id={DIVUP_STRUCTURE.id} className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_STRUCTURE.eyebrow}
              title={DIVUP_STRUCTURE.title}
              subtitle={DIVUP_STRUCTURE.subtitle}
            />

            <div className="mt-8 rounded-[6px] bg-section p-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {DIVUP_STRUCTURE.progressionLabel}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 font-subheading text-xs font-bold sm:text-sm">
                {DIVUP_STRUCTURE.progressionPath.map((step, index) => {
                  const isEndpoint = index === 0 || index === lastStepIndex;
                  return (
                    <span key={step} className="inline-flex items-center gap-2">
                      <span
                        className={`rounded-[6px] px-2.5 py-1 ${
                          isEndpoint ? "bg-primary text-on-primary" : "bg-background text-heading"
                        }`}
                      >
                        {step}
                      </span>
                      {index < lastStepIndex ? (
                        <ArrowRight size={14} className="text-primary" aria-hidden="true" />
                      ) : null}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {DIVUP_STRUCTURE.divisions.map((tier) => (
              <div
                key={tier.name}
                className={`grid grid-cols-1 items-center gap-3 rounded-[6px] p-5 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-5 sm:px-6 sm:py-5 ${
                  tier.isStart ? "bg-surface" : "bg-section"
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span
                    className={`font-subheading text-2xl font-extrabold tracking-tight sm:text-3xl ${
                      tier.isStart ? "text-primary" : "text-heading"
                    }`}
                  >
                    {tier.name}
                  </span>
                  {tier.isStart ? (
                    <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      • Active Entry
                    </span>
                  ) : null}
                </div>

                <p className="whitespace-nowrap font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-text">
                  {tier.meta}
                </p>

                <div className="whitespace-nowrap sm:text-right">
                  <p className="font-sports text-3xl leading-none tracking-wide text-primary">
                    {tier.threshold}
                  </p>
                  <p className="mt-1 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading/75">
                    Target • {tier.outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupPointsSection() {
  return (
    <section
      id={DIVUP_POINTS.id}
      className="scroll-mt-24 bg-secondary py-20 text-on-primary md:py-28"
    >
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_POINTS.eyebrow}
              title={DIVUP_POINTS.title}
              subtitle={DIVUP_POINTS.subtitle}
              inverted
            />

            <div className="mt-8 rounded-[6px] bg-background p-6 text-heading">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {DIVUP_POINTS.matchPoints.label}
              </p>
              <p className="mt-2 font-subheading text-xl font-bold text-heading">
                {DIVUP_POINTS.matchPoints.summary}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-text">
                {DIVUP_POINTS.matchPoints.note}
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            <div className="rounded-[6px] bg-background p-6 text-heading sm:p-7">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] text-left" aria-label={DIVUP_POINTS.title}>
                  <thead>
                    <tr>
                      {DIVUP_POINTS.tableHeaders.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="pb-4 pr-4 font-subheading text-xs font-bold uppercase tracking-[0.18em] text-primary last:pr-0"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DIVUP_POINTS.rows.map((row) => (
                      <tr key={row.division}>
                        <td className="py-3.5 pr-4 font-body text-lg font-bold text-heading">
                          {row.division}
                        </td>
                        <td className="py-3.5 pr-4 font-body text-sm font-semibold tabular-nums text-primary">
                          {row.promotion}
                        </td>
                        <td className="py-3.5 pr-4 font-body text-sm tabular-nums text-heading">
                          {row.retention}
                        </td>
                        <td className="py-3.5 font-body text-sm tabular-nums text-text">
                          {row.relegation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <DivupLedgerNote
              label={DIVUP_POINTS.completionCallout.label}
              text={DIVUP_POINTS.completionCallout.text}
              tone="section"
            />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupGovernanceSection() {
  return (
    <section id="governance" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock>
          <DivupGovernanceTabs />
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupRecordsSection() {
  return (
    <section
      id={DIVUP_SEASON_RECORDS.id}
      className="scroll-mt-24 bg-primary py-20 text-on-primary md:py-28"
    >
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_SEASON_RECORDS.eyebrow}
              title={DIVUP_SEASON_RECORDS.title}
              subtitle={DIVUP_SEASON_RECORDS.subtitle}
              inverted
            />

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-4">
              {DIVUP_SEASON_RECORDS.scorecardStats.map((stat) => (
                <div key={stat.label} className="rounded-[6px] bg-background p-5 text-heading">
                  <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-sports text-4xl leading-none tracking-wide text-heading">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <DivupLedgerNote
                label={DIVUP_SEASON_RECORDS.callout.label}
                text={DIVUP_SEASON_RECORDS.callout.text}
                tone="section"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[6px] bg-background p-6 text-heading sm:p-7">
              <div className="overflow-x-auto">
                <table
                  className="w-full min-w-[400px] text-left"
                  aria-label={DIVUP_SEASON_RECORDS.title}
                >
                  <thead>
                    <tr>
                      {DIVUP_SEASON_RECORDS.tableHeaders.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="pb-4 pr-5 font-subheading text-xs font-bold uppercase tracking-[0.18em] text-primary last:pr-0 last:text-right"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DIVUP_SEASON_RECORDS.fixtures.map((fixture) => (
                      <tr key={fixture.md}>
                        <td className="py-3 pr-5 font-sports text-xl tracking-wider text-primary">
                          {fixture.md}
                        </td>
                        <td className="py-3 pr-5 font-body text-sm font-medium text-heading">
                          {fixture.opponent}
                        </td>
                        <td className="py-3 pr-5 font-body text-sm tabular-nums text-text">
                          {fixture.result}
                        </td>
                        <td className="py-3 text-right font-body text-sm font-semibold tabular-nums text-heading">
                          {fixture.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupRoadToCfaSection() {
  const lastLadderIndex = DIVUP_ROAD_TO_CFA.ladder.length - 1;

  return (
    <section id={DIVUP_ROAD_TO_CFA.id} className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_ROAD_TO_CFA.eyebrow}
              title={DIVUP_ROAD_TO_CFA.title}
              subtitle={DIVUP_ROAD_TO_CFA.subtitle}
            />

            <div className="mt-8 rounded-[6px] bg-section p-6">
              <div className="flex flex-wrap items-center gap-2">
                {DIVUP_ROAD_TO_CFA.ladder.map((step, index) => (
                  <span key={step.name} className="inline-flex items-center gap-2">
                    <span
                      className={`rounded-[6px] px-3 py-1.5 font-subheading text-sm font-extrabold tracking-tight sm:text-base ${
                        step.active ? "bg-primary text-on-primary" : "bg-background text-heading"
                      }`}
                    >
                      {step.name}
                    </span>
                    {index < lastLadderIndex ? (
                      <ArrowRight size={14} className="text-primary" aria-hidden="true" />
                    ) : null}
                  </span>
                ))}
              </div>

              <p className="mt-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                {DIVUP_ROAD_TO_CFA.gateTitle} • {DIVUP_ROAD_TO_CFA.gateSubtitle}
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            {DIVUP_ROAD_TO_CFA.items.map((item) => (
              <DivupNumberedCard
                key={item.number}
                number={item.number}
                title={item.title}
                description={item.description}
                tone="section"
                layout="inline"
              />
            ))}

            <DivupLedgerNote
              label={DIVUP_ROAD_TO_CFA.callout.label}
              text={DIVUP_ROAD_TO_CFA.callout.text}
              tone="surface"
            />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupStatusSummarySection() {
  return (
    <section
      id={DIVUP_ONE_PAGE_SUMMARY.id}
      className="scroll-mt-24 bg-secondary py-20 text-on-primary md:py-28"
    >
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <DivupSectionHeader
              eyebrow={DIVUP_ONE_PAGE_SUMMARY.eyebrow}
              title={DIVUP_ONE_PAGE_SUMMARY.title}
              subtitle={DIVUP_ONE_PAGE_SUMMARY.subtitle}
              inverted
            />

            <div className="mt-8">
              <DivupLedgerNote
                label={DIVUP_ONE_PAGE_SUMMARY.callout.label}
                text={DIVUP_ONE_PAGE_SUMMARY.callout.text}
                tone="section"
              />
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {DIVUP_ONE_PAGE_SUMMARY.rows.map((row) => (
              <div key={row.label} className="rounded-[6px] bg-background p-5 text-heading sm:p-6">
                <dt className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  {row.label}
                </dt>
                <dd className="mt-2 font-body text-base font-bold leading-snug text-heading sm:text-lg">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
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
    <main className="bg-background">
      <SectionTransitionPair
        overlayTone="secondary"
        firstSection={
          <EditorialPageHero
            word="divup"
            description="Provisional five-division ladder, ten-match seasons, and zero shortcuts — pending full competition documentation review."
            bullets={[
              "Provisional 5-tier progression spec",
              "Shared Matches data & empty 0/10 ledger",
              "Club readiness path toward CFA entry",
            ]}
            bottomCenterSlot={<DivupFiveSpotlight />}
            bottomCenterLabel={currentDivisionStatus}
            bottomCenterAriaLabel={`Current DIVUP status: ${currentDivisionStatus}`}
          />
        }
        secondSection={<DivupConceptSection />}
      />
      <DivupStructureSection />
      <DivupPointsSection />
      <DivupGovernanceSection />
      <DivupRecordsSection />
      <DivupRoadToCfaSection />
      <DivupStatusSummarySection />
    </main>
  );
}
