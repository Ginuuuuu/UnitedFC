"use client";

import { useRef, useState } from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function GroundOpsCorporateSection({ groundOps }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef([]);
  const panelRef = useRef(null);
  const items = groundOps.items ?? [];
  const current = items[activeIdx] ?? items[0];

  const handleSelectTab = (idx) => {
    setActiveIdx(idx);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      panelRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIdx(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id={groundOps.id} className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Top Executive Header */}
        <RevealBlock className="grid grid-cols-1 items-end gap-8 border-b border-divider pb-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
              / Matchday &amp; Trial Handbook
            </p>
            <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              <span className="block text-heading">Ground Protocols, Trial</span>
              <span className="block text-focus-ring">Windows &amp; Standards.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring">
              {groundOps.venueBadge}
            </p>
            <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
              {groundOps.subtitle}
            </p>
          </div>
        </RevealBlock>

        {/* Corporate Split: Left Hairline Selector Index + Right Protocol Detail View */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div
            role="tablist"
            aria-label="Ground and trial operational policies"
            className="divide-y divide-divider border-b border-divider lg:col-span-5"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.code}
                  ref={(node) => {
                    tabRefs.current[idx] = node;
                  }}
                  id={`ground-ops-tab-${item.code}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`ground-ops-panel-${item.code}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectTab(idx)}
                  onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  className="group flex min-h-[44px] w-full cursor-pointer items-start gap-4 py-4 text-left transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-focus-ring"
                >
                  <span
                    className={cn(
                      "mt-0.5 shrink-0 font-subheading text-xs font-bold uppercase tracking-[0.14em]",
                      isSelected ? "text-maroon" : "text-muted group-hover:text-maroon",
                    )}
                  >
                    {item.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      {item.tag}
                    </p>
                    <h3
                      className={cn(
                        "mt-1 font-heading text-base font-extrabold leading-snug sm:text-lg",
                        isSelected ? "text-heading" : "text-text/75 group-hover:text-maroon",
                      )}
                    >
                      {item.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            {current ? (
              <div
                ref={panelRef}
                id={`ground-ops-panel-${current.code}`}
                role="tabpanel"
                aria-labelledby={`ground-ops-tab-${current.code}`}
                className="scroll-mt-24 rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent p-6 shadow-none sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-divider pb-4">
                  <span className="font-subheading text-xs font-bold uppercase tracking-[0.16em] text-focus-ring">
                    {current.code} • {current.tag}
                  </span>
                  <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading">
                    {current.cadence}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-extrabold text-heading sm:text-3xl">
                  {current.title}
                </h3>

                <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                  {current.summary}
                </p>

                <dl className="mt-6 border-t border-divider pt-4">
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                    {current.detailLabel}
                  </dt>
                  <dd className="mt-1.5 font-body text-xs leading-relaxed text-heading sm:text-sm">
                    {current.detail}
                  </dd>
                </dl>
              </div>
            ) : null}

            {/* Advisory Footer Note */}
            <div className="mt-6 border-t border-divider pt-5">
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                {groundOps.footerNote.label}
              </p>
              <p className="mt-1.5 font-body text-xs leading-relaxed text-text sm:text-sm">
                {groundOps.footerNote.text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
