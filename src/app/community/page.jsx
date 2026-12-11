import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { CommunityVotingBoard } from "@/components/community/CommunityVotingBoard";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { ROUTES } from "@/constants";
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
        overlayTone="secondary"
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
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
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
            {communityRoutine.proposalStandards.map((item, idx) => (
              <RevealBlock key={item.step} delay={idx * 0.05} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-[6px] bg-section p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-sports text-4xl leading-none tracking-wider text-primary">
                        {item.step}
                      </span>
                      <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading/80">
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

                  <p className="mt-6 inline-flex w-fit rounded-[6px] bg-background px-3 py-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                    {item.standard}
                  </p>
                </article>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock className="mt-20 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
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
              {seasonalSchedule.windows.map((windowItem) => (
                <article
                  key={windowItem.code}
                  className="flex h-full flex-col justify-between rounded-[6px] bg-surface/75 p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                        {windowItem.code}
                      </span>
                      <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading/85">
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
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Mode 2: Private Voting (Secret Ballot Gate & 2×2 Tier Eligibility Cards) */}
      <section
        id={privateSection.id}
        className="scroll-mt-24 bg-secondary py-16 text-on-primary md:py-24"
      >
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <RevealBlock>
                <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-accent">
                  {privateSection.eyebrow}
                </p>
                <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-on-primary sm:text-5xl">
                  {privateSection.title}
                </h2>
                <p className="mt-4 font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
                  {privateSection.subtitle}
                </p>

                <div className="mt-6 rounded-[6px] bg-background p-5 text-heading">
                  <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-primary/10 px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    <Lock size={13} aria-hidden="true" />
                    <span>{privateSection.gateStatus.badge}</span>
                  </span>

                  <p className="mt-2.5 font-subheading text-sm font-extrabold leading-snug text-heading sm:text-base">
                    {privateSection.gateStatus.label}
                  </p>
                  <p className="mt-1.5 font-body text-sm leading-relaxed text-text">
                    {privateSection.gateStatus.detail}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={ROUTES.JOIN}
                    className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-primary px-8 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-opacity hover:opacity-90"
                  >
                    <span>Join</span>
                    <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                  </Link>
                </div>
              </RevealBlock>
            </div>

            <div className="lg:col-span-7">
              <RevealBlock delay={0.05}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {privateSection.eligibilityTiers.map((row) => (
                    <article
                      key={row.tier}
                      className={cn(
                        "flex h-full flex-col justify-between rounded-[6px] p-5 text-heading sm:p-6",
                        row.eligible ? "bg-background" : "bg-section",
                      )}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-subheading text-xl font-extrabold text-heading sm:text-2xl">
                            {row.tier}
                          </h3>
                          <span
                            className={cn(
                              "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                              row.eligible
                                ? "bg-primary/10 text-primary"
                                : "bg-surface text-heading/75",
                            )}
                          >
                            {row.eligible ? "Ballot Eligible" : "Public Only"}
                          </span>
                        </div>

                        <p className="mt-2.5 font-sports text-2xl leading-none tracking-wide text-primary sm:text-3xl">
                          {row.cost}
                        </p>
                      </div>

                      <dl className="mt-5 space-y-2.5 rounded-[6px] bg-section/80 p-4">
                        <div>
                          <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                            Private Ballot
                          </dt>
                          <dd
                            className={cn(
                              "mt-0.5 font-body text-sm font-semibold",
                              row.eligible ? "text-primary" : "text-heading/75",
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
                  ))}
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
