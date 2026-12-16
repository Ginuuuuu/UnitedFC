"use client";

import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOURNEY_MILESTONES, JOURNEY_TIMELINE_HEADER } from "@/data/journey";

function getEventParagraphs(events) {
  return events.map((entry) => (typeof entry === "string" ? entry : entry.text));
}

export function StoryTimelineSection() {
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useEffect(() => {
    if (!lightboxPhoto) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setLightboxPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  const visibleChapters =
    selectedYear === "ALL"
      ? JOURNEY_MILESTONES
      : JOURNEY_MILESTONES.filter((m) => String(m.year) === selectedYear);

  return (
    <section
      aria-label={JOURNEY_TIMELINE_HEADER.title}
      className="w-full bg-section py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
        {/* Clean Editorial Header + Year Chapter Selector */}
        <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {JOURNEY_TIMELINE_HEADER.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl">
              {JOURNEY_TIMELINE_HEADER.title}
            </h2>
            <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-text sm:text-base">
              {JOURNEY_TIMELINE_HEADER.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter timeline chapters by year"
            className="flex flex-wrap gap-2 lg:col-span-6 lg:justify-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedYear === "ALL"}
              onClick={() => setSelectedYear("ALL")}
              className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section ${
                selectedYear === "ALL"
                  ? "bg-primary text-on-primary"
                  : "bg-surface text-text hover:text-heading"
              }`}
            >
              All Chapters
            </button>
            {JOURNEY_MILESTONES.map((milestone) => {
              const yearKey = String(milestone.year);
              const active = selectedYear === yearKey;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedYear(yearKey)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section ${
                    active
                      ? "bg-primary text-on-primary"
                      : "bg-surface text-text hover:text-heading"
                  }`}
                >
                  {milestone.year}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Non-Overlapping Alternating 12-Column Editorial Chapters */}
        <div className="space-y-6">
          {visibleChapters.map((chapter, index) => {
            const photo = chapter.photos?.[0];
            const paragraphs = getEventParagraphs(chapter.events);
            const imageFirst = index % 2 === 1;

            return (
              <RevealBlock
                key={chapter.id}
                delay={Math.min(index * 0.05, 0.25)}
                className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-14 md:py-20"
              >
                {/* Chapter Year & Copy Column */}
                <div
                  className={`${
                    imageFirst
                      ? "lg:order-2 lg:col-span-6 lg:col-start-7"
                      : "lg:order-1 lg:col-span-6"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-sports text-5xl leading-none tracking-wide text-primary sm:text-7xl">
                      {chapter.year}
                    </span>
                    <span className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-text">
                      Season {chapter.age}
                    </span>
                  </div>

                  <p className="mt-5 font-heading text-2xl font-bold leading-snug text-heading sm:text-3xl">
                    {paragraphs[0]}
                  </p>

                  {paragraphs[1] ? (
                    <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                      {paragraphs[1]}
                    </p>
                  ) : null}

                  {photo ? (
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto({ ...photo, year: chapter.year })}
                      className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section"
                    >
                      <span>View Chapter Frame</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>

                {/* Clean Borderless Chapter Photo (Zero Overlap with Text) */}
                <div
                  className={`${
                    imageFirst
                      ? "lg:order-1 lg:col-span-5"
                      : "lg:order-2 lg:col-span-5 lg:col-start-8"
                  }`}
                >
                  {photo ? (
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto({ ...photo, year: chapter.year })}
                      aria-label={`Inspect ${chapter.year} photograph`}
                      className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl shadow-[0_18px_45px_rgba(34, 30, 30,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 44vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                  ) : null}
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>

      {/* Lightbox Preview */}
      {lightboxPhoto && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Chapter ${lightboxPhoto.year} photograph`}
              className="fixed inset-0 z-[400] flex items-center justify-center bg-secondary/85 p-3 backdrop-blur-sm sm:p-6"
              onClick={() => setLightboxPhoto(null)}
            >
              <div
                className="relative flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-background shadow-2xl"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5">
                  <p className="min-w-0 flex-1 line-clamp-2 font-heading text-xs font-bold uppercase tracking-[0.14em] text-heading sm:text-sm">
                    Chapter {lightboxPhoto.year} &mdash; {lightboxPhoto.alt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(null)}
                    aria-label="Close photograph viewer"
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-text transition-colors hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
                <div className="relative aspect-[16/10] w-full min-h-0 shrink">
                  <Image
                    src={lightboxPhoto.src}
                    alt={lightboxPhoto.alt}
                    fill
                    sizes="90vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
