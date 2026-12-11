import { ArrowRight } from "lucide-react";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { EDITORIAL_THEMES, getEditorialTheme } from "@/constants/editorialPalette";
import {
  DIVUP_CONCEPT,
  DIVUP_ONE_PAGE_SUMMARY,
  DIVUP_POINTS,
  DIVUP_ROAD_TO_CFA,
  DIVUP_SEASON_RECORDS,
  DIVUP_STRUCTURE,
} from "@/data/divup";
import { cn } from "@/lib/utils";
import { DivupGovernanceTabs } from "./DivupGovernanceTabs";
import { DivupLedgerNote, DivupNumberedCard, DivupSectionHeader } from "./DivupPrimitives";

const CONTAINER_CLASSES =
  "mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]";

function DivupConceptSection() {
  return (
    <section id={DIVUP_CONCEPT.id} className="scroll-mt-24 bg-[#DED9D3] py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_CONCEPT.eyebrow}
              title={DIVUP_CONCEPT.title}
              subtitle={DIVUP_CONCEPT.subtitle}
              accentClass="text-[#7A1725]"
            />

            <div className="mt-8">
              <DivupLedgerNote
                label={DIVUP_CONCEPT.callout.label}
                text={DIVUP_CONCEPT.callout.text}
                theme={EDITORIAL_THEMES.darkBurgundy}
              />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            {DIVUP_CONCEPT.items.map((item, idx) => (
              <DivupNumberedCard
                key={item.number}
                number={item.number}
                title={item.title}
                description={item.description}
                tone="background"
                layout="inline"
                theme={getEditorialTheme(idx)}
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
              accentClass="text-[#350008]"
            />

            <div className="mt-8 rounded-[6px] bg-[#E8D6C5] p-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-[#7A1725]">
                {DIVUP_STRUCTURE.progressionLabel}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 font-subheading text-xs font-bold sm:text-sm">
                {DIVUP_STRUCTURE.progressionPath.map((step, index) => {
                  const isStart = index === 0;
                  const isTop = index === lastStepIndex;
                  return (
                    <span key={step} className="inline-flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-[6px] px-2.5 py-1",
                          isStart
                            ? "bg-[#350008] text-[#FBF7F6]"
                            : isTop
                              ? "bg-[#D6B58C] text-[#111113]"
                              : "bg-background text-heading",
                        )}
                      >
                        {step}
                      </span>
                      {index < lastStepIndex ? (
                        <ArrowRight size={14} className="text-[#7A1725]" aria-hidden="true" />
                      ) : null}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {DIVUP_STRUCTURE.divisions.map((tier, index) => {
              const tierTheme = tier.isStart
                ? EDITORIAL_THEMES.wineRed
                : getEditorialTheme(index + 1);
              return (
                <div
                  key={tier.name}
                  className={cn(
                    "grid grid-cols-1 items-center gap-3 rounded-[6px] p-5 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-5 sm:px-6 sm:py-5",
                    tier.isStart ? tierTheme.mediumBg : tierTheme.softBg,
                  )}
                >
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span
                      className={cn(
                        "font-subheading text-2xl font-extrabold tracking-tight sm:text-3xl",
                        tierTheme.accentText,
                      )}
                    >
                      {tier.name}
                    </span>
                    {tier.isStart ? (
                      <span className="rounded-[6px] bg-[#7A1725] px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#FBF7F6]">
                        Active Entry
                      </span>
                    ) : null}
                  </div>

                  <p className="whitespace-nowrap font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-text">
                    {tier.meta}
                  </p>

                  <div className="whitespace-nowrap sm:text-right">
                    <p
                      className={cn(
                        "font-sports text-3xl leading-none tracking-wide",
                        tierTheme.accentText,
                      )}
                    >
                      {tier.threshold}
                    </p>
                    <p className="mt-1 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading/75">
                      Target • {tier.outcome}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

function DivupPointsSection() {
  return (
    <section id={DIVUP_POINTS.id} className="scroll-mt-24 bg-[#E8D6C5]/45 py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_POINTS.eyebrow}
              title={DIVUP_POINTS.title}
              subtitle={DIVUP_POINTS.subtitle}
              accentClass="text-[#A64B50]"
            />

            <div className="mt-8 rounded-[6px] bg-background p-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-[#7A1725]">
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
            <div className="rounded-[6px] bg-background p-6 sm:p-7">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] text-left" aria-label={DIVUP_POINTS.title}>
                  <thead>
                    <tr>
                      {DIVUP_POINTS.tableHeaders.map((header, idx) => (
                        <th
                          key={header}
                          scope="col"
                          className={cn(
                            "pb-4 pr-4 font-subheading text-xs font-bold uppercase tracking-[0.18em] last:pr-0",
                            idx === 1
                              ? "text-[#350008]"
                              : idx === 2
                                ? "text-[#77716D]"
                                : idx === 3
                                  ? "text-[#A64B50]"
                                  : "text-heading",
                          )}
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
                        <td className="py-3.5 pr-4 font-body text-sm font-semibold tabular-nums text-[#7A1725]">
                          {row.promotion}
                        </td>
                        <td className="py-3.5 pr-4 font-body text-sm font-medium tabular-nums text-[#111113]">
                          {row.retention}
                        </td>
                        <td className="py-3.5 font-body text-sm font-medium tabular-nums text-[#A64B50]">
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
              theme={EDITORIAL_THEMES.antiqueGold}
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
    <section id={DIVUP_SEASON_RECORDS.id} className="scroll-mt-24 bg-[#DED9D3]/65 py-20 md:py-28">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_SEASON_RECORDS.eyebrow}
              title={DIVUP_SEASON_RECORDS.title}
              subtitle={DIVUP_SEASON_RECORDS.subtitle}
              accentClass="text-[#7A1725]"
            />

            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-4">
              {DIVUP_SEASON_RECORDS.scorecardStats.map((stat, idx) => {
                const statTheme = getEditorialTheme(idx);
                return (
                  <div key={stat.label} className="rounded-[6px] bg-background p-5">
                    <p
                      className={cn(
                        "font-subheading text-[11px] font-bold uppercase tracking-[0.16em]",
                        statTheme.accentText,
                      )}
                    >
                      {stat.label}
                    </p>
                    <p className="mt-2 font-sports text-4xl leading-none tracking-wide text-heading">
                      {stat.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-4">
              <DivupLedgerNote
                label={DIVUP_SEASON_RECORDS.callout.label}
                text={DIVUP_SEASON_RECORDS.callout.text}
                theme={EDITORIAL_THEMES.mutedRose}
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[6px] bg-background p-6 sm:p-7">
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
                          className="pb-4 pr-5 font-subheading text-xs font-bold uppercase tracking-[0.18em] text-[#350008] last:pr-0 last:text-right"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DIVUP_SEASON_RECORDS.fixtures.map((fixture) => (
                      <tr key={fixture.md}>
                        <td className="py-3 pr-5 font-sports text-xl tracking-wider text-[#7A1725]">
                          {fixture.md}
                        </td>
                        <td className="py-3 pr-5 font-body text-sm font-medium text-heading">
                          {fixture.opponent}
                        </td>
                        <td className="py-3 pr-5 font-body text-sm tabular-nums text-text">
                          {fixture.result}
                        </td>
                        <td className="py-3 text-right font-body text-sm font-semibold tabular-nums text-[#350008]">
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
    <section
      id={DIVUP_ROAD_TO_CFA.id}
      className={cn("scroll-mt-24 py-20 md:py-28", EDITORIAL_THEMES.nearBlack.deepBg)}
    >
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <DivupSectionHeader
              eyebrow={DIVUP_ROAD_TO_CFA.eyebrow}
              title={DIVUP_ROAD_TO_CFA.title}
              subtitle={DIVUP_ROAD_TO_CFA.subtitle}
              accentClass={EDITORIAL_THEMES.antiqueGold.lightAccentOnDark}
              inverted
            />

            <div className="mt-8 rounded-[6px] bg-background p-6 text-heading">
              <div className="flex flex-wrap items-center gap-2">
                {DIVUP_ROAD_TO_CFA.ladder.map((step, index) => (
                  <span key={step.name} className="inline-flex items-center gap-2">
                    <span
                      className={cn(
                        "rounded-[6px] px-3 py-1.5 font-subheading text-sm font-extrabold tracking-tight sm:text-base",
                        step.active
                          ? "bg-[#7A1725] text-[#FBF7F6]"
                          : index === lastLadderIndex
                            ? "bg-[#D6B58C] text-[#111113]"
                            : "bg-[#DED9D3] text-[#111113]",
                      )}
                    >
                      {step.name}
                    </span>
                    {index < lastLadderIndex ? (
                      <ArrowRight size={14} className="text-[#7A1725]" aria-hidden="true" />
                    ) : null}
                  </span>
                ))}
              </div>

              <p className="mt-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-[#350008]">
                {DIVUP_ROAD_TO_CFA.gateTitle} • {DIVUP_ROAD_TO_CFA.gateSubtitle}
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            {DIVUP_ROAD_TO_CFA.items.map((item, idx) => (
              <DivupNumberedCard
                key={item.number}
                number={item.number}
                title={item.title}
                description={item.description}
                tone="background"
                layout="inline"
                theme={getEditorialTheme(idx)}
              />
            ))}

            <DivupLedgerNote
              label={DIVUP_ROAD_TO_CFA.callout.label}
              text={DIVUP_ROAD_TO_CFA.callout.text}
              theme={EDITORIAL_THEMES.stoneGrey}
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
              accentClass="text-[#A64B50]"
            />

            <div className="mt-8">
              <DivupLedgerNote
                label={DIVUP_ONE_PAGE_SUMMARY.callout.label}
                text={DIVUP_ONE_PAGE_SUMMARY.callout.text}
                theme={EDITORIAL_THEMES.darkBurgundy}
              />
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {DIVUP_ONE_PAGE_SUMMARY.rows.map((row, idx) => {
              const rowTheme = getEditorialTheme(idx);
              return (
                <div key={row.label} className={cn("rounded-[6px] p-5 sm:p-6", rowTheme.softBg)}>
                  <dt
                    className={cn(
                      "font-subheading text-[11px] font-bold uppercase tracking-[0.16em]",
                      rowTheme.accentText,
                    )}
                  >
                    {row.label}
                  </dt>
                  <dd className="mt-2 font-body text-base font-bold leading-snug text-heading sm:text-lg">
                    {row.value}
                  </dd>
                </div>
              );
            })}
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
        firstSection={
          <EditorialPageHero
            word="divup"
            description="Provisional five-division ladder, ten-match seasons, and zero shortcuts — pending full competition documentation review."
            bullets={[
              "Provisional 5-tier progression spec",
              "Shared Matches data & empty 0/10 ledger",
              "Club readiness path toward CFA entry",
            ]}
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
