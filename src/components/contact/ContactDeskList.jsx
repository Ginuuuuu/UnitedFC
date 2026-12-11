"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ROUTES } from "@/constants";
import { EDITORIAL_THEMES, getEditorialTheme } from "@/constants/editorialPalette";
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

  const activeDeskIndex = Math.max(
    0,
    desks.items.findIndex((item) => item.routeValue === activeTrack),
  );
  const activeDesk = desks.items[activeDeskIndex] ?? desks.items[0];

  return (
    <div>
      <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
        {desks.eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-4xl lg:text-5xl">
        {desks.title}
      </h2>
      {desks.subtitle ? (
        <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
          {desks.subtitle}
        </p>
      ) : null}

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {desks.items.map((item, idx) => {
          const isActive = activeTrack === item.routeValue;
          const deskTheme = getEditorialTheme(idx);

          return (
            <button
              key={item.code}
              type="button"
              onClick={() => selectDesk(item.routeValue)}
              aria-pressed={isActive}
              className={cn(
                "group flex h-full cursor-pointer flex-col justify-between rounded-[6px] p-5 text-left transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-6",
                isActive
                  ? cn(deskTheme.solidBg, "shadow-[0_14px_34px_rgba(34,30,30,0.14)]")
                  : cn("bg-background text-heading", deskTheme.softBgHover),
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "font-sports text-2xl leading-none tracking-wider",
                      isActive ? deskTheme.lightAccentOnDark : deskTheme.accentText,
                    )}
                  >
                    {item.code}
                  </span>

                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                      isActive ? "bg-background/15 text-[#FBF7F6]" : deskTheme.softBadge,
                    )}
                  >
                    {isActive ? (
                      <>
                        <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                        <span>Active</span>
                      </>
                    ) : (
                      <span>Select</span>
                    )}
                  </span>
                </div>

                <h3
                  className={cn(
                    "mt-4 font-subheading text-xl font-extrabold transition-colors sm:text-2xl",
                    isActive ? "text-on-primary" : "text-heading",
                  )}
                >
                  {item.title}
                </h3>

                <p
                  className={cn(
                    "mt-1 break-all font-body text-xs font-semibold",
                    isActive ? "text-on-primary/90" : deskTheme.accentText,
                  )}
                >
                  {item.email}
                </p>

                <p
                  className={cn(
                    "mt-3 font-body text-sm leading-relaxed",
                    isActive ? "text-on-primary/85" : "text-text",
                  )}
                >
                  {item.explanation}
                </p>
              </div>

              <dl
                className={cn(
                  "mt-5 space-y-2.5 rounded-[6px] p-3.5",
                  isActive ? "bg-background/10" : deskTheme.softBg,
                )}
              >
                <div>
                  <dt
                    className={cn(
                      "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                      isActive ? deskTheme.lightAccentOnDark : deskTheme.deepText,
                    )}
                  >
                    Response SLA
                  </dt>
                  <dd
                    className={cn(
                      "mt-0.5 font-body text-xs font-semibold",
                      isActive ? "text-on-primary" : "text-heading",
                    )}
                  >
                    {item.sla}
                  </dd>
                </div>

                <div>
                  <dt
                    className={cn(
                      "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                      isActive ? deskTheme.lightAccentOnDark : deskTheme.deepText,
                    )}
                  >
                    Routing Scope
                  </dt>
                  <dd
                    className={cn(
                      "mt-0.5 font-body text-xs leading-relaxed",
                      isActive ? "text-on-primary/90" : "text-text",
                    )}
                  >
                    {item.scope}
                  </dd>
                </div>
              </dl>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href={ROUTES.JOIN}
          className={cn(
            "inline-flex items-center gap-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-opacity hover:opacity-80",
            EDITORIAL_THEMES.wineRed.accentText,
          )}
        >
          <span>Membership</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        {activeDesk ? (
          <p className="font-body text-xs font-medium text-text">
            {activeDesk.routingNote} ({activeDesk.email})
          </p>
        ) : null}
      </div>
    </div>
  );
}
