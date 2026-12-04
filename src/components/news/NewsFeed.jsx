"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { NEWS_PAGE_DATA } from "@/data/news";

export function NewsFeed() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [expandedId, setExpandedId] = useState(null);

  const visibleArticles =
    selectedCategory === "ALL"
      ? NEWS_PAGE_DATA.articles
      : NEWS_PAGE_DATA.articles.filter((article) => article.category === selectedCategory);

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
        <RevealBlock className="flex flex-col justify-between gap-8 border-b border-divider pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
              02 / CLUB DISPATCHES ARCHIVE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-heading sm:text-5xl">
              Latest Club Announcements.
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div role="tablist" aria-label="Filter club news" className="flex flex-wrap gap-2">
            {NEWS_PAGE_DATA.categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer px-4 py-2 font-body text-xs font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none ${
                    active
                      ? "bg-primary text-on-primary"
                      : "bg-transparent text-text hover:text-heading"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Corporate Flat Editorial Ledger Rows */}
        <div className="divide-y divide-divider border-b border-divider">
          {visibleArticles.map((article, index) => {
            const isExpanded = expandedId === article.id;

            return (
              <RevealBlock key={article.id} delay={index * 0.04}>
                <article className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10">
                  {/* Meta Date Column */}
                  <div className="lg:col-span-2">
                    <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                      {article.category}
                    </p>
                    <p className="mt-1.5 font-body text-xs font-semibold text-heading/85">
                      {article.date}
                    </p>
                    <p className="mt-1 font-body text-[11px] text-text">{article.readTime}</p>
                  </div>

                  {/* Flat Edge Thumbnail (Zero Box Border) */}
                  <div className="relative aspect-video w-full overflow-hidden lg:col-span-4">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 380px"
                      className="object-cover"
                    />
                  </div>

                  {/* Story Headline & Details */}
                  <div className="lg:col-span-6">
                    <h3 className="font-heading text-2xl font-bold leading-snug text-heading sm:text-3xl">
                      {article.title}
                    </h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                      <EnomotiaText text={article.excerpt} />
                    </p>

                    {isExpanded ? (
                      <div className="mt-4 border-l-2 border-primary pl-4">
                        <p className="font-body text-sm leading-relaxed text-heading/90 sm:text-base">
                          <EnomotiaText text={article.details} />
                        </p>
                        <Link
                          href={article.ctaHref}
                          className="mt-4 inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80"
                        >
                          <span>{article.ctaLabel}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : article.id)}
                      aria-expanded={isExpanded}
                      className="mt-5 inline-flex cursor-pointer items-center gap-1.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80 focus:outline-none"
                    >
                      <span>{isExpanded ? "Close Dispatch" : "Read Full Dispatch"}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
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
