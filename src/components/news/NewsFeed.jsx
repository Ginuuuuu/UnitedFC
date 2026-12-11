"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { NEWS_PAGE_DATA } from "@/data/news";

export function NewsFeed() {
  const { articles, categories, pressDesk } = NEWS_PAGE_DATA;
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [expandedId, setExpandedId] = useState(null);

  const visibleArticles =
    selectedCategory === "ALL"
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category !== "ALL" && expandedId) {
      const remainsVisible = articles.some(
        (article) => article.id === expandedId && article.category === category,
      );
      if (!remainsVisible) {
        setExpandedId(null);
      }
    }
  };

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        <RevealBlock className="flex flex-col justify-between gap-8 pb-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              02 / CLUB DISPATCHES ARCHIVE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-heading sm:text-5xl">
              Latest Club Announcements.
            </h2>
          </div>

          <div role="tablist" aria-label="Filter club news" className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`cursor-pointer rounded-[6px] px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none ${
                    active
                      ? "bg-primary text-on-primary"
                      : "bg-section text-text hover:bg-surface hover:text-heading"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {pressDesk ? (
          <RevealBlock delay={0.04} className="mt-6 rounded-[6px] bg-surface p-6 sm:p-8">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-4">
                <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  {pressDesk.eyebrow}
                </p>
                <h3 className="mt-2 font-subheading text-xl font-bold leading-snug text-heading sm:text-2xl">
                  {pressDesk.title}
                </h3>
                <p className="mt-2 font-body text-xs font-medium text-text">
                  {pressDesk.channel} • {pressDesk.cadence}
                </p>
              </div>

              <div className="lg:col-span-6">
                <p className="font-body text-sm leading-relaxed text-heading/90">
                  <EnomotiaText text={pressDesk.editorialNote} />
                </p>
              </div>

              <div className="flex lg:col-span-2 lg:justify-end">
                <Link
                  href={pressDesk.ctaHref}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 py-3 font-subheading text-xs font-semibold uppercase tracking-[0.16em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none"
                >
                  <span>{pressDesk.ctaLabel}</span>
                  <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealBlock>
        ) : null}

        <div className="mt-8 space-y-6">
          {visibleArticles.map((article, index) => {
            const isExpanded = expandedId === article.id;

            return (
              <RevealBlock key={article.id} delay={Math.min(index, 4) * 0.04}>
                <article className="rounded-[6px] bg-section p-6 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
                    <div className="lg:col-span-2">
                      <span className="inline-block rounded-[6px] bg-surface px-2.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                        {article.category}
                      </span>
                      <p className="mt-3 font-subheading text-xs font-semibold uppercase tracking-[0.12em] text-heading/85">
                        {article.date}
                      </p>
                      <p className="mt-1 font-body text-[11px] text-text">{article.readTime}</p>
                      {article.desk ? (
                        <p className="mt-2 font-body text-[11px] font-medium text-text">
                          {article.desk}
                        </p>
                      ) : null}
                    </div>

                    <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-surface lg:col-span-4">
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 380px"
                        className="object-cover"
                      />
                    </div>

                    <div className="lg:col-span-6">
                      <h3 className="font-subheading text-2xl font-bold leading-snug text-heading sm:text-3xl">
                        {article.title}
                      </h3>
                      <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                        <EnomotiaText text={article.excerpt} />
                      </p>

                      {isExpanded ? (
                        <div className="mt-5 rounded-[6px] bg-surface p-5 sm:p-6">
                          <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                            DISPATCH BRIEFING{article.desk ? ` • ${article.desk}` : ""}
                          </p>
                          <p className="mt-2.5 font-body text-sm leading-relaxed text-heading/90 sm:text-base">
                            <EnomotiaText text={article.details} />
                          </p>

                          {article.highlights?.length ? (
                            <ul className="mt-4 space-y-2 font-body text-xs font-medium text-heading/85 sm:text-sm">
                              {article.highlights.map((highlight) => (
                                <li key={highlight} className="flex items-start gap-2.5">
                                  <span className="font-bold text-primary" aria-hidden="true">
                                    +
                                  </span>
                                  <span>
                                    <EnomotiaText text={highlight} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : null}

                          <div className="mt-5">
                            <Link
                              href={article.ctaHref}
                              className="inline-flex items-center gap-2 whitespace-nowrap font-subheading text-xs font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80 focus:outline-none"
                            >
                              <span>{article.ctaLabel}</span>
                              <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      ) : null}

                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : article.id)}
                          aria-expanded={isExpanded}
                          className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[6px] px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none ${
                            isExpanded
                              ? "bg-primary text-on-primary hover:opacity-90"
                              : "bg-surface text-primary hover:bg-primary hover:text-on-primary"
                          }`}
                        >
                          <span>{isExpanded ? "Close" : "Read"}</span>
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
