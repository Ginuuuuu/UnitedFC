"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ROUTES } from "@/constants";
import { CONTACT_DATA } from "@/data/contact";
import { cn } from "@/lib/utils";

export function ContactDeskList({ desks = CONTACT_DATA.desks }) {
  const [activeTrack, setActiveTrack] = useState(desks.items[0]?.routeValue ?? "Sponsorship");

  useEffect(() => {
    const handleTrackChanged = (event) => {
      const nextTrack = event.detail?.track;
      if (nextTrack) {
        setActiveTrack(nextTrack);
      }
    };

    window.addEventListener("unitedfc:track-changed", handleTrackChanged);
    return () => window.removeEventListener("unitedfc:track-changed", handleTrackChanged);
  }, []);

  const selectDesk = (routeValue) => {
    setActiveTrack(routeValue);
    window.dispatchEvent(
      new CustomEvent("unitedfc:select-track", { detail: { track: routeValue } }),
    );
  };

  const activeDesk = desks.items.find((item) => item.routeValue === activeTrack) ?? desks.items[0];

  return (
    <div>
      <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
        / Direct Club Routing
      </p>
      <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
        <span className="block text-heading">Four Desks. Clear Scope</span>
        <span className="block text-focus-ring">Before You Write.</span>
      </h2>
      {desks.subtitle ? (
        <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
          {desks.subtitle}
        </p>
      ) : null}

      {/* Corporate Hairline Interactive Routing Rows */}
      <div className="mt-8 divide-y divide-divider border-t border-b border-divider">
        {desks.items.map((item) => {
          const isActive = activeTrack === item.routeValue;

          return (
            <button
              key={item.code}
              type="button"
              onClick={() => selectDesk(item.routeValue)}
              aria-pressed={isActive}
              className={cn(
                "group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2.5 px-3 py-5 text-left transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:gap-4 sm:px-4 md:grid-cols-[5rem_minmax(0,1fr)_auto]",
                isActive ? "bg-background" : "bg-transparent hover:bg-background/60",
              )}
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 pt-0.5 sm:block">
                <span
                  className={cn(
                    "block font-subheading text-xs font-extrabold uppercase tracking-[0.14em]",
                    isActive ? "text-maroon" : "text-focus-ring group-hover:text-maroon",
                  )}
                >
                  {item.code}
                </span>
                <span className="block font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-muted sm:mt-1">
                  {item.sla}
                </span>
              </div>

              <div className="col-span-2 row-start-2 min-w-0 sm:col-span-1 sm:col-start-2 sm:row-start-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-heading text-lg font-extrabold text-heading transition-colors group-hover:text-maroon sm:text-xl">
                    {item.title}
                  </h3>
                  <span className="break-all font-body text-xs font-semibold text-focus-ring sm:break-normal">
                    {item.email}
                  </span>
                </div>

                <p className="mt-1.5 font-body text-xs leading-relaxed text-text sm:text-sm">
                  {item.explanation}
                </p>

                <p className="mt-2 font-body text-xs font-semibold text-heading/80">
                  <span className="mr-1.5 font-subheading text-[10px] uppercase tracking-[0.14em] text-muted">
                    Scope:
                  </span>
                  {item.scope}
                </p>
              </div>

              <span
                className={cn(
                  "col-start-2 row-start-1 mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.12em] sm:col-start-3 sm:mt-1",
                  isActive
                    ? "bg-primary text-on-primary"
                    : "border border-divider bg-background text-text group-hover:border-maroon group-hover:text-maroon",
                )}
              >
                {isActive ? (
                  <>
                    <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                    <span>Selected</span>
                  </>
                ) : (
                  <span>Select</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href={ROUTES.JOIN}
          className="inline-flex min-h-[44px] items-center gap-2 py-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-heading underline decoration-divider underline-offset-4 transition-colors hover:text-maroon hover:decoration-maroon"
        >
          <span>Explore Membership Tiers</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        {activeDesk ? (
          <p className="break-words font-body text-xs font-medium text-text">
            {activeDesk.routingNote} (
            <span className="break-all sm:break-normal">{activeDesk.email}</span>)
          </p>
        ) : null}
      </div>
    </div>
  );
}
