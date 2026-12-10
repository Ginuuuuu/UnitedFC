"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

export function ContactDeskList({ desks }) {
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

  return (
    <div>
      <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
        {desks.eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-4xl lg:text-5xl">
        {desks.title}
      </h2>

      {/* Open 2×2 Interactive Desk Matrix — Zero Boxed Outlines or Hairlines */}
      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        {desks.items.map((item) => {
          const isActive = activeTrack === item.routeValue;

          return (
            <button
              key={item.code}
              type="button"
              onClick={() => selectDesk(item.routeValue)}
              aria-pressed={isActive}
              className={cn(
                "group -mx-3 flex cursor-pointer flex-col justify-between px-3 py-4 text-left transition-colors focus:outline-none",
                isActive ? "bg-background/75" : "bg-transparent hover:bg-background/45",
              )}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-sports text-xl tracking-wider text-primary">
                    {item.code}
                  </span>
                  <span className="font-body text-[11px] font-semibold text-primary/90">
                    {item.email}
                  </span>
                </div>

                <h3 className="mt-2 font-heading text-xl font-bold text-heading transition-colors group-hover:text-primary">
                  {item.title}
                </h3>

                <p className="mt-2 font-body text-sm leading-relaxed text-text">
                  {item.explanation}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <Link
          href={ROUTES.JOIN}
          className="inline-flex items-center gap-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80"
        >
          <span>Membership</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
