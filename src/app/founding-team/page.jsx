import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FoundingBoardShowcase } from "@/components/founding/FoundingBoardShowcase";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { FOUNDING_TEAM_DATA } from "@/data/clubPages";

export const metadata = {
  title: "Founding Team",
  description:
    "Seven founding seats — four confirmed profiles including ENOMOTIA leadership and three seats queued To Be Announced.",
};

export default function FoundingTeamPage() {
  const { thesis, pillars, principles, closing } = FOUNDING_TEAM_DATA;

  return (
    <main className="bg-background">
      {/* First Section Preserved */}
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="founders"
            description="Seven founding seats supporting a transparent partial rollout — four confirmed leaders live and three marked To Be Announced."
            bullets={[
              "04 confirmed seats including CEO of ENOMOTIA",
              "03 seats clearly queued To Be Announced",
              "100% fan-owned governance standards",
            ]}
          />
        }
        secondSection={
          <section className="flex min-h-[100svh] w-full items-center bg-surface py-24 md:py-32">
            <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
              <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
                {/* Left Column: Operating Thesis + ENOMOTIA Strategic Backing */}
                <div className="lg:col-span-6">
                  <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    {thesis.eyebrow}
                  </p>
                  <h2 className="mt-4 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
                    {thesis.title}
                  </h2>
                  <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-text sm:text-lg">
                    <EnomotiaText text={thesis.description} />
                  </p>

                  <div className="mt-10 rounded-lg bg-background/60 p-5">
                    <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                      {thesis.anchorNote.label}
                    </p>
                    <p className="mt-2 max-w-lg font-body text-sm leading-relaxed text-heading/90 sm:text-base">
                      <EnomotiaText text={thesis.anchorNote.text} />
                    </p>
                  </div>

                  <a
                    href="#founders-board"
                    className="mt-10 inline-flex items-center gap-2.5 font-body text-xs font-bold uppercase tracking-[0.18em] text-primary transition-opacity hover:opacity-80"
                  >
                    <span>Inspect the Seven Founding Seats</span>
                    <ArrowDown size={15} aria-hidden="true" />
                  </a>
                </div>

                {/* Right Column: Open 2x2 Metrics Grid */}
                <div className="lg:col-span-5 lg:col-start-8">
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    {thesis.metrics.map((metric) => (
                      <div key={metric.label} className="py-4">
                        <p className="font-sports text-5xl leading-none tracking-wide text-primary sm:text-6xl">
                          {metric.value}
                        </p>
                        <p className="mt-3 font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading sm:text-sm">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealBlock>
            </div>
          </section>
        }
      />

      {/* Section 3: Interactive Master-Detail 8-Founder Board */}
      <FoundingBoardShowcase />

      {/* Section 4: Three Operating Wings + Non-Negotiable Standards */}
      <section className="w-full bg-section py-24 md:py-32">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          {/* Operating Wings */}
          <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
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

          <RevealBlock>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
              {pillars.items.map((wing) => (
                <div key={wing.code} className="py-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-body text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      {wing.code}
                    </span>
                    <span className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-heading/75">
                      <EnomotiaText text={wing.seats} />
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-2xl font-bold leading-snug text-heading">
                    {wing.title}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                    <EnomotiaText text={wing.summary} />
                  </p>
                </div>
              ))}
            </div>
          </RevealBlock>

          {/* Non-Negotiable Standards Asymmetric Split */}
          <RevealBlock className="mt-24 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {principles.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl">
                {principles.title}
              </h2>
            </div>

            <div className="space-y-8 lg:col-span-7 lg:col-start-6">
              {principles.items.map((item) => (
                <div
                  key={item.code}
                  className="grid grid-cols-1 gap-3 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-sports text-2xl tracking-wider text-primary">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-heading sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Section 5: High-Contrast Closing Action Band */}
      <section className="w-full bg-primary py-24 text-on-primary md:py-28">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {closing.eyebrow}
              </p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-on-primary sm:text-5xl">
                {closing.title}
              </h2>
              <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
                {closing.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
              <Link
                href={closing.primaryCta.href}
                className="inline-flex items-center gap-2.5 rounded-full bg-background px-7 py-3.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-heading transition-opacity hover:opacity-90"
              >
                <span>{closing.primaryCta.label}</span>
                <ArrowRight size={15} className="text-primary" aria-hidden="true" />
              </Link>

              <Link
                href={closing.secondaryCta.href}
                className="inline-flex items-center gap-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-80"
              >
                <span>{closing.secondaryCta.label}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>
    </main>
  );
}
