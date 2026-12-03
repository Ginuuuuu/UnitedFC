"use client";

import { useEffect, useState } from "react";
import { DIVUP_SECTION_NAV } from "@/data/divup";

export function DivupIndexNav() {
  const [activeId, setActiveId] = useState(DIVUP_SECTION_NAV[0].id);

  useEffect(() => {
    const sections = DIVUP_SECTION_NAV.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    );
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="DIVUP framework sections"
      className="sticky top-[var(--navbar-height)] z-30 border-b border-divider/35 bg-background/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[var(--container-max)] items-center gap-6 overflow-x-auto px-[var(--section-padding-x)] py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DIVUP_SECTION_NAV.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`shrink-0 whitespace-nowrap font-body text-xs font-semibold uppercase tracking-[0.14em] transition-colors focus:outline-none ${
                isActive ? "text-accent" : "text-text/75 hover:text-heading"
              }`}
            >
              <span className="mr-1.5 text-[10px] text-accent/80">{item.number}</span>
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
