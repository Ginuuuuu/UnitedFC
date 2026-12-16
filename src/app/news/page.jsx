import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { NewsFeed } from "@/components/news/NewsFeed";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { PlayerCutoutCollage } from "@/components/ui/PlayerCutoutCollage";
import { NEWS_PAGE_DATA } from "@/data/news";

export const metadata = {
  title: "Club News & Dispatches",
  description:
    "Official announcements, matchday logs, DIVUP updates, and open trial alerts from United Thamizhagam FC.",
};

export default function NewsPage() {
  const { hero, featured } = NEWS_PAGE_DATA;

  return (
    <main className="overflow-x-clip bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <section className="bg-section text-heading">
            {/* Mobile Featured Editorial Spotlight (< lg) */}
            <div className="py-10 lg:hidden">
              <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
                <RevealBlock className="overflow-hidden rounded-2xl bg-background p-5 text-heading shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                      {featured.eyebrow}
                    </p>
                    <span className="inline-flex items-center rounded-full bg-section px-2.5 py-1 font-subheading text-[10px] font-semibold uppercase tracking-[0.12em] text-heading/80">
                      {featured.date} • {featured.readTime}
                    </span>
                  </div>

                  <h2 className="mt-3.5 font-heading text-2xl font-extrabold leading-[1.15] text-heading sm:text-3xl">
                    {featured.title}
                  </h2>

                  <div className="mt-4 flex items-end justify-center overflow-hidden rounded-xl bg-gradient-to-b from-section/70 via-section/30 to-transparent px-2 pb-2 pt-3">
                    <PlayerCutoutCollage variant="showcase" />
                  </div>

                  <p className="mt-4 font-body text-[14px] leading-relaxed text-text">
                    <EnomotiaText text={featured.summary} />
                  </p>

                  {featured.briefingNote ? (
                    <details className="group mt-4 rounded-xl border border-divider/60 bg-section/65">
                      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 font-subheading text-[11px] font-bold uppercase tracking-[0.15em] text-primary select-none focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring [&::-webkit-details-marker]:hidden">
                        <span>Coordinator Briefing Note</span>
                        <ChevronDown
                          size={15}
                          className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-divider/50 px-3.5 pb-3.5 pt-2.5 font-body text-[13px] leading-relaxed text-heading/85">
                        <EnomotiaText text={featured.briefingNote} />
                      </div>
                    </details>
                  ) : null}

                  <div className="mt-5">
                    <Link
                      href={featured.ctaHref}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-center font-subheading text-xs font-semibold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <span>{featured.ctaLabel}</span>
                      <ArrowRight size={15} className="shrink-0 text-accent" aria-hidden="true" />
                    </Link>
                  </div>
                </RevealBlock>

                <RevealBlock delay={0.08} className="mt-3.5 grid grid-cols-2 gap-2.5">
                  {featured.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="min-w-0 rounded-xl bg-gradient-to-b from-background via-background/90 to-transparent p-3.5 text-heading"
                    >
                      <p className="whitespace-nowrap font-sports text-[1.05rem] leading-none font-extrabold tracking-wide text-primary min-[390px]:text-lg sm:text-xl">
                        {metric.value}
                      </p>
                      <p className="mt-2 font-subheading text-[10px] font-bold uppercase tracking-[0.13em] text-heading">
                        {metric.label}
                      </p>
                      {metric.note ? (
                        <p className="mt-1 font-body text-[11px] leading-snug text-text">
                          {metric.note}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </RevealBlock>
              </div>
            </div>

            {/* Desktop Layout (>= lg) */}
            <div className="hidden py-20 md:py-28 lg:block">
              <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
                <RevealBlock className="overflow-x-clip rounded-[6px] bg-background p-6 text-heading sm:p-10 lg:p-12">
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="min-w-0 lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                          {featured.eyebrow}
                        </p>
                        <span className="font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-heading/75">
                          {featured.date} • {featured.readTime}
                        </span>
                      </div>

                      <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                        {featured.title}
                      </h2>
                      <p className="mt-5 font-body text-base leading-relaxed text-text sm:text-lg">
                        <EnomotiaText text={featured.summary} />
                      </p>

                      {featured.briefingNote ? (
                        <p className="mt-5 rounded-[6px] bg-section p-4 font-body text-sm leading-relaxed text-heading/85">
                          <EnomotiaText text={featured.briefingNote} />
                        </p>
                      ) : null}

                      <div className="mt-8">
                        <Link
                          href={featured.ctaHref}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-center font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:w-auto sm:px-8 sm:text-sm sm:tracking-[0.16em]"
                        >
                          <span>{featured.ctaLabel}</span>
                          <ArrowRight
                            size={15}
                            className="shrink-0 text-accent"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-end justify-center overflow-x-clip pb-5 pt-2 lg:col-span-6">
                      <PlayerCutoutCollage variant="showcase" />
                    </div>
                  </div>
                </RevealBlock>

                <RevealBlock
                  delay={0.1}
                  className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-6"
                >
                  {featured.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="min-w-0 rounded-[6px] bg-background p-4 text-heading sm:p-6"
                    >
                      <p className="whitespace-nowrap font-sports text-2xl leading-none tracking-wide text-primary sm:text-2xl lg:text-[clamp(1.35rem,1.9vw,2.05rem)]">
                        {metric.value}
                      </p>
                      <p className="mt-3 font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-heading">
                        {metric.label}
                      </p>
                      {metric.note ? (
                        <p className="mt-1.5 font-body text-xs leading-relaxed text-text">
                          {metric.note}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </RevealBlock>
              </div>
            </div>
          </section>
        }
      />

      <NewsFeed />
    </main>
  );
}
