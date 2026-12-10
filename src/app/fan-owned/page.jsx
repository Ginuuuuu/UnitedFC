import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { FAN_OWNED_DATA } from "@/data/fanOwned";

export const metadata = {
  title: "100% Fan-Owned",
  description:
    "Plain-language guide to 100% fan ownership at United Thamizhagam FC and the Annual Transparency Report stub.",
};

export default function FanOwnedPage() {
  const { hero, explainer, transparencyReport } = FAN_OWNED_DATA;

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
          <section className="bg-section py-20 md:py-28">
            <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-16">
              <RevealBlock className="lg:col-span-4">
                <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  {explainer.eyebrow}
                </p>
                <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
                  {explainer.title}
                </h2>
                <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
                  {explainer.subtitle}
                </p>
              </RevealBlock>

              <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
                {explainer.points.map((point, index) => (
                  <RevealBlock key={point.number} delay={index * 0.05}>
                    <div>
                      <span className="font-sports text-4xl leading-none tracking-wider text-primary">
                        {point.number}
                      </span>
                      <h3 className="mt-2 font-heading text-xl font-bold leading-snug text-heading sm:text-2xl">
                        {point.title}
                      </h3>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
                        {point.detail}
                      </p>
                    </div>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>
        }
      />

      {/* Annual Transparency Report Stub (Empty Until First Cycle Exists) */}
      <section id={transparencyReport.id} className="scroll-mt-24 bg-surface py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {transparencyReport.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                {transparencyReport.title}
              </h2>
              <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
                {transparencyReport.statusNote}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link
                  href={transparencyReport.ctas.primary.href}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-opacity hover:opacity-90"
                >
                  <span>{transparencyReport.ctas.primary.label}</span>
                  <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                </Link>

                <Link
                  href={transparencyReport.ctas.secondary.href}
                  className="inline-flex items-center gap-2 whitespace-nowrap font-body text-xs font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80"
                >
                  <span>{transparencyReport.ctas.secondary.label}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-6">
                <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  {transparencyReport.periods[0].year}
                </span>
                <span className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-text">
                  {transparencyReport.periods[0].status}
                </span>
              </div>

              {/* Open 2×3 Typographic Stat Matrix — Zero Stacked Bars, Tight Proximity */}
              <dl className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
                {transparencyReport.ledgerRows.map((row) => (
                  <div key={row.label}>
                    <dt className="font-body text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                      {row.label}
                    </dt>
                    <dd className="mt-2 font-sports text-4xl leading-none tracking-wide text-heading sm:text-5xl">
                      {row.value}
                    </dd>
                    <p className="mt-2 font-body text-xs leading-relaxed text-text">{row.note}</p>
                  </div>
                ))}
              </dl>
            </div>
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
