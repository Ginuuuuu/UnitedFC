"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { COOKIE_CONSENT_STATE_EVENT } from "@/components/layout/CookieConsent";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const SCROLL_PIXELS_PER_SECOND = 1400;

/**
 * Floating bottom-right upward arrow visible from the second section onward
 * through the footer across every page, smoothly returning to the first section
 * at a constant linear speed.
 */
export function ScrollToTopButton() {
  const pathname = usePathname() ?? "";
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [isVisible, setIsVisible] = useState(false);
  const [liftAboveLegalFloor, setLiftAboveLegalFloor] = useState(false);
  const [isCookieOpen, setIsCookieOpen] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const syncInitial = window.requestAnimationFrame(() => {
      setIsCookieOpen(Boolean(window.__utCookieOpen));
    });

    const handleCookieState = (event) => {
      const nextOpen =
        typeof event?.detail?.open === "boolean"
          ? event.detail.open
          : Boolean(window.__utCookieOpen);
      setIsCookieOpen(nextOpen);
    };

    window.addEventListener(COOKIE_CONSENT_STATE_EVENT, handleCookieState);
    return () => {
      window.cancelAnimationFrame(syncInitial);
      window.removeEventListener(COOKIE_CONSENT_STATE_EVENT, handleCookieState);
    };
  }, []);

  useEffect(() => {
    const updateVisibility = () => {
      const main = document.querySelector("main");
      const sections = main ? main.querySelectorAll("section") : [];
      const secondSection = sections[1];

      if (secondSection) {
        const rect = secondSection.getBoundingClientRect();
        setIsVisible(rect.top <= window.innerHeight * 0.85);
      } else {
        setIsVisible(window.scrollY > window.innerHeight * 0.65);
      }

      const legalBand = document.querySelector("footer > div:last-child");
      if (legalBand) {
        const legalRect = legalBand.getBoundingClientRect();
        setLiftAboveLegalFloor(legalRect.top < window.innerHeight);
      } else {
        setLiftAboveLegalFloor(false);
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
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [pathname]);

  const handleScrollToTop = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const startY = window.scrollY || window.pageYOffset || 0;
    if (startY <= 0) {
      return;
    }

    if (prefersReducedMotion) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const durationMs = Math.max(900, (startY / SCROLL_PIXELS_PER_SECOND) * 1000);
    let startTime = null;

    const cancelActiveScroll = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener("wheel", cancelActiveScroll);
      window.removeEventListener("touchstart", cancelActiveScroll);
      window.removeEventListener("keydown", cancelActiveScroll);
    };

    window.addEventListener("wheel", cancelActiveScroll, { passive: true });
    window.addEventListener("touchstart", cancelActiveScroll, { passive: true });
    window.addEventListener("keydown", cancelActiveScroll, { passive: true });

    const step = (timestamp) => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Constant linear velocity back to the first section
      const nextY = startY * (1 - progress);
      window.scrollTo(0, nextY);

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        cancelActiveScroll();
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  const shouldShow = isVisible && (isDesktop || !isCookieOpen);

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      tabIndex={shouldShow ? 0 : -1}
      aria-label="Scroll back to top section"
      title="Back to top"
      aria-hidden={!shouldShow}
      className={cn(
        "fixed right-2.5 z-[240] inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center bg-transparent p-2 text-heading transition-all duration-300 ease-out hover:-translate-y-0.5 hover:text-maroon active:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring sm:right-6 lg:right-8",
        liftAboveLegalFloor
          ? "bottom-[5.25rem] sm:bottom-[5.5rem] lg:bottom-[5.5rem]"
          : "bottom-3 sm:bottom-5 lg:bottom-6",
        shouldShow
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
}
