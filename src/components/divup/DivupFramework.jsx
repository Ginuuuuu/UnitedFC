import { ArrowRight, ChevronRight } from "lucide-react";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import {
  DIVUP_CONCEPT,
  DIVUP_MATCH_STANDARDS,
  DIVUP_ONE_PAGE_SUMMARY,
  DIVUP_OPPONENT_SELECTION,
  DIVUP_POINTS,
  DIVUP_ROAD_TO_CFA,
  DIVUP_SEASON_RECORDS,
  DIVUP_SEASON_REGULATIONS,
  DIVUP_STRUCTURE,
} from "@/data/divup";
import { DivupHeroSection } from "./DivupHeroSection";
import { DivupIndexNav } from "./DivupIndexNav";
import { DivupCallout, DivupNumberedList, DivupSectionHeader } from "./DivupPrimitives";

const SECTION_SHELL =
  "scroll-mt-28 mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-16 md:py-20";

function DivupConceptSection() {
  return (
    <section id={DIVUP_CONCEPT.id} className="bg-transparent">
      <div className={SECTION_SHELL}>
        <DivupSectionHeader
          eyebrow={DIVUP_CONCEPT.eyebrow}
          title={DIVUP_CONCEPT.title}
          subtitle={DIVUP_CONCEPT.subtitle}
        />
        <DivupNumberedList items={DIVUP_CONCEPT.items} />
        <DivupCallout label={DIVUP_CONCEPT.callout.label} text={DIVUP_CONCEPT.callout.text} />
      </div>
    </section>
  );
}

function DivupStructureSection() {
  return (
    <section id={DIVUP_STRUCTURE.id} className={`${SECTION_SHELL} border-t border-divider/30`}>
      <DivupSectionHeader
        eyebrow={DIVUP_STRUCTURE.eyebrow}
        title={DIVUP_STRUCTURE.title}
        subtitle={DIVUP_STRUCTURE.subtitle}
      />

      <div className="mt-10 space-y-3">
        {DIVUP_STRUCTURE.divisions.map((tier) => (
          <div
            key={tier.name}
            className={`flex flex-col justify-between gap-2 px-6 py-5 sm:flex-row sm:items-center sm:px-8 ${
              tier.isStart ? "bg-primary" : "bg-navbar/85"
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="font-heading text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                {tier.name}
              </span>
              {tier.isStart ? (
                <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  Entry Tier
                </span>
              ) : null}
            </div>

            <div className="sm:text-right">
              <p className="font-body text-sm font-semibold text-heading">
                {tier.threshold} <span className="mx-1.5 text-accent">•</span>{" "}
                <span className={tier.isStart ? "text-heading/90" : "text-accent"}>
                  {tier.outcome}
                </span>
              </p>
              <p className="mt-1 font-body text-[11px] font-medium uppercase tracking-[0.16em] text-text/85">
                {tier.meta}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-accent">
          {DIVUP_STRUCTURE.progressionLabel}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-2 font-body text-sm font-semibold text-heading">
          {DIVUP_STRUCTURE.progressionPath.map((step, index) => (
            <span key={step} className="inline-flex items-center gap-2.5">
              <span
                className={
                  index === DIVUP_STRUCTURE.progressionPath.length - 1 ? "text-accent" : ""
                }
              >
                {step}
              </span>
              {index < DIVUP_STRUCTURE.progressionPath.length - 1 ? (
                <ArrowRight size={14} className="text-accent" aria-hidden="true" />
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function DivupPointsSection() {
  return (
    <section id={DIVUP_POINTS.id} className={`${SECTION_SHELL} border-t border-divider/30`}>
      <DivupSectionHeader
        eyebrow={DIVUP_POINTS.eyebrow}
        title={DIVUP_POINTS.title}
        subtitle={DIVUP_POINTS.subtitle}
      />

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="bg-navbar">
              {DIVUP_POINTS.tableHeaders.map((header) => (
                <th
                  key={header}
                  className="px-6 py-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-accent"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DIVUP_POINTS.rows.map((row, index) => (
              <tr key={row.division} className={index % 2 === 1 ? "bg-navbar/45" : "bg-background"}>
                <td className="px-6 py-4 font-heading text-base font-bold text-heading">
                  {row.division}
                </td>
                <td className="px-6 py-4 font-body text-sm font-semibold tabular-nums text-accent">
                  {row.promotion}
                </td>
                <td className="px-6 py-4 font-body text-sm tabular-nums text-heading/90">
                  {row.retention}
                </td>
                <td className="px-6 py-4 font-body text-sm tabular-nums text-text">
                  {row.relegation}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10">
        <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-accent">
          {DIVUP_POINTS.matchPoints.label}
        </p>
        <p className="mt-2 font-heading text-lg font-bold text-heading">
          {DIVUP_POINTS.matchPoints.summary}
        </p>
        <p className="mt-1.5 max-w-3xl font-body text-sm leading-relaxed text-text">
          {DIVUP_POINTS.matchPoints.note}
        </p>
      </div>

      <DivupCallout
        label={DIVUP_POINTS.completionCallout.label}
        text={DIVUP_POINTS.completionCallout.text}
      />
    </section>
  );
}

function DivupRulesSection({ data }) {
  return (
    <section id={data.id} className={`${SECTION_SHELL} border-t border-divider/30`}>
      <DivupSectionHeader eyebrow={data.eyebrow} title={data.title} subtitle={data.subtitle} />
      <DivupNumberedList items={data.items} columns={2} />
      <DivupCallout label={data.callout.label} text={data.callout.text} />
    </section>
  );
}

function DivupRecordsSection() {
  return (
    <section id={DIVUP_SEASON_RECORDS.id} className={`${SECTION_SHELL} border-t border-divider/30`}>
      <DivupSectionHeader
        eyebrow={DIVUP_SEASON_RECORDS.eyebrow}
        title={DIVUP_SEASON_RECORDS.title}
        subtitle={DIVUP_SEASON_RECORDS.subtitle}
      />

      {/* Public Scorecard Strip matching Home Stats aesthetic — borderless & zero cards */}
      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 bg-navbar/70 px-6 py-6 sm:grid-cols-3 lg:grid-cols-6">
        {DIVUP_SEASON_RECORDS.scorecardStats.map((stat) => (
          <div key={stat.label}>
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              {stat.label}
            </p>
            <p className="mt-1.5 font-sports text-2xl tracking-wide text-heading">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left">
          <thead>
            <tr className="bg-navbar">
              {DIVUP_SEASON_RECORDS.tableHeaders.map((header) => (
                <th
                  key={header}
                  className="px-6 py-4 font-body text-xs font-bold uppercase tracking-[0.18em] text-accent"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DIVUP_SEASON_RECORDS.fixtures.map((fixture, index) => (
              <tr key={fixture.md} className={index % 2 === 1 ? "bg-navbar/45" : "bg-background"}>
                <td className="px-6 py-3.5 font-heading text-sm font-bold tabular-nums text-accent">
                  {fixture.md}
                </td>
                <td className="px-6 py-3.5 font-body text-sm text-text">{fixture.opponent}</td>
                <td className="px-6 py-3.5 font-body text-sm tabular-nums text-heading/80">
                  {fixture.result}
                </td>
                <td className="px-6 py-3.5 font-body text-sm tabular-nums text-heading/80">
                  {fixture.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DivupCallout
        label={DIVUP_SEASON_RECORDS.callout.label}
        text={DIVUP_SEASON_RECORDS.callout.text}
      />
    </section>
  );
}

function DivupRoadToCfaSection() {
  return (
    <section id={DIVUP_ROAD_TO_CFA.id} className={`${SECTION_SHELL} border-t border-divider/30`}>
      <DivupSectionHeader
        eyebrow={DIVUP_ROAD_TO_CFA.eyebrow}
        title={DIVUP_ROAD_TO_CFA.title}
        subtitle={DIVUP_ROAD_TO_CFA.subtitle}
      />

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {DIVUP_ROAD_TO_CFA.ladder.map((step, index) => (
          <div
            key={step.name}
            className={`relative flex items-center justify-center px-4 py-6 text-center ${
              step.active ? "bg-primary" : "bg-navbar/85"
            }`}
          >
            <span className="font-heading text-lg font-bold tracking-tight text-heading sm:text-xl">
              {step.name}
            </span>
            {index < DIVUP_ROAD_TO_CFA.ladder.length - 1 ? (
              <ChevronRight
                size={16}
                aria-hidden="true"
                className="ml-2 hidden text-accent sm:inline-block"
              />
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-4 bg-primary px-6 py-6 sm:px-8">
        <p className="font-heading text-lg font-bold uppercase tracking-wide text-heading sm:text-xl">
          {DIVUP_ROAD_TO_CFA.gateTitle}
        </p>
        <p className="mt-1 font-body text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {DIVUP_ROAD_TO_CFA.gateSubtitle}
        </p>
      </div>

      <DivupNumberedList items={DIVUP_ROAD_TO_CFA.items} />
      <DivupCallout label={DIVUP_ROAD_TO_CFA.callout.label} text={DIVUP_ROAD_TO_CFA.callout.text} />
    </section>
  );
}

function DivupStatusSummarySection() {
  return (
    <section
      id={DIVUP_ONE_PAGE_SUMMARY.id}
      className={`${SECTION_SHELL} border-t border-divider/30`}
    >
      <DivupSectionHeader
        eyebrow={DIVUP_ONE_PAGE_SUMMARY.eyebrow}
        title={DIVUP_ONE_PAGE_SUMMARY.title}
        subtitle={DIVUP_ONE_PAGE_SUMMARY.subtitle}
      />

      <dl className="mt-10 divide-y divide-divider/35">
        {DIVUP_ONE_PAGE_SUMMARY.rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[14rem_1fr] sm:items-baseline sm:gap-8"
          >
            <dt className="font-body text-xs font-bold uppercase tracking-[0.18em] text-accent">
              {row.label}
            </dt>
            <dd className="font-body text-sm font-medium text-heading sm:text-base">{row.value}</dd>
          </div>
        ))}
      </dl>

      <DivupCallout
        label={DIVUP_ONE_PAGE_SUMMARY.callout.label}
        text={DIVUP_ONE_PAGE_SUMMARY.callout.text}
      />
    </section>
  );
}

export function DivupFramework() {
  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={<DivupHeroSection />}
        secondSection={<DivupConceptSection />}
      />
      <DivupIndexNav />
      <DivupStructureSection />
      <DivupPointsSection />
      <DivupRulesSection data={DIVUP_SEASON_REGULATIONS} />
      <DivupRulesSection data={DIVUP_MATCH_STANDARDS} />
      <DivupRulesSection data={DIVUP_OPPONENT_SELECTION} />
      <DivupRecordsSection />
      <DivupRoadToCfaSection />
      <DivupStatusSummarySection />
    </main>
  );
}
