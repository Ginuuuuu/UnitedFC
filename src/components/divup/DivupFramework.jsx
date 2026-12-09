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
  "mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]";

function DivupConceptSection() {
  return (
    <section
      id={DIVUP_CONCEPT.id}
      className="flex min-h-[100svh] items-center bg-surface py-24 md:py-32"
    >
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_CONCEPT.eyebrow}
              title={DIVUP_CONCEPT.title}
              subtitle={DIVUP_CONCEPT.subtitle}
            />

            <div className="mt-12">
              <DivupLedgerNote
                label={DIVUP_CONCEPT.callout.label}
                text={DIVUP_CONCEPT.callout.text}
              />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            {DIVUP_CONCEPT.items.map((item) => (
              <div key={item.number} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="font-sports text-3xl tracking-wider text-primary">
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
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Summary Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_STRUCTURE.eyebrow}
              title={DIVUP_STRUCTURE.title}
              subtitle={DIVUP_STRUCTURE.subtitle}
            />

            <div className="mt-10 bg-section/65 p-6">
              <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {DIVUP_STRUCTURE.progressionLabel}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 font-heading text-sm font-bold text-heading sm:text-base">
                {DIVUP_STRUCTURE.progressionPath.map((step, index) => (
                  <span key={step} className="inline-flex items-center gap-2">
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

          {/* Right Grouped 5-Tier Ladder — Tight Eye-Scanning & Clear Hierarchy */}
          <div className="space-y-3 lg:col-span-6 lg:col-start-7">
            {DIVUP_STRUCTURE.divisions.map((tier, idx) => (
              <div
                key={tier.name}
                className={`grid grid-cols-1 items-center gap-4 px-6 py-5 sm:grid-cols-[1.2fr_1fr_auto] ${
                  tier.isStart ? "bg-surface/80" : idx % 2 === 0 ? "bg-section/65" : "bg-section/35"
                }`}
              >
                <div>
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
                </div>

                <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-text">
                  {tier.meta}
                </p>

                <div className="sm:text-right">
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
    <section id={DIVUP_POINTS.id} className="scroll-mt-24 bg-section py-24 md:py-32">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_POINTS.eyebrow}
              title={DIVUP_POINTS.title}
              subtitle={DIVUP_POINTS.subtitle}
            />

            <div className="mt-10 pt-2">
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
              <table className="w-full min-w-[480px] border-collapse text-left">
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
                  {DIVUP_POINTS.rows.map((row, idx) => (
                    <tr key={row.division} className={idx % 2 === 0 ? "bg-surface/40" : ""}>
                      <td className="py-5 pr-4 font-heading text-lg font-bold text-heading">
                        {row.division}
                      </td>
                      <td className="py-5 pr-4 font-body text-sm font-semibold tabular-nums text-primary">
                        {row.promotion}
                      </td>
                      <td className="py-5 pr-4 font-body text-sm tabular-nums text-heading">
                        {row.retention}
                      </td>
                      <td className="py-5 font-body text-sm tabular-nums text-text">
                        {row.relegation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10">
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
    <section id="governance" className="scroll-mt-24 bg-background py-24 md:py-32">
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
    <section id={DIVUP_SEASON_RECORDS.id} className="scroll-mt-24 bg-section py-24 md:py-32">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock>
          <DivupSectionHeader
            eyebrow={DIVUP_SEASON_RECORDS.eyebrow}
            title={DIVUP_SEASON_RECORDS.title}
            subtitle={DIVUP_SEASON_RECORDS.subtitle}
          />

          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 py-4 sm:grid-cols-3 lg:grid-cols-6">
            {DIVUP_SEASON_RECORDS.scorecardStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  {stat.label}
                </p>
                <p className="mt-2 font-sports text-3xl tracking-wide text-heading">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr>
                  {DIVUP_SEASON_RECORDS.tableHeaders.map((header) => (
                    <th
                      key={header}
                      className="pb-4 pr-6 font-body text-xs font-bold uppercase tracking-[0.18em] text-primary"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DIVUP_SEASON_RECORDS.fixtures.map((fixture, idx) => (
                  <tr key={fixture.md} className={idx % 2 === 0 ? "bg-background/55" : ""}>
                    <td className="py-4 pr-6 font-sports text-xl tracking-wider text-primary">
                      {fixture.md}
                    </td>
                    <td className="py-4 pr-6 font-body text-sm font-medium text-text">
                      {fixture.opponent}
                    </td>
                    <td className="py-4 pr-6 font-body text-sm tabular-nums text-heading/85">
                      {fixture.result}
                    </td>
                    <td className="py-4 font-body text-sm tabular-nums text-heading/85">
                      {fixture.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10">
            <DivupLedgerNote
              label={DIVUP_SEASON_RECORDS.callout.label}
              text={DIVUP_SEASON_RECORDS.callout.text}
            />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupRoadToCfaSection() {
  return (
    <section id={DIVUP_ROAD_TO_CFA.id} className="scroll-mt-24 bg-primary py-24 md:py-32">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock>
          <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
            {DIVUP_ROAD_TO_CFA.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-on-primary sm:text-5xl">
            {DIVUP_ROAD_TO_CFA.title}
          </h2>
          <p className="mt-4 max-w-2xl font-body text-base text-on-primary/85 sm:text-lg">
            {DIVUP_ROAD_TO_CFA.subtitle}
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
            {DIVUP_ROAD_TO_CFA.ladder.map((step, index) => (
              <span key={step.name} className="inline-flex items-center gap-4">
                <span
                  className={`font-heading text-xl font-extrabold tracking-tight sm:text-2xl ${
                    step.active ? "text-accent" : "text-on-primary/80"
                  }`}
                >
                  {step.name}
                </span>
                {index < DIVUP_ROAD_TO_CFA.ladder.length - 1 ? (
                  <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                ) : null}
              </span>
            ))}
            <span className="ml-auto font-body text-xs font-bold uppercase tracking-[0.18em] text-accent">
              {DIVUP_ROAD_TO_CFA.gateTitle} • {DIVUP_ROAD_TO_CFA.gateSubtitle}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            {DIVUP_ROAD_TO_CFA.items.map((item) => (
              <div key={item.number} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="font-sports text-3xl tracking-wider text-accent">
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
          </div>

          <div className="mt-12">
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
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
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

          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {DIVUP_ONE_PAGE_SUMMARY.rows.map((row, idx) => (
              <div
                key={row.label}
                className={`p-5 ${idx % 2 === 0 ? "bg-section/65" : "bg-surface/45"}`}
              >
                <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  {row.label}
                </dt>
                <dd className="mt-2 font-heading text-base font-bold leading-snug text-heading sm:text-lg">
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
