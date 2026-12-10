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
import { DivupGovernanceTabs } from "./DivupGovernanceTabs";
import { DivupLedgerNote, DivupSectionHeader } from "./DivupPrimitives";

const CONTAINER_CLASSES =
  "mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]";

function DivupConceptSection() {
  return (
    <section id={DIVUP_CONCEPT.id} className="bg-surface py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_CONCEPT.eyebrow}
              title={DIVUP_CONCEPT.title}
              subtitle={DIVUP_CONCEPT.subtitle}
            />

            <div className="mt-8">
              <DivupLedgerNote
                label={DIVUP_CONCEPT.callout.label}
                text={DIVUP_CONCEPT.callout.text}
              />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            {DIVUP_CONCEPT.items.map((item) => (
              <div key={item.number} className="grid grid-cols-[3rem_1fr] items-baseline gap-4">
                <span className="font-sports text-3xl leading-none tracking-wider text-primary">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-heading sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                    {item.description}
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

function DivupStructureSection() {
  return (
    <section id={DIVUP_STRUCTURE.id} className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Summary Column — Open Typographic Trail (Zero Boxed Callout) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_STRUCTURE.eyebrow}
              title={DIVUP_STRUCTURE.title}
              subtitle={DIVUP_STRUCTURE.subtitle}
            />

            <div className="mt-10">
              <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {DIVUP_STRUCTURE.progressionLabel}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-2 font-heading text-sm font-bold text-heading sm:text-base">
                {DIVUP_STRUCTURE.progressionPath.map((step, index) => (
                  <span key={step} className="inline-flex items-center gap-2.5">
                    <span
                      className={
                        index === 0 || index === DIVUP_STRUCTURE.progressionPath.length - 1
                          ? "text-primary"
                          : ""
                      }
                    >
                      {step}
                    </span>
                    {index < DIVUP_STRUCTURE.progressionPath.length - 1 ? (
                      <ArrowRight size={14} className="text-primary" aria-hidden="true" />
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Open 5-Tier Ladder — Zero Stacked Tinted Rectangles */}
          <div className="space-y-7 lg:col-span-6 lg:col-start-7">
            {DIVUP_STRUCTURE.divisions.map((tier) => (
              <div
                key={tier.name}
                className="grid grid-cols-1 items-baseline gap-2 sm:grid-cols-[1fr_auto_auto] sm:gap-6"
              >
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span
                    className={`font-heading text-2xl font-extrabold tracking-tight sm:text-3xl ${
                      tier.isStart ? "text-primary" : "text-heading"
                    }`}
                  >
                    {tier.name}
                  </span>
                  {tier.isStart ? (
                    <span className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      • Active Entry
                    </span>
                  ) : null}
                </div>

                <p className="whitespace-nowrap font-body text-xs font-semibold uppercase tracking-[0.14em] text-text">
                  {tier.meta}
                </p>

                <div className="sm:min-w-[8.5rem] sm:text-right">
                  <p className="font-sports text-3xl leading-none tracking-wide text-primary">
                    {tier.threshold}
                  </p>
                  <p className="mt-1 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-heading/75">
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
    <section id={DIVUP_POINTS.id} className="scroll-mt-24 bg-section py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_POINTS.eyebrow}
              title={DIVUP_POINTS.title}
              subtitle={DIVUP_POINTS.subtitle}
            />

            <div className="mt-8">
              <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {DIVUP_POINTS.matchPoints.label}
              </p>
              <p className="mt-2 font-heading text-xl font-bold text-heading">
                {DIVUP_POINTS.matchPoints.summary}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-text">
                {DIVUP_POINTS.matchPoints.note}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] border-collapse text-left">
                <thead>
                  <tr>
                    {DIVUP_POINTS.tableHeaders.map((header) => (
                      <th
                        key={header}
                        className="pb-4 pr-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-primary"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DIVUP_POINTS.rows.map((row) => (
                    <tr key={row.division}>
                      <td className="py-3.5 pr-4 font-heading text-lg font-bold text-heading">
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

            <div className="mt-8">
              <DivupLedgerNote
                label={DIVUP_POINTS.completionCallout.label}
                text={DIVUP_POINTS.completionCallout.text}
              />
            </div>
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
    <section id={DIVUP_SEASON_RECORDS.id} className="scroll-mt-24 bg-section py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Header + 2×3 Open Scorecard Metrics + Ledger Note */}
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_SEASON_RECORDS.eyebrow}
              title={DIVUP_SEASON_RECORDS.title}
              subtitle={DIVUP_SEASON_RECORDS.subtitle}
            />

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7">
              {DIVUP_SEASON_RECORDS.scorecardStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 font-sports text-4xl leading-none tracking-wide text-heading">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <DivupLedgerNote
                label={DIVUP_SEASON_RECORDS.callout.label}
                text={DIVUP_SEASON_RECORDS.callout.text}
              />
            </div>
          </div>

          {/* Right Column: Compact Scannable 10-Match Log (Zero Zebra Box Stripes) */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] border-collapse text-left">
                <thead>
                  <tr>
                    {DIVUP_SEASON_RECORDS.tableHeaders.map((header) => (
                      <th
                        key={header}
                        className="pb-4 pr-5 font-body text-xs font-bold uppercase tracking-[0.18em] text-primary last:pr-0 last:text-right"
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
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupRoadToCfaSection() {
  return (
    <section id={DIVUP_ROAD_TO_CFA.id} className="scroll-mt-24 bg-primary py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {DIVUP_ROAD_TO_CFA.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] text-on-primary sm:text-5xl">
              {DIVUP_ROAD_TO_CFA.title}
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
              {DIVUP_ROAD_TO_CFA.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              {DIVUP_ROAD_TO_CFA.ladder.map((step, index) => (
                <span key={step.name} className="inline-flex items-center gap-3">
                  <span
                    className={`font-heading text-base font-extrabold tracking-tight sm:text-lg ${
                      step.active ? "text-accent" : "text-on-primary/80"
                    }`}
                  >
                    {step.name}
                  </span>
                  {index < DIVUP_ROAD_TO_CFA.ladder.length - 1 ? (
                    <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                  ) : null}
                </span>
              ))}
            </div>

            <p className="mt-3 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {DIVUP_ROAD_TO_CFA.gateTitle} • {DIVUP_ROAD_TO_CFA.gateSubtitle}
            </p>
          </div>

          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            {DIVUP_ROAD_TO_CFA.items.map((item) => (
              <div key={item.number} className="grid grid-cols-[3rem_1fr] items-baseline gap-4">
                <span className="font-sports text-3xl leading-none tracking-wider text-accent">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-on-primary">{item.title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

            <DivupLedgerNote
              label={DIVUP_ROAD_TO_CFA.callout.label}
              text={DIVUP_ROAD_TO_CFA.callout.text}
              inverted
            />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupStatusSummarySection() {
  return (
    <section id={DIVUP_ONE_PAGE_SUMMARY.id} className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <DivupSectionHeader
              eyebrow={DIVUP_ONE_PAGE_SUMMARY.eyebrow}
              title={DIVUP_ONE_PAGE_SUMMARY.title}
              subtitle={DIVUP_ONE_PAGE_SUMMARY.subtitle}
            />

            <div className="mt-8">
              <DivupLedgerNote
                label={DIVUP_ONE_PAGE_SUMMARY.callout.label}
                text={DIVUP_ONE_PAGE_SUMMARY.callout.text}
              />
            </div>
          </div>

          {/* Open 2-Column Typographic Reference Index — Zero Tinted Boxes */}
          <dl className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {DIVUP_ONE_PAGE_SUMMARY.rows.map((row) => (
              <div key={row.label}>
                <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  {row.label}
                </dt>
                <dd className="mt-1.5 font-heading text-base font-bold leading-snug text-heading sm:text-lg">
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
  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="divup"
            description="Provisional five-division ladder, ten-match seasons, and zero shortcuts — pending full competition documentation review."
            bullets={[
              "Provisional 5-tier progression spec",
              "Shared Matches data & empty 0/10 ledger",
              "Club readiness path toward CFA entry",
            ]}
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
