import { ArrowRight } from "lucide-react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import {
  DIVUP_ONE_PAGE_SUMMARY,
  DIVUP_POINTS,
  DIVUP_ROAD_TO_CFA,
  DIVUP_SEASON_RECORDS,
  DIVUP_STRUCTURE,
} from "@/data/divup";
import { cn } from "@/lib/utils";

const CONTAINER_CLASSES =
  "mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]";

/* ───────────────────────────────────────────────────────────────────────────
 * 02 / STRUCTURE — Fixed Borderless Fading Cards
 * ─────────────────────────────────────────────────────────────────────────── */
export function DivupStructureCorporateSection() {
  const lastStepIndex = DIVUP_STRUCTURE.progressionPath.length - 1;

  return (
    <section id={DIVUP_STRUCTURE.id} className="scroll-mt-24 bg-background py-24 md:py-32">
      <div className={CONTAINER_CLASSES}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Fixed Header + Borderless Fading Progression Card */}
          <div className="lg:col-span-5">
            <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
              / Structure
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
              <span className="text-heading">Five divisions. One </span>
              <span className="text-focus-ring">journey.</span>
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {DIVUP_STRUCTURE.subtitle}
            </p>

            {/* Borderless Gradient-Fading Progression Card */}
            <div className="mt-8 rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent p-6 pb-8">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-focus-ring">
                {DIVUP_STRUCTURE.progressionLabel}
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2 font-subheading text-xs font-bold sm:text-sm">
                {DIVUP_STRUCTURE.progressionPath.map((step, index) => {
                  const isEntryOrTarget = index === 0 || index === lastStepIndex;
                  return (
                    <span key={step} className="inline-flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-lg px-2.5 py-1",
                          index === 0
                            ? "bg-maroon text-on-primary"
                            : isEntryOrTarget
                              ? "bg-heading text-on-primary"
                              : "bg-background/85 text-heading",
                        )}
                      >
                        {step}
                      </span>
                      {index < lastStepIndex ? (
                        <ArrowRight size={13} className="text-focus-ring" aria-hidden="true" />
                      ) : null}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Fixed Borderless Cards With Soft Fading Edges */}
          <div className="space-y-3.5 lg:col-span-7">
            {DIVUP_STRUCTURE.divisions.map((tier) => (
              <div
                key={tier.name}
                className={cn(
                  "grid grid-cols-1 items-center gap-3 rounded-2xl border-0 p-5 shadow-none sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-6 sm:px-7 sm:py-6",
                  tier.isStart
                    ? "bg-gradient-to-r from-section via-section/90 to-section/25"
                    : "bg-gradient-to-r from-subtle via-subtle/85 to-transparent",
                )}
              >
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span
                    className={cn(
                      "font-subheading text-2xl font-extrabold tracking-tight sm:text-3xl",
                      tier.isStart ? "text-maroon" : "text-heading",
                    )}
                  >
                    {tier.name}
                  </span>
                  {tier.isStart ? (
                    <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-maroon">
                      • Active Entry
                    </span>
                  ) : null}
                </div>

                <p className="whitespace-normal font-subheading text-[11px] font-semibold uppercase tracking-[0.14em] text-focus-ring sm:whitespace-nowrap">
                  {tier.meta}
                </p>

                <div className="whitespace-normal sm:whitespace-nowrap sm:text-right">
                  <p
                    className={cn(
                      "font-sports text-3xl leading-none tracking-wide",
                      tier.isStart ? "text-maroon" : "text-heading",
                    )}
                  >
                    {tier.threshold}
                  </p>
                  <p className="mt-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Target • {tier.outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * 03 / POINTS — Fixed Borderless Fading Cards
 * ─────────────────────────────────────────────────────────────────────────── */
export function DivupPointsCorporateSection() {
  return (
    <section id={DIVUP_POINTS.id} className="scroll-mt-24 bg-section py-24 md:py-32">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Rail: Header + Borderless Fading Match Points Rule Card */}
          <div className="lg:col-span-5">
            <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
              / Points Structure
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
              <span className="text-heading">Promotion, retention &amp; </span>
              <span className="text-focus-ring">relegation.</span>
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {DIVUP_POINTS.subtitle}
            </p>

            {/* Borderless Fading Match Points Rule Card */}
            <div className="mt-8 rounded-2xl border-0 bg-gradient-to-b from-background via-background/90 to-transparent p-6 pb-8">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-maroon">
                {DIVUP_POINTS.matchPoints.label}
              </p>
              <p className="mt-2 font-subheading text-lg font-extrabold text-heading sm:text-xl">
                {DIVUP_POINTS.matchPoints.summary}
              </p>
              <p className="mt-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                {DIVUP_POINTS.matchPoints.note}
              </p>
            </div>
          </div>

          {/* Right Rail: Borderless Fading Table Card + Completion Note */}
          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            <div className="rounded-2xl border-0 bg-gradient-to-b from-background via-background/95 to-background/35 p-4 pb-6 sm:p-7 sm:pb-8">
              {/* Mobile Stacked Division Cards (< 640px) */}
              <div className="space-y-3 sm:hidden" aria-label={DIVUP_POINTS.title}>
                {DIVUP_POINTS.rows.map((row) => (
                  <div key={row.division} className="rounded-xl bg-section/65 p-4">
                    <p className="font-subheading text-base font-extrabold text-heading">
                      {row.division}
                    </p>
                    <dl className="mt-2.5 grid grid-cols-3 gap-2">
                      <div>
                        <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                          Promo
                        </dt>
                        <dd className="mt-0.5 font-body text-xs font-bold tabular-nums text-maroon">
                          {row.promotion}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                          Retain
                        </dt>
                        <dd className="mt-0.5 font-body text-xs tabular-nums text-heading">
                          {row.retention}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                          Rel
                        </dt>
                        <dd className="mt-0.5 font-body text-xs tabular-nums text-text">
                          {row.relegation}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>

              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full min-w-[440px] text-left" aria-label={DIVUP_POINTS.title}>
                  <thead>
                    <tr>
                      {DIVUP_POINTS.tableHeaders.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="pb-4 pr-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring last:pr-0"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-divider/45">
                    {DIVUP_POINTS.rows.map((row) => (
                      <tr key={row.division}>
                        <td className="py-3.5 pr-4 font-body text-base font-extrabold text-heading sm:text-lg">
                          {row.division}
                        </td>
                        <td className="py-3.5 pr-4 font-body text-sm font-bold tabular-nums text-maroon">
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

            <div className="rounded-2xl border-0 bg-gradient-to-b from-background/85 via-background/60 to-transparent p-6 pb-8">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-focus-ring">
                {DIVUP_POINTS.completionCallout.label}
              </p>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-heading">
                {DIVUP_POINTS.completionCallout.text}
              </p>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * 07 / SEASON RECORDS — Fixed Borderless Fading Cards
 * ─────────────────────────────────────────────────────────────────────────── */
export function DivupRecordsCorporateSection() {
  const fixtures = DIVUP_SEASON_RECORDS.fixtures ?? [];

  return (
    <section id={DIVUP_SEASON_RECORDS.id} className="scroll-mt-24 bg-section py-24 md:py-32">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Rail: Header + 6 Borderless Fading Stat Cards + Model Note */}
          <div className="lg:col-span-5">
            <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
              / Season Records
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
              <span className="text-heading">A record supporters can </span>
              <span className="text-focus-ring">trust.</span>
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {DIVUP_SEASON_RECORDS.subtitle}
            </p>

            {/* Borderless Fading KPI Cards */}
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-4">
              {DIVUP_SEASON_RECORDS.scorecardStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border-0 bg-gradient-to-b from-background via-background/90 to-transparent p-4 pb-5 sm:p-5 sm:pb-6"
                >
                  <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-sports text-2xl leading-none tracking-wide text-heading sm:text-4xl">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border-0 bg-gradient-to-b from-background/85 via-background/55 to-transparent p-6 pb-8">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-maroon">
                {DIVUP_SEASON_RECORDS.callout.label}
              </p>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-heading">
                {DIVUP_SEASON_RECORDS.callout.text}
              </p>
            </div>
          </div>

          {/* Right Rail: Fixed Borderless Fading Ten-Match Ledger Card */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-2xl border-0 bg-gradient-to-b from-background via-background/95 to-background/25 p-4 pb-7 sm:p-7 sm:pb-9">
              <div className="overflow-x-auto">
                <table className="w-full text-left" aria-label={DIVUP_SEASON_RECORDS.title}>
                  <thead>
                    <tr>
                      {DIVUP_SEASON_RECORDS.tableHeaders.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="pb-3 pr-2 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring last:pr-0 last:text-right sm:pb-4 sm:pr-5 sm:text-[11px] sm:tracking-[0.18em]"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-divider/45">
                    {fixtures.map((fixture) => {
                      const isPlayed = fixture.result !== "—" && fixture.result !== "Scheduled";
                      return (
                        <tr key={fixture.md} className={isPlayed ? "bg-section/50" : undefined}>
                          <td className="py-2.5 pr-2 font-sports text-base tracking-wider text-maroon sm:py-3 sm:pr-5 sm:text-xl">
                            {fixture.md}
                          </td>
                          <td className="py-2.5 pr-2 font-body text-xs font-medium text-heading sm:py-3 sm:pr-5 sm:text-sm">
                            {fixture.opponent}
                          </td>
                          <td className="py-2.5 pr-2 font-body text-xs tabular-nums text-text sm:py-3 sm:pr-5 sm:text-sm">
                            {fixture.result}
                          </td>
                          <td className="py-2.5 text-right font-body text-xs font-semibold tabular-nums text-heading sm:py-3 sm:text-sm">
                            {fixture.points}
                          </td>
                        </tr>
                      );
                    })}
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

/* ───────────────────────────────────────────────────────────────────────────
 * 08 / ROAD TO CFA — Fixed Borderless Fading Cards
 * ─────────────────────────────────────────────────────────────────────────── */
export function DivupRoadToCfaCorporateSection() {
  const lastLadderIndex = DIVUP_ROAD_TO_CFA.ladder.length - 1;

  return (
    <section id={DIVUP_ROAD_TO_CFA.id} className="scroll-mt-24 bg-background py-24 md:py-32">
      <div className={CONTAINER_CLASSES}>
        <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Header + Borderless Fading Fixed Ladder Card */}
          <div className="lg:col-span-5">
            <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
              / Road To CFA
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
              <span className="text-heading">The gate after </span>
              <span className="text-focus-ring">DIVUP1.</span>
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {DIVUP_ROAD_TO_CFA.subtitle}
            </p>

            <div className="mt-8 rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent p-6 pb-8">
              <div className="flex flex-wrap items-center gap-2">
                {DIVUP_ROAD_TO_CFA.ladder.map((step, index) => (
                  <span key={step.name} className="inline-flex items-center gap-2">
                    <span
                      className={cn(
                        "rounded-lg border-0 px-3 py-1.5 font-subheading text-sm font-extrabold tracking-tight sm:text-base",
                        step.active ? "bg-maroon text-on-primary" : "bg-background/90 text-heading",
                      )}
                    >
                      {step.name}
                    </span>
                    {index < lastLadderIndex ? (
                      <ArrowRight size={14} className="text-focus-ring" aria-hidden="true" />
                    ) : null}
                  </span>
                ))}
              </div>

              <p className="mt-4 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-maroon">
                {DIVUP_ROAD_TO_CFA.gateTitle} • {DIVUP_ROAD_TO_CFA.gateSubtitle}
              </p>
            </div>
          </div>

          {/* Right Fixed Borderless Fading Cards */}
          <div className="space-y-4 lg:col-span-6 lg:col-start-7">
            {DIVUP_ROAD_TO_CFA.items.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent p-5 pb-7 sm:p-7"
              >
                <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-3 sm:grid-cols-[2.75rem_1fr] sm:gap-4">
                  <span className="font-sports text-3xl leading-none tracking-wider text-maroon">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-subheading text-xl font-bold text-heading sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-2xl border-0 bg-gradient-to-b from-subtle via-subtle/75 to-transparent p-6 pb-8">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-focus-ring">
                {DIVUP_ROAD_TO_CFA.callout.label}
              </p>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-heading">
                {DIVUP_ROAD_TO_CFA.callout.text}
              </p>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * 09 / PROVISIONAL STATUS — Fixed Borderless Fading Spec Cards
 * ─────────────────────────────────────────────────────────────────────────── */
export function DivupStatusSummaryCorporateSection() {
  return (
    <section id={DIVUP_ONE_PAGE_SUMMARY.id} className="scroll-mt-24 bg-section py-24 md:py-32">
      <div className={CONTAINER_CLASSES}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-subheading text-base italic tracking-wide text-focus-ring sm:text-lg">
              / Provisional Status
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
              <span className="text-heading">Working framework in </span>
              <span className="text-focus-ring">one page.</span>
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {DIVUP_ONE_PAGE_SUMMARY.subtitle}
            </p>

            <div className="mt-8 rounded-2xl border-0 bg-gradient-to-b from-background/90 via-background/60 to-transparent p-6 pb-8">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-maroon">
                {DIVUP_ONE_PAGE_SUMMARY.callout.label}
              </p>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-heading">
                {DIVUP_ONE_PAGE_SUMMARY.callout.text}
              </p>
            </div>
          </div>

          {/* Fixed Borderless Fading Cards Grid With Subtle Edge Fade */}
          <dl
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6"
            style={{
              maskImage: "linear-gradient(to bottom, black 88%, rgba(0,0,0,0.45) 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 88%, rgba(0,0,0,0.45) 100%)",
            }}
          >
            {DIVUP_ONE_PAGE_SUMMARY.rows.map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border-0 bg-gradient-to-b from-background via-background/90 to-transparent p-5 pb-7 sm:p-6"
              >
                <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-maroon">
                  {row.label}
                </dt>
                <dd className="mt-2 font-body text-base font-bold leading-snug text-heading sm:text-lg">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
