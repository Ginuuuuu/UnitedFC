import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FoundingBoardShowcase } from "@/components/founding/FoundingBoardShowcase";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { EDITORIAL_THEMES, getEditorialTheme } from "@/constants/editorialPalette";
import { FOUNDING_TEAM_DATA } from "@/data/foundingTeam";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Founding Team",
  description:
    "Seven founding seats — four confirmed profiles including ENOMOTIA leadership and three seats queued To Be Announced.",
};

export default function FoundingTeamPage() {
  const { hero, thesis, pillars, principles, milestones, closing } = FOUNDING_TEAM_DATA;

  return (
    <main className="bg-background">
      {/* Section 1 Preserved + Section 2 Thesis */}
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <section className="w-full bg-[#DED9D3] py-20 md:py-28">
            <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
              <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
                {/* Left Column: Operating Thesis + Strategic Backing Callout Card */}
                <div className="lg:col-span-6">
                  <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
                    {thesis.eyebrow}
                  </p>
                  <h2 className="mt-4 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
                    {thesis.title}
                  </h2>
                  <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-text sm:text-lg">
                    <EnomotiaText text={thesis.description} />
                  </p>

                  <div className="mt-8 rounded-[6px] bg-background p-6 sm:p-7">
                    <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-[#A64B50]">
                      {thesis.anchorNote.label}
                    </p>
                    <p className="mt-2.5 font-body text-sm leading-relaxed text-heading/90 sm:text-base">
                      <EnomotiaText text={thesis.anchorNote.text} />
                    </p>

                    {thesis.anchorNote.highlights?.length ? (
                      <ul className="mt-4 space-y-2 font-body text-xs leading-relaxed text-text sm:text-sm">
                        {thesis.anchorNote.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span className="font-bold text-[#7A1725]" aria-hidden="true">
                              +
                            </span>
                            <span>
                              <EnomotiaText text={highlight} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <a
                    href="#founders-board"
                    className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#350008] px-7 py-3.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-[#FBF7F6] transition-colors hover:bg-[#7A1725]"
                  >
                    <span>{thesis.ctaLabel}</span>
                    <ArrowDown size={15} className="text-[#D6B58C]" aria-hidden="true" />
                  </a>
                </div>

                {/* Right Column: 2x2 Metrics Cards With Muted Heritage Colors */}
                <div className="lg:col-span-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {thesis.metrics.map((metric, index) => {
                      const theme = getEditorialTheme(index);
                      return (
                        <div
                          key={metric.label}
                          className={cn(
                            "flex flex-col justify-between rounded-[6px] p-6",
                            index === 0 ? "bg-background" : theme.softBg,
                          )}
                        >
                          <p
                            className={cn(
                              "font-sports text-5xl leading-none tracking-wide sm:text-6xl",
                              theme.accentText,
                            )}
                          >
                            {metric.value}
                          </p>
                          <div className="mt-5">
                            <p className="font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading sm:text-sm">
                              {metric.label}
                            </p>
                            {metric.detail ? (
                              <p className="mt-2 font-body text-xs leading-relaxed text-text">
                                {metric.detail}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </RevealBlock>
            </div>
          </section>
        }
      />

      {/* Section 3: Interactive Master-Detail 7-Founder Board */}
      <FoundingBoardShowcase />

      {/* Section 4: Three Operating Wings + Non-Negotiable Standards */}
      <section className="w-full bg-[#E8D6C5]/45 py-24 md:py-32">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          {/* Operating Wings Header */}
          <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#350008]">
                {pillars.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                {pillars.title}
              </h2>
            </div>

            <p className="font-body text-sm leading-relaxed text-text sm:text-base lg:col-span-5 lg:col-start-8">
              {pillars.subtitle}
            </p>
          </RevealBlock>

          {/* 3 Wing Cards */}
          <RevealBlock>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {pillars.items.map((wing, index) => {
                const theme = getEditorialTheme(index);
                return (
                  <article
                    key={wing.code}
                    className="flex h-full flex-col justify-between rounded-[6px] bg-background p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={cn(
                            "font-subheading text-xs font-bold uppercase tracking-[0.18em]",
                            theme.accentText,
                          )}
                        >
                          {wing.code}
                        </span>
                        {wing.status ? (
                          <span
                            className={cn(
                              "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                              theme.softBadge,
                            )}
                          >
                            {wing.status}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-subheading text-2xl font-bold leading-snug text-heading">
                        {wing.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em]",
                          theme.accentText,
                        )}
                      >
                        <EnomotiaText text={wing.seats} />
                      </p>

                      <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                        <EnomotiaText text={wing.summary} />
                      </p>
                    </div>

                    {wing.deliverables?.length ? (
                      <div className={cn("mt-6 rounded-[6px] p-4", theme.softBg)}>
                        <p
                          className={cn(
                            "font-subheading text-[10px] font-bold uppercase tracking-[0.18em]",
                            theme.deepText,
                          )}
                        >
                          Wing Deliverables
                        </p>
                        <ul className="mt-3 space-y-2 font-body text-xs leading-relaxed text-heading/90">
                          {wing.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex items-start gap-2.5">
                              <span
                                className={cn("font-bold", theme.accentText)}
                                aria-hidden="true"
                              >
                                +
                              </span>
                              <span>
                                <EnomotiaText text={deliverable} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </RevealBlock>

          {/* Non-Negotiable Standards: 4 Standard Cards */}
          <RevealBlock className="mt-24 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#A64B50]">
                {principles.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl">
                {principles.title}
              </h2>
              {principles.subtitle ? (
                <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                  {principles.subtitle}
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {principles.items.map((item, index) => {
                const theme = getEditorialTheme(index + 2);
                return (
                  <article
                    key={item.code}
                    className="flex h-full flex-col justify-between rounded-[6px] bg-background p-6 sm:p-7"
                  >
                    <div>
                      <span
                        className={cn(
                          "font-sports text-3xl leading-none tracking-wider",
                          theme.accentText,
                        )}
                      >
                        {item.code}
                      </span>
                      <h3 className="mt-3 font-subheading text-xl font-bold text-heading sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
                        {item.detail}
                      </p>
                    </div>

                    {item.enforcement ? (
                      <div className={cn("mt-5 rounded-[6px] px-4 py-3", theme.softBg)}>
                        <p
                          className={cn(
                            "font-subheading text-[10px] font-bold uppercase tracking-[0.18em]",
                            theme.deepText,
                          )}
                        >
                          Enforcement
                        </p>
                        <p className="mt-1 font-body text-xs font-medium leading-relaxed text-heading/90">
                          <EnomotiaText text={item.enforcement} />
                        </p>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Section 5: Institutional Rollout Milestones (4 Milestone Cards) */}
      <section className="w-full bg-background py-24 md:py-32">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
                {milestones.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                {milestones.title}
              </h2>
            </div>

            <p className="font-body text-sm leading-relaxed text-text sm:text-base lg:col-span-5 lg:col-start-8">
              {milestones.subtitle}
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {milestones.items.map((item, index) => {
              const theme = getEditorialTheme(index);
              return (
                <RevealBlock key={item.code} delay={index * 0.05}>
                  <article
                    className={cn(
                      "flex h-full flex-col justify-between rounded-[6px] p-6 sm:p-8",
                      theme.softBg,
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-baseline gap-3">
                          <span
                            className={cn(
                              "font-sports text-3xl leading-none tracking-wider",
                              theme.accentText,
                            )}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                            {item.seats}
                          </span>
                        </div>

                        <span
                          className={cn(
                            "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                            item.isActive ? theme.badge : "bg-background text-heading",
                          )}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h3 className="mt-4 font-subheading text-2xl font-extrabold leading-snug text-heading">
                        {item.title}
                      </h3>
                      <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                        <EnomotiaText text={item.summary} />
                      </p>
                    </div>

                    {item.deliverables?.length ? (
                      <div className="mt-6 rounded-[6px] bg-background p-4 sm:p-5">
                        <p
                          className={cn(
                            "font-subheading text-[10px] font-bold uppercase tracking-[0.18em]",
                            theme.accentText,
                          )}
                        >
                          Phase Deliverables
                        </p>
                        <ul className="mt-3 space-y-2 font-body text-xs leading-relaxed text-heading/90 sm:text-sm">
                          {item.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex items-start gap-2.5">
                              <span
                                className={cn("font-bold", theme.accentText)}
                                aria-hidden="true"
                              >
                                +
                              </span>
                              <span>
                                <EnomotiaText text={deliverable} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing Action Banner — Near Black & Burgundy Editorial Tone */}
      <section className={cn("w-full py-24 md:py-28", EDITORIAL_THEMES.nearBlack.deepBg)}>
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p
                className={cn(
                  "font-subheading text-xs font-bold uppercase tracking-[0.22em]",
                  EDITORIAL_THEMES.antiqueGold.lightAccentOnDark,
                )}
              >
                {closing.eyebrow}
              </p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-on-primary sm:text-5xl">
                {closing.title}
              </h2>
              <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
                {closing.description}
              </p>

              {closing.highlights?.length ? (
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {closing.highlights.map((highlight, index) => {
                    const statTone =
                      index === 0
                        ? EDITORIAL_THEMES.antiqueGold.lightAccentOnDark
                        : index === 1
                          ? EDITORIAL_THEMES.mutedRose.lightAccentOnDark
                          : EDITORIAL_THEMES.wineRed.lightAccentOnDark;
                    return (
                      <div key={highlight.label} className="rounded-[6px] bg-background/10 p-4">
                        <p
                          className={cn(
                            "font-sports text-3xl leading-none tracking-wide",
                            statTone,
                          )}
                        >
                          {highlight.value}
                        </p>
                        <p className="mt-2 font-subheading text-[11px] font-semibold uppercase tracking-[0.14em] text-on-primary/90">
                          {highlight.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[6px] bg-background p-7 text-heading sm:p-8">
                <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-[#7A1725]">
                  {closing.cardTitle}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                  {closing.cardDescription}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href={closing.primaryCta.href}
                    className={cn(
                      "inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-8 py-3.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors",
                      EDITORIAL_THEMES.darkBurgundy.solidBg,
                      EDITORIAL_THEMES.darkBurgundy.solidBgHover,
                    )}
                  >
                    <span>{closing.primaryCta.label}</span>
                    <ArrowRight size={15} className="text-[#D6B58C]" aria-hidden="true" />
                  </Link>

                  <Link
                    href={closing.secondaryCta.href}
                    className={cn(
                      "inline-flex items-center gap-2 whitespace-nowrap rounded-[6px] px-5 py-3.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors",
                      EDITORIAL_THEMES.stoneGrey.softBadge,
                      EDITORIAL_THEMES.stoneGrey.softBgHover,
                    )}
                  >
                    <span>{closing.secondaryCta.label}</span>
                    <ArrowRight size={14} className="text-[#350008]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
