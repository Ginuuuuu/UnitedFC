import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { NewsFeed } from "@/components/news/NewsFeed";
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
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <section className="flex min-h-[100svh] items-center bg-section py-20 md:py-28">
            <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
              <RevealBlock className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-6">
                  <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    {featured.eyebrow}
                  </p>
                  <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                    {featured.title}
                  </h2>
                  <p className="mt-5 font-body text-base leading-relaxed text-text sm:text-lg">
                    {featured.summary}
                  </p>

                  <div className="mt-8">
                    <Link
                      href={featured.ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.16em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
                    >
                      <span>{featured.ctaLabel}</span>
                      <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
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
              </RevealBlock>

              <RevealBlock
                delay={0.1}
                className="mt-14 grid grid-cols-2 gap-8 border-t border-divider pt-10 md:grid-cols-4"
              >
                {featured.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-sports text-4xl tracking-wide text-primary sm:text-5xl">
                      {metric.value}
                    </p>
                    <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading">
                      {metric.label}
                    </p>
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
