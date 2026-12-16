"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ROUTES } from "@/constants";
import { MATCHES_PAGE_DATA } from "@/data/matches";
import { cn } from "@/lib/utils";

const POLICY_ROUTES = [ROUTES.PRIVACY, ROUTES.TERMS, ROUTES.COOKIES];

export function GlobalMatchScoreBar() {
  const pathname = usePathname() ?? "";
  const isPolicyPage = POLICY_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isPolicyPage) {
      return undefined;
    }

    const updateVisibility = () => {
      const main = document.querySelector("main");
      const sections = main ? main.querySelectorAll("section") : [];
      const secondSection = sections[1];
      const footer = document.querySelector("footer");
      const footerVisible = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 16
        : false;

      if (footerVisible) {
        setIsVisible(false);
        return;
      }

      if (secondSection) {
        const rect = secondSection.getBoundingClientRect();
        setIsVisible(rect.top <= window.innerHeight * 0.85);
      } else {
        setIsVisible(window.scrollY > window.innerHeight * 0.72);
      }
    };

    const rafId = window.requestAnimationFrame(updateVisibility);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname, isPolicyPage]);

  if (isPolicyPage) {
    return null;
  }

  const { splitScore } = MATCHES_PAGE_DATA.hero;

  return (
    <div
      aria-label="Matchday live or last score bar"
      aria-hidden={!isVisible}
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-[220] flex w-full items-end justify-center pt-7 pb-3 transition-all duration-300 ease-out",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
      )}
      style={{
        background:
          "linear-gradient(0deg, rgba(251, 247, 246, 0.99) 0%, rgba(251, 247, 246, 0.96) 68%, rgba(251, 247, 246, 0.7) 86%, transparent 100%)",
      }}
    >
      <Link
        href={ROUTES.MATCHES}
        tabIndex={isVisible ? 0 : -1}
        className={cn(
          "mx-auto inline-grid grid-cols-[auto_minmax(1.5rem,auto)_auto_minmax(1.5rem,auto)_auto] items-center gap-x-1 gap-y-1 text-center transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring min-[400px]:grid-cols-[auto_minmax(2.5rem,auto)_auto_minmax(2.5rem,auto)_auto] min-[400px]:gap-x-2 min-[400px]:gap-y-1.5 sm:gap-x-2.5",
          isVisible ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div className="row-start-1 mr-1 flex items-center justify-center self-center min-[400px]:mr-2 sm:mr-3">
          {splitScore.leftLogo ? (
            <Image
              src={splitScore.leftLogo}
              alt={splitScore.leftLabel}
              width={40}
              height={40}
              unoptimized
              className="h-7 w-7 object-contain transition-transform duration-300 hover:scale-110 min-[400px]:h-9 min-[400px]:w-9 sm:h-10 sm:w-10"
            />
          ) : null}
        </div>

        <span className="row-start-1 font-heading text-2xl font-extrabold leading-[0.86] tracking-tight text-primary tabular-nums min-[400px]:text-4xl sm:text-5xl">
          {splitScore.leftScore}
        </span>
        <span className="row-start-1 font-heading text-lg font-bold leading-[0.86] text-heading/55 min-[400px]:text-2xl sm:text-3xl">
          -
        </span>
        <span className="row-start-1 font-heading text-2xl font-extrabold leading-[0.86] tracking-tight text-primary tabular-nums min-[400px]:text-4xl sm:text-5xl">
          {splitScore.rightScore}
        </span>

        <div className="row-start-1 ml-1 flex items-center justify-center self-center min-[400px]:ml-2 sm:ml-3">
          {splitScore.rightLogo ? (
            <Image
              src={splitScore.rightLogo}
              alt={splitScore.rightLabel}
              width={40}
              height={40}
              unoptimized
              className="h-7 w-7 object-contain transition-transform duration-300 hover:scale-110 min-[400px]:h-9 min-[400px]:w-9 sm:h-10 sm:w-10"
            />
          ) : null}
        </div>

        <span className="col-start-2 row-start-2 font-subheading text-[9px] font-extrabold uppercase tracking-[0.1em] text-heading min-[400px]:text-[10px] min-[400px]:tracking-[0.16em] sm:text-[11px]">
          {splitScore.leftShort}
        </span>
        <span className="col-start-3 row-start-2 font-subheading text-[9px] font-bold uppercase tracking-[0.08em] text-heading/75 min-[400px]:text-[10px] min-[400px]:tracking-[0.14em]">
          {splitScore.timing}
        </span>
        <span className="col-start-4 row-start-2 font-subheading text-[9px] font-extrabold uppercase tracking-[0.1em] text-heading min-[400px]:text-[10px] min-[400px]:tracking-[0.16em] sm:text-[11px]">
          {splitScore.rightShort}
        </span>
      </Link>
    </div>
  );
}
