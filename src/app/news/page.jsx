import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { NewsFeed } from "@/components/news/NewsFeed";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { NEWS_PAGE_DATA } from "@/data/news";

export const metadata = {
  title: "Club News & Dispatches",
  description:
    "Official announcements, matchday logs, DIVUP updates, and open trial alerts from United Thamizhagam FC.",
};

export default function NewsPage() {
  const { hero, featured } = NEWS_PAGE_DATA;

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
        secondSection={
          <section className="bg-secondary py-20 text-on-primary md:py-28">
            <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
              <RevealBlock className="rounded-[6px] bg-background p-6 text-heading sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-6">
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
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-8 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.16em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
                      >
                        <span>{featured.ctaLabel}</span>
                        <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-section">
                      <Image
                        src={featured.image}
                        alt={featured.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 92vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </RevealBlock>

              <RevealBlock
                delay={0.1}
                className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
              >
                {featured.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[6px] bg-background p-5 text-heading sm:p-6"
                  >
                    <p className="font-sports text-4xl leading-none tracking-wide text-primary sm:text-5xl">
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
          </section>
        }
      />

      <NewsFeed />
    </main>
  );
}
