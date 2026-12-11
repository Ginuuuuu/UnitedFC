import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { CommunityVotingBoard } from "@/components/community/CommunityVotingBoard";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { ROUTES } from "@/constants";
import { EDITORIAL_THEMES, getEditorialTheme } from "@/constants/editorialPalette";
import { COMMUNITY_VOTING_DATA } from "@/data/community";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Community Routine",
  description:
    "Four open supporter suggestion polls, seasonal proposal standards, and secret-ballot governance tiers for United Thamizhagam FC.",
};

export default function CommunityPage() {
  const { hero, communityRoutine, privateSection } = COMMUNITY_VOTING_DATA;
  const { seasonalSchedule } = communityRoutine;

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
        secondSection={<CommunityVotingBoard />}
      />

      {/* Community Routine: Proposal Workflow Steps + Seasonal Voting Cadence */}
      <section id={communityRoutine.id} className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#350008]">
                {communityRoutine.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                {communityRoutine.title}
              </h2>
            </div>

            <p className="font-body text-sm leading-relaxed text-text sm:text-base lg:col-span-5 lg:col-start-8">
              {communityRoutine.subtitle}
            </p>
          </RevealBlock>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {communityRoutine.proposalStandards.map((item, idx) => {
              const theme = getEditorialTheme(idx);
              return (
                <RevealBlock key={item.step} delay={idx * 0.05} className="h-full">
                  <article
                    className={cn(
                      "flex h-full flex-col justify-between rounded-[6px] p-6 sm:p-8",
                      theme.softBg,
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            "font-sports text-4xl leading-none tracking-wider",
                            theme.accentText,
                          )}
                        >
                          {item.step}
                        </span>
                        <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading/85">
                          {item.phase}
                        </span>
                      </div>

                      <h3 className="mt-5 font-subheading text-xl font-extrabold leading-snug text-heading sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                        {item.rule}
                      </p>
                    </div>

                    <p
                      className={cn(
                        "mt-6 inline-flex w-fit rounded-[6px] px-3 py-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em]",
                        theme.badge,
                      )}
                    >
                      {item.standard}
                    </p>
                  </article>
                </RevealBlock>
              );
            })}
          </div>

          <RevealBlock className="mt-20 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
                {seasonalSchedule.eyebrow}
              </p>
              <h3 className="mt-3 font-subheading text-3xl font-extrabold leading-tight text-heading sm:text-4xl">
                {seasonalSchedule.title}
              </h3>
              <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                {seasonalSchedule.note}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {seasonalSchedule.windows.map((windowItem, idx) => {
                const winTheme = getEditorialTheme(idx + 1);
                return (
                  <article
                    key={windowItem.code}
                    className={cn(
                      "flex h-full flex-col justify-between rounded-[6px] p-6",
                      winTheme.softBg,
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            "font-subheading text-[11px] font-bold uppercase tracking-[0.18em]",
                            winTheme.accentText,
                          )}
                        >
                          {windowItem.code}
                        </span>
                        <span
                          className={cn(
                            "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                            winTheme.softBadge,
                          )}
                        >
                          {windowItem.cadence}
                        </span>
                      </div>

                      <h4 className="mt-4 font-subheading text-lg font-extrabold leading-snug text-heading sm:text-xl">
                        {windowItem.title}
                      </h4>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
                        {windowItem.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Mode 2: Private Voting (Secret Ballot Gate, 2×2 Tier Eligibility Cards, Governance Safeguards) */}
      <section id={privateSection.id} className="scroll-mt-24 bg-[#E8D6C5]/45 py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <RevealBlock>
                <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#350008]">
                  {privateSection.eyebrow}
                </p>
                <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                  {privateSection.title}
                </h2>
                <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
                  {privateSection.subtitle}
                </p>

                <div className="mt-8 rounded-[6px] bg-background p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#DED9D3] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#111113]">
                    <Lock size={13} aria-hidden="true" />
                    <span>{privateSection.gateStatus.badge}</span>
                  </span>

                  <p className="mt-3 font-subheading text-base font-extrabold leading-snug text-heading">
                    {privateSection.gateStatus.label}
                  </p>
                  <p className="mt-2 font-body text-sm leading-relaxed text-text">
                    {privateSection.gateStatus.detail}
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href={ROUTES.JOIN}
                    className={cn(
                      "inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-8 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] transition-colors",
                      EDITORIAL_THEMES.darkBurgundy.solidBg,
                      EDITORIAL_THEMES.darkBurgundy.solidBgHover,
                    )}
                  >
                    <span>Join</span>
                    <ArrowRight size={15} className="text-[#D6B58C]" aria-hidden="true" />
                  </Link>
                </div>
              </RevealBlock>
            </div>

            <div className="lg:col-span-7">
              <RevealBlock delay={0.05}>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {privateSection.eligibilityTiers.map((row, idx) => {
                    const tierTheme = row.eligible
                      ? getEditorialTheme(idx)
                      : EDITORIAL_THEMES.stoneGrey;
                    return (
                      <article
                        key={row.tier}
                        className="flex h-full flex-col justify-between rounded-[6px] bg-background p-6"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-subheading text-2xl font-extrabold text-heading">
                              {row.tier}
                            </h3>
                            <span
                              className={cn(
                                "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                                row.eligible ? tierTheme.badge : tierTheme.softBadge,
                              )}
                            >
                              {row.eligible ? "Ballot Eligible" : "Public Only"}
                            </span>
                          </div>

                          <p
                            className={cn(
                              "mt-3 font-sports text-3xl leading-none tracking-wide sm:text-4xl",
                              tierTheme.accentText,
                            )}
                          >
                            {row.cost}
                          </p>
                        </div>

                        <dl className={cn("mt-6 space-y-3 rounded-[6px] p-4", tierTheme.softBg)}>
                          <div>
                            <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                              Private Ballot
                            </dt>
                            <dd
                              className={cn(
                                "mt-0.5 font-body text-sm font-semibold",
                                tierTheme.deepText,
                              )}
                            >
                              {row.voteAccess}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                              Election Standing
                            </dt>
                            <dd className="mt-0.5 font-body text-sm leading-snug text-heading">
                              {row.electionAccess}
                            </dd>
                          </div>
                        </dl>
                      </article>
                    );
                  })}
                </div>
              </RevealBlock>

              <RevealBlock delay={0.08} className="mt-10">
                <p className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-[#7A1725]">
                  {privateSection.governanceRulesEyebrow}
                </p>
                <h3 className="mt-2 font-subheading text-2xl font-extrabold text-heading sm:text-3xl">
                  {privateSection.governanceRulesTitle}
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {privateSection.governanceRules.map((rule, idx) => {
                    const ruleTheme = getEditorialTheme(idx + 2);
                    return (
                      <article
                        key={rule.code}
                        className={cn("rounded-[6px] p-5 sm:p-6", ruleTheme.softBg)}
                      >
                        <span
                          className={cn(
                            "font-sports text-2xl leading-none tracking-wider",
                            ruleTheme.accentText,
                          )}
                        >
                          {rule.code}
                        </span>
                        <h4 className="mt-2.5 font-subheading text-lg font-bold text-heading">
                          {rule.title}
                        </h4>
                        <p className="mt-2 font-body text-sm leading-relaxed text-text">
                          {rule.detail}
                        </p>
                      </article>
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
