import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { EDITORIAL_THEMES, getEditorialTheme } from "@/constants/editorialPalette";
import { FAN_OWNED_DATA } from "@/data/fanOwned";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "100% Fan-Owned",
  description:
    "Plain-language guide to 100% fan ownership at United Thamizhagam FC, four structural safeguards, annual governance cadence, and the Year 01 Annual Transparency Report stub.",
};

export default function FanOwnedPage() {
  const { hero, explainer, safeguards, governanceCycle, transparencyReport } = FAN_OWNED_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <section id={explainer.id} className="scroll-mt-24 bg-[#DED9D3] py-20 md:py-28">
            <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:col-span-4">
                <RevealBlock>
                  <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
                    {explainer.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
                    {explainer.title}
                  </h2>
                  <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
                    {explainer.subtitle}
                  </p>

                  <div className="mt-8 rounded-[6px] bg-[#E8D6C5] p-6">
                    <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-[#350008]">
                      {explainer.summaryCard.label}
                    </p>
                    <p className="mt-2 font-subheading text-lg font-extrabold leading-snug text-heading">
                      {explainer.summaryCard.title}
                    </p>
                    <p className="mt-2.5 font-body text-xs leading-relaxed text-heading/85 sm:text-sm">
                      {explainer.summaryCard.detail}
                    </p>
                  </div>
                </RevealBlock>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
                {explainer.points.map((point, index) => {
                  const theme = getEditorialTheme(index);
                  return (
                    <RevealBlock key={point.number} delay={index * 0.04} className="h-full">
                      <article className="flex h-full flex-col justify-between rounded-[6px] bg-background p-6 sm:p-7">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={cn(
                                "font-sports text-4xl leading-none tracking-wider",
                                theme.accentText,
                              )}
                            >
                              {point.number}
                            </span>
                            <span
                              className={cn(
                                "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                                theme.softBadge,
                              )}
                            >
                              {point.tag}
                            </span>
                          </div>
                          <h3 className="mt-4 font-subheading text-xl font-bold leading-snug text-heading sm:text-2xl">
                            {point.title}
                          </h3>
                          <p className="mt-3 font-body text-sm leading-relaxed text-text">
                            {point.detail}
                          </p>
                        </div>

                        <div className={cn("mt-6 rounded-[6px] px-4 py-3", theme.softBg)}>
                          <p
                            className={cn(
                              "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                              theme.deepText,
                            )}
                          >
                            In Practice
                          </p>
                          <p className="mt-1 font-body text-xs font-medium leading-relaxed text-heading">
                            {point.practice}
                          </p>
                        </div>
                      </article>
                    </RevealBlock>
                  );
                })}
              </div>
            </div>
          </section>
        }
      />

      {/* Section 02: Structural Safeguards */}
      <section id={safeguards.id} className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#350008]">
                {safeguards.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
                {safeguards.title}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="font-body text-sm leading-relaxed text-text sm:text-base">
                {safeguards.subtitle}
              </p>
              <div className="mt-5 rounded-[6px] bg-[#E8D6C5] p-5">
                <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A1725]">
                  {safeguards.charterNote.label}
                </p>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-heading sm:text-sm">
                  {safeguards.charterNote.text}
                </p>
              </div>
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {safeguards.rules.map((rule, index) => {
              const theme = getEditorialTheme(index);
              return (
                <RevealBlock key={rule.code} delay={index * 0.05} className="h-full">
                  <article
                    className={cn(
                      "flex h-full flex-col justify-between rounded-[6px] p-7 sm:p-8",
                      theme.softBg,
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={cn(
                            "font-sports text-2xl leading-none tracking-wider sm:text-3xl",
                            theme.accentText,
                          )}
                        >
                          {rule.code}
                        </span>
                        <span
                          className={cn(
                            "rounded-[6px] bg-background px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                            theme.accentText,
                          )}
                        >
                          {rule.category}
                        </span>
                      </div>

                      <h3 className="mt-5 font-subheading text-2xl font-extrabold leading-snug text-heading">
                        {rule.title}
                      </h3>
                      <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                        {rule.detail}
                      </p>
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-3 rounded-[6px] bg-background p-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-4">
                      <span
                        className={cn(
                          "rounded-[6px] px-3 py-1.5 text-center font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                          theme.badge,
                        )}
                      >
                        {rule.threshold}
                      </span>
                      <p className="font-body text-xs font-semibold leading-snug text-heading">
                        {rule.enforcement}
                      </p>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 03: Annual Governance Cadence — Dark Burgundy Stage */}
      <section
        id={governanceCycle.id}
        className={cn("scroll-mt-24 py-20 md:py-28", EDITORIAL_THEMES.darkBurgundy.deepBg)}
      >
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p
                className={cn(
                  "font-subheading text-xs font-bold uppercase tracking-[0.22em]",
                  EDITORIAL_THEMES.antiqueGold.lightAccentOnDark,
                )}
              >
                {governanceCycle.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-on-primary sm:text-5xl">
                {governanceCycle.title}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
                {governanceCycle.subtitle}
              </p>
              <div className="mt-5 rounded-[6px] bg-background p-5 text-heading">
                <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A1725]">
                  {governanceCycle.cadenceNote.label}
                </p>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-text sm:text-sm">
                  {governanceCycle.cadenceNote.text}
                </p>
              </div>
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {governanceCycle.stages.map((stage, index) => {
              const theme = getEditorialTheme(index);
              return (
                <RevealBlock key={stage.step} delay={index * 0.05} className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-[6px] bg-background p-7 text-heading sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={cn(
                            "font-sports text-4xl leading-none tracking-wider",
                            theme.accentText,
                          )}
                        >
                          {stage.step}
                        </span>
                        <span
                          className={cn(
                            "rounded-[6px] px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                            theme.softBadge,
                          )}
                        >
                          {stage.cadence}
                        </span>
                      </div>

                      <h3 className="mt-4 font-subheading text-2xl font-extrabold leading-snug text-heading">
                        {stage.title}
                      </h3>
                      <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                        {stage.detail}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "mt-7 grid grid-cols-1 gap-4 rounded-[6px] p-4 sm:grid-cols-2",
                        theme.softBg,
                      )}
                    >
                      <div>
                        <p
                          className={cn(
                            "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                            theme.deepText,
                          )}
                        >
                          Who Participates
                        </p>
                        <p className="mt-1 font-body text-xs font-semibold text-heading">
                          {stage.access}
                        </p>
                      </div>
                      <div>
                        <p
                          className={cn(
                            "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                            theme.deepText,
                          )}
                        >
                          Published Output
                        </p>
                        <p className="mt-1 font-body text-xs font-semibold text-heading">
                          {stage.deliverable}
                        </p>
                      </div>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 04: Annual Transparency Report Stub */}
      <section id={transparencyReport.id} className="scroll-mt-24 bg-[#E8D6C5]/45 py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <RevealBlock>
                <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#350008]">
                  {transparencyReport.eyebrow}
                </p>
                <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                  {transparencyReport.title}
                </h2>
                <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
                  {transparencyReport.statusNote}
                </p>

                <div className="mt-8 rounded-[6px] bg-background p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-[#7A1725]">
                      {transparencyReport.statusPanel.period}
                    </span>
                    <span className="rounded-[6px] bg-[#111113] px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-[#FBF7F6]">
                      {transparencyReport.statusPanel.status}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-[6px] bg-[#DED9D3] p-3.5">
                      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#350008]">
                        Ledger Basis
                      </p>
                      <p className="mt-1 font-body text-xs font-semibold text-heading">
                        {transparencyReport.statusPanel.basis}
                      </p>
                    </div>
                    <div className="rounded-[6px] bg-[#E8D6C5] p-3.5">
                      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#A64B50]">
                        Audit Status
                      </p>
                      <p className="mt-1 font-body text-xs font-semibold text-heading">
                        {transparencyReport.statusPanel.auditState}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 font-body text-xs leading-relaxed text-text sm:text-sm">
                    {transparencyReport.statusPanel.explanation}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    href={transparencyReport.ctas.primary.href}
                    className={cn(
                      "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-8 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] transition-colors",
                      EDITORIAL_THEMES.wineRed.solidBg,
                      EDITORIAL_THEMES.wineRed.solidBgHover,
                    )}
                  >
                    <span>{transparencyReport.ctas.primary.label}</span>
                    <ArrowRight size={15} className="text-[#D6B58C]" aria-hidden="true" />
                  </Link>

                  <Link
                    href={transparencyReport.ctas.secondary.href}
                    className="inline-flex items-center gap-2 whitespace-nowrap font-subheading text-xs font-bold uppercase tracking-[0.16em] text-[#350008] transition-colors hover:text-[#7A1725]"
                  >
                    <span>{transparencyReport.ctas.secondary.label}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </RevealBlock>
            </div>

            <div className="lg:col-span-7">
              <RevealBlock delay={0.05}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {transparencyReport.ledgerRows.map((row, idx) => {
                    const rowTheme = getEditorialTheme(idx);
                    return (
                      <article
                        key={row.code}
                        className="flex h-full flex-col justify-between rounded-[6px] bg-background p-6"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-text">
                              {row.code}
                            </span>
                            <span
                              className={cn(
                                "rounded-[6px] px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                                rowTheme.softBadge,
                              )}
                            >
                              {row.category}
                            </span>
                          </div>
                          <h3
                            className={cn(
                              "mt-3 font-subheading text-xs font-bold uppercase tracking-[0.16em]",
                              rowTheme.accentText,
                            )}
                          >
                            {row.label}
                          </h3>
                          <p className="mt-2 font-sports text-4xl leading-none tracking-wide text-heading sm:text-5xl">
                            {row.value}
                          </p>
                        </div>
                        <p className="mt-3 font-body text-xs leading-relaxed text-text">
                          {row.note}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </RevealBlock>

              <RevealBlock delay={0.1} className="mt-6 rounded-[6px] bg-[#DED9D3] p-6 sm:p-7">
                <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-[#7A1725]">
                  {transparencyReport.methodology.eyebrow}
                </p>
                <h3 className="mt-2 font-subheading text-xl font-extrabold text-heading sm:text-2xl">
                  {transparencyReport.methodology.title}
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {transparencyReport.methodology.items.map((item, idx) => {
                    const mTheme = getEditorialTheme(idx);
                    return (
                      <div key={item.title} className="rounded-[6px] bg-background p-4">
                        <p
                          className={cn(
                            "font-subheading text-[11px] font-bold uppercase tracking-[0.14em]",
                            mTheme.accentText,
                          )}
                        >
                          {item.title}
                        </p>
                        <p className="mt-2 font-body text-xs leading-relaxed text-text">
                          {item.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
