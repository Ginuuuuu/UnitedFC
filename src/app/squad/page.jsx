import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { SquadDirectory } from "@/components/squad/SquadDirectory";
import { SquadEditorialSection } from "@/components/squad/SquadEditorialSection";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { SQUAD_DATA } from "@/data/clubPages";

export const metadata = {
  title: "Squad",
  description: "UnitedFC First Team squad roster, tactical structure, and open trials pathway.",
};

export default function SquadPage() {
  const { system, roster, trialsBanner } = SQUAD_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="squad"
            description="High-tempo pressing, clean ball progression, and a dressing room locked in for all ninety minutes."
            bullets={[
              "4-3-3 vertical press identity",
              "Full first-team unit breakdown",
              "Open trials every ten-match cycle",
            ]}
          />
        }
        secondSection={<SquadEditorialSection />}
      />

      <section className="flex min-h-[75svh] items-center bg-surface py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock>
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {system.eyebrow}
            </p>
            <h2 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
              {system.title}
            </h2>
            <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-text sm:text-lg">
              {system.description}
            </p>

            <div className="mt-14 grid grid-cols-2 gap-8 border-t border-divider pt-10 md:grid-cols-4">
              {system.specs.map((spec) => (
                <div key={spec.label}>
                  <p className="font-sports text-4xl tracking-wide text-accent sm:text-5xl">
                    {spec.value}
                  </p>
                  <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      <section id="roster" className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock>
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {roster.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-heading sm:text-5xl">
              {roster.title}
            </h2>
            <p className="mt-3 font-body text-base text-text">{roster.subtitle}</p>
          </RevealBlock>

          <SquadDirectory />
        </div>
      </section>

      <section id="trials" className="w-full scroll-mt-24 bg-primary py-20 md:py-24">
        <div className="mx-auto flex w-full max-w-[var(--container-max)] flex-col items-start justify-between gap-8 px-[var(--section-padding-x)] md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {trialsBanner.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-heading sm:text-4xl">
              {trialsBanner.title}
            </h2>
            <p className="mt-3 font-body text-base text-heading/85">{trialsBanner.description}</p>
          </div>

          <Link
            href={trialsBanner.ctaHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-background px-7 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-heading transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
          >
            <span>{trialsBanner.ctaLabel}</span>
            <ArrowRight size={15} className="text-accent" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
