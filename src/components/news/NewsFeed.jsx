"use client";

import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { PlayerCutoutCollage } from "@/components/ui/PlayerCutoutCollage";
import { NEWS_PAGE_DATA } from "@/data/news";

export function NewsFeed() {
  const { articles, categories, pressDesk } = NEWS_PAGE_DATA;
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [expandedId, setExpandedId] = useState(null);
  const [activeArticleId, setActiveArticleId] = useState(null);
  const [pressBriefingOpen, setPressBriefingOpen] = useState(false);
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const readerBodyRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const visibleArticles =
    selectedCategory === "ALL"
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  const activeIndex = visibleArticles.findIndex((article) => article.id === activeArticleId);
  const activeArticle = activeIndex >= 0 ? visibleArticles[activeIndex] : null;
  const prevArticle = activeIndex > 0 ? visibleArticles[activeIndex - 1] : null;
  const nextArticle =
    activeIndex >= 0 && activeIndex < visibleArticles.length - 1
      ? visibleArticles[activeIndex + 1]
      : null;

  useEffect(() => {
    if (!activeArticleId) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveArticleId(null);
        lastTriggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeArticleId]);

  const openMobileReader = (articleId, triggerElement) => {
    lastTriggerRef.current = triggerElement;
    setActiveArticleId(articleId);
  };

  const closeMobileReader = () => {
    setActiveArticleId(null);
    lastTriggerRef.current?.focus();
  };

  const stepMobileReader = (nextId) => {
    setActiveArticleId(nextId);
    readerBodyRef.current?.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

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
    if (category !== "ALL" && activeArticleId) {
      const remainsVisible = articles.some(
        (article) => article.id === activeArticleId && article.category === category,
      );
      if (!remainsVisible) {
        setActiveArticleId(null);
      }
    }
  };

  const getNextTabIndex = (event, index) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      return (index + 1) % categories.length;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      return (index - 1 + categories.length) % categories.length;
    }
    if (event.key === "Home") {
      return 0;
    }
    if (event.key === "End") {
      return categories.length - 1;
    }
    return null;
  };

  const handleTabKeyDown = (event, index) => {
    const nextIndex = getNextTabIndex(event, index);
    if (nextIndex === null) return;
    event.preventDefault();
    const nextCategory = categories[nextIndex];
    handleCategoryChange(nextCategory);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleMobileTabKeyDown = (event, index) => {
    const nextIndex = getNextTabIndex(event, index);
    if (nextIndex === null) return;
    event.preventDefault();
    const nextCategory = categories[nextIndex];
    handleCategoryChange(nextCategory);
    mobileTabRefs.current[nextIndex]?.focus();
  };

  return (
    <section className="bg-background">
      {/* Mobile Layout (< lg) */}
      <div className="py-12 lg:hidden">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                02 / CLUB DISPATCHES ARCHIVE
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-heading sm:text-3xl">
                Latest Club Announcements.
              </h2>
            </div>
            <span className="shrink-0 rounded-full bg-section px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading/80">
              {visibleArticles.length} {visibleArticles.length === 1 ? "Post" : "Posts"}
            </span>
          </RevealBlock>

          <div
            role="tablist"
            aria-label="Filter club news"
            className="-mx-4 mt-4 flex items-center gap-2 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category, idx) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  ref={(node) => {
                    mobileTabRefs.current[idx] = node;
                  }}
                  id={`mobile-news-tab-${category}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="mobile-news-articles-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => handleCategoryChange(category)}
                  onKeyDown={(event) => handleMobileTabKeyDown(event, idx)}
                  className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                    active
                      ? "bg-primary text-on-primary shadow-[0_6px_18px_rgba(34, 30, 30,0.12)]"
                      : "bg-section text-text hover:bg-surface hover:text-heading"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {pressDesk ? (
            <RevealBlock
              delay={0.04}
              className="mt-3 rounded-2xl border border-divider/50 bg-gradient-to-b from-section to-section/40 p-4"
            >
              <div className="min-w-0">
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                  {pressDesk.eyebrow}
                </p>
                <h3 className="mt-1 break-words font-subheading text-base font-bold leading-snug text-heading">
                  {pressDesk.title}
                </h3>
                <p className="mt-1 font-body text-[11px] font-medium text-text">
                  {pressDesk.channel} • {pressDesk.cadence}
                </p>
              </div>

              {pressBriefingOpen ? (
                <p className="mt-3 rounded-xl bg-background/85 p-3 font-body text-[13px] leading-relaxed text-heading/90">
                  <EnomotiaText text={pressDesk.editorialNote} />
                </p>
              ) : null}

              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPressBriefingOpen((prev) => !prev)}
                  aria-expanded={pressBriefingOpen}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-background px-3.5 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:bg-surface focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span>{pressBriefingOpen ? "Hide Policy" : "Desk Policy"}</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      pressBriefingOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <Link
                  href={pressDesk.ctaHref}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2 font-subheading text-[11px] font-semibold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span>{pressDesk.ctaLabel}</span>
                  <ArrowRight size={13} className="text-accent" aria-hidden="true" />
                </Link>
              </div>
            </RevealBlock>
          ) : null}

          <div
            id="mobile-news-articles-panel"
            role="tabpanel"
            aria-labelledby={`mobile-news-tab-${selectedCategory}`}
            className="mt-5 space-y-3.5"
          >
            {visibleArticles.map((article, index) => {
              const isLead = index === 0;
              const collageVariant = `card-${index % 3}`;

              if (isLead) {
                return (
                  <RevealBlock key={article.id}>
                    <article className="overflow-hidden rounded-2xl bg-background p-4 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)] ring-1 ring-divider/50">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-on-primary">
                          {article.category}
                        </span>
                        <span className="font-subheading text-[11px] font-semibold uppercase tracking-[0.12em] text-heading/75">
                          {article.date} • {article.readTime}
                        </span>
                      </div>

                      <div className="mt-3 flex items-end justify-center overflow-hidden rounded-xl bg-gradient-to-b from-section/80 via-section/30 to-transparent px-2 pb-1 pt-3">
                        <PlayerCutoutCollage variant={collageVariant} />
                      </div>

                      {article.desk ? (
                        <p className="mt-3 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                          {article.desk}
                        </p>
                      ) : null}

                      <h3 className="mt-1.5 break-words font-heading text-xl font-extrabold leading-snug text-heading">
                        {article.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 break-words font-body text-[13px] leading-relaxed text-text">
                        <EnomotiaText text={article.excerpt} />
                      </p>

                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={(event) => openMobileReader(article.id, event.currentTarget)}
                          className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-subheading text-xs font-semibold uppercase tracking-[0.15em] text-on-primary transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                        >
                          <span>Read Dispatch</span>
                          <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  </RevealBlock>
                );
              }

              return (
                <RevealBlock key={article.id} delay={Math.min(index, 4) * 0.03}>
                  <article className="rounded-2xl border border-divider/45 bg-gradient-to-b from-section via-section/75 to-section/35 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-full bg-background px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                          {article.category}
                        </span>
                        {article.desk ? (
                          <span className="truncate font-body text-[11px] font-medium text-text">
                            {article.desk}
                          </span>
                        ) : null}
                      </div>
                      <span className="shrink-0 font-subheading text-[10px] font-semibold uppercase tracking-[0.12em] text-heading/75">
                        {article.date} • {article.readTime}
                      </span>
                    </div>

                    <h3 className="mt-2.5 break-words font-subheading text-lg font-bold leading-snug text-heading">
                      {article.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 break-words font-body text-[13px] leading-relaxed text-text">
                      <EnomotiaText text={article.excerpt} />
                    </p>

                    <div className="mt-3.5">
                      <button
                        type="button"
                        onClick={(event) => openMobileReader(article.id, event.currentTarget)}
                        className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl bg-background px-3.5 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-primary shadow-[0_6px_18px_rgba(34, 30, 30,0.04)] transition-colors hover:bg-primary hover:text-on-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                      >
                        <span>Open Briefing</span>
                        <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Interactive Dispatch Reader Drawer (< lg) */}
      <AnimatePresence>
        {activeArticle ? (
          <div className="fixed inset-0 z-50 flex items-end justify-center lg:hidden">
            <motion.button
              type="button"
              aria-label="Close dispatch reader"
              onClick={closeMobileReader}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-heading/50 backdrop-blur-[2px]"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-dispatch-reader-title"
              initial={reduceMotion ? false : { y: "100%" }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { y: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex max-h-[88dvh] w-full max-w-lg flex-col rounded-t-3xl bg-background shadow-[0_-18px_50px_rgba(34, 30, 30,0.2)]"
            >
              <div
                className="mt-2.5 h-1.5 w-10 self-center rounded-full bg-divider"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-3 border-b border-divider/60 px-5 py-3">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.15em] text-on-primary">
                    {activeArticle.category}
                  </span>
                  <span className="font-subheading text-[11px] font-semibold uppercase tracking-[0.12em] text-heading/75">
                    {activeArticle.date} • {activeArticle.readTime}
                  </span>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMobileReader}
                  aria-label="Close dispatch reader"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-surface focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div
                ref={readerBodyRef}
                className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-4"
              >
                <div className="mb-4 flex items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-section/75 via-section/30 to-transparent px-2 pb-1 pt-3">
                  <PlayerCutoutCollage variant={`card-${activeIndex % 3}`} />
                </div>

                {activeArticle.desk ? (
                  <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                    {activeArticle.desk}
                  </p>
                ) : null}

                <h3
                  id="mobile-dispatch-reader-title"
                  className="mt-1.5 break-words font-heading text-2xl font-extrabold leading-tight text-heading"
                >
                  {activeArticle.title}
                </h3>

                <p className="mt-3 break-words font-body text-[14px] leading-relaxed text-text">
                  <EnomotiaText text={activeArticle.excerpt} />
                </p>

                <div className="mt-4 rounded-2xl bg-section/75 p-4">
                  <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                    DISPATCH BRIEFING{activeArticle.desk ? ` • ${activeArticle.desk}` : ""}
                  </p>
                  <p className="mt-2 break-words font-body text-[13px] leading-relaxed text-heading/90">
                    <EnomotiaText text={activeArticle.details} />
                  </p>

                  {activeArticle.highlights?.length ? (
                    <ul className="mt-3.5 space-y-2 border-t border-divider/60 pt-3 font-body text-xs font-medium text-heading/85">
                      {activeArticle.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span className="font-bold text-primary" aria-hidden="true">
                            +
                          </span>
                          <span className="break-words">
                            <EnomotiaText text={highlight} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-divider/60 bg-background/95 px-5 py-3.5 backdrop-blur-sm">
                <button
                  type="button"
                  disabled={!prevArticle}
                  onClick={() => prevArticle && stepMobileReader(prevArticle.id)}
                  aria-label="Previous dispatch"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={!nextArticle}
                  onClick={() => nextArticle && stepMobileReader(nextArticle.id)}
                  aria-label="Next dispatch"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
                <Link
                  href={activeArticle.ctaHref}
                  onClick={() => setActiveArticleId(null)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-subheading text-xs font-semibold uppercase tracking-[0.15em] text-on-primary transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <span>{activeArticle.ctaLabel}</span>
                  <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Desktop Layout (>= lg) */}
      <div className="hidden py-20 md:py-28 lg:block">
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
              {categories.map((category, idx) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    ref={(node) => {
                      tabRefs.current[idx] = node;
                    }}
                    id={`news-tab-${category}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="news-articles-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => handleCategoryChange(category)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={`min-h-[44px] cursor-pointer rounded-[6px] px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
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
            <RevealBlock
              delay={0.04}
              className="mt-6 overflow-hidden rounded-[6px] bg-surface p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="min-w-0 lg:col-span-4">
                  <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                    {pressDesk.eyebrow}
                  </p>
                  <h3 className="mt-2 break-words font-subheading text-xl font-bold leading-snug text-heading sm:text-2xl">
                    {pressDesk.title}
                  </h3>
                  <p className="mt-2 font-body text-xs font-medium text-text">
                    {pressDesk.channel} • {pressDesk.cadence}
                  </p>
                </div>

                <div className="min-w-0 lg:col-span-6">
                  <p className="break-words font-body text-sm leading-relaxed text-heading/90">
                    <EnomotiaText text={pressDesk.editorialNote} />
                  </p>
                </div>

                <div className="flex lg:col-span-2 lg:justify-end">
                  <Link
                    href={pressDesk.ctaHref}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 py-3 font-subheading text-xs font-semibold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:w-auto"
                  >
                    <span>{pressDesk.ctaLabel}</span>
                    <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </RevealBlock>
          ) : null}

          <div
            id="news-articles-panel"
            role="tabpanel"
            aria-labelledby={`news-tab-${selectedCategory}`}
            className="mt-8 space-y-6"
          >
            {visibleArticles.map((article, index) => {
              const isExpanded = expandedId === article.id;
              const collageVariant = `card-${index % 3}`;

              return (
                <RevealBlock key={article.id} delay={Math.min(index, 4) * 0.04}>
                  <article className="overflow-hidden rounded-[6px] bg-section p-6 sm:p-8 lg:p-10">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 lg:col-span-2 lg:block">
                        <span className="inline-block rounded-[6px] bg-surface px-2.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                          {article.category}
                        </span>
                        <p className="font-subheading text-xs font-semibold uppercase tracking-[0.12em] text-heading/85 lg:mt-3">
                          {article.date}
                        </p>
                        <p className="font-body text-[11px] text-text lg:mt-1">
                          {article.readTime}
                        </p>
                        {article.desk ? (
                          <p className="w-full font-body text-[11px] font-medium text-text lg:mt-2 lg:w-auto">
                            {article.desk}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex w-full items-end justify-center overflow-x-clip pb-5 pt-2 lg:col-span-4">
                        <PlayerCutoutCollage variant={collageVariant} />
                      </div>

                      <div className="min-w-0 lg:col-span-6">
                        <h3 className="break-words font-subheading text-2xl font-bold leading-snug text-heading sm:text-3xl">
                          {article.title}
                        </h3>
                        <p className="mt-3 break-words font-body text-sm leading-relaxed text-text sm:text-base">
                          <EnomotiaText text={article.excerpt} />
                        </p>

                        {isExpanded ? (
                          <div className="mt-5 rounded-[6px] bg-surface p-5 sm:p-6">
                            <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                              DISPATCH BRIEFING{article.desk ? ` • ${article.desk}` : ""}
                            </p>
                            <p className="mt-2.5 break-words font-body text-sm leading-relaxed text-heading/90 sm:text-base">
                              <EnomotiaText text={article.details} />
                            </p>

                            {article.highlights?.length ? (
                              <ul className="mt-4 space-y-2 font-body text-xs font-medium text-heading/85 sm:text-sm">
                                {article.highlights.map((highlight) => (
                                  <li key={highlight} className="flex items-start gap-2.5">
                                    <span className="font-bold text-primary" aria-hidden="true">
                                      +
                                    </span>
                                    <span className="break-words">
                                      <EnomotiaText text={highlight} />
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            ) : null}

                            <div className="mt-5">
                              <Link
                                href={article.ctaHref}
                                className="inline-flex min-h-[44px] items-center gap-2 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                              >
                                <span>{article.ctaLabel}</span>
                                <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        ) : null}

                        <div className="mt-5">
                          <button
                            type="button"
                            onClick={() => setExpandedId(isExpanded ? null : article.id)}
                            aria-expanded={isExpanded}
                            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[6px] px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                              isExpanded
                                ? "bg-primary text-on-primary hover:bg-primary-hover"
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
      </div>
    </section>
  );
}
