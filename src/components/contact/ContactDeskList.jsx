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
      <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-accent">
        {desks.eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-on-primary sm:text-4xl lg:text-5xl">
        {desks.title}
      </h2>
      {desks.subtitle ? (
        <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
          {desks.subtitle}
        </p>
      ) : null}

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {desks.items.map((item) => {
          const isActive = activeTrack === item.routeValue;

          return (
            <button
              key={item.code}
              type="button"
              onClick={() => selectDesk(item.routeValue)}
              aria-pressed={isActive}
              className={cn(
                "group flex h-full cursor-pointer flex-col justify-between rounded-[6px] p-5 text-left transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:p-6",
                isActive
                  ? "bg-background text-heading shadow-[0_18px_44px_rgba(34,30,30,0.28)]"
                  : "bg-surface text-heading hover:bg-background",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sports text-2xl leading-none tracking-wider text-primary">
                    {item.code}
                  </span>

                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                      isActive ? "bg-primary text-on-primary" : "bg-background text-primary",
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

                <h3 className="mt-4 font-subheading text-xl font-extrabold text-heading transition-colors group-hover:text-primary sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-1 break-all font-body text-xs font-semibold text-primary">
                  {item.email}
                </p>

                <p className="mt-3 font-body text-sm leading-relaxed text-text">
                  {item.explanation}
                </p>
              </div>

              <dl
                className={cn(
                  "mt-5 space-y-2.5 rounded-[6px] p-3.5",
                  isActive ? "bg-section" : "bg-background",
                )}
              >
                <div>
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    Response SLA
                  </dt>
                  <dd className="mt-0.5 font-body text-xs font-semibold text-heading">
                    {item.sla}
                  </dd>
                </div>

                <div>
                  <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    Routing Scope
                  </dt>
                  <dd className="mt-0.5 font-body text-xs leading-relaxed text-text">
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
          className="inline-flex items-center gap-2 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-accent transition-colors hover:text-on-primary"
        >
          <span>Membership</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        {activeDesk ? (
          <p className="font-body text-xs font-medium text-on-primary/85">
            {activeDesk.routingNote} ({activeDesk.email})
          </p>
        ) : null}
      </div>
    </div>
  );
}
