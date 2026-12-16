"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

const STRIP_COUNT = 10;
const REVEAL_DURATION = 0.5;
const STRIP_STAGGER = 0.04;
const ZOOM_DURATION = 0.9;
const ZOOM_FROM = 1.2;
const AUTOPLAY_INTERVAL = 5000;
const PROGRESS_DURATION = 0.9;

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

/**
 * Single-image 10-strip vertical wipe + Ken-Burns zoom reveal triggered on scroll into view.
 */
export function ParallaxStripReveal({
  src,
  alt,
  stripCount = STRIP_COUNT,
  revealDuration = REVEAL_DURATION,
  stripStagger = STRIP_STAGGER,
  zoomFrom = ZOOM_FROM,
  zoomDuration = ZOOM_DURATION,
  className = "",
}) {
  const rootRef = useRef(null);
  const stripsRef = useRef([]);
  const zoomRef = useRef([]);
  const hasPlayedRef = useRef(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const strips = stripsRef.current.slice(0, stripCount).filter(Boolean);
    const zooms = zoomRef.current.slice(0, stripCount).filter(Boolean);
    if (!strips.length) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(strips, { clipPath: "inset(0 0% 0 0)" });
      gsap.set(zooms, { scale: 1 });
      hasPlayedRef.current = true;
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(strips, { clipPath: "inset(0 100% 0 0)" });
      gsap.set(zooms, { scale: zoomFrom });

      const playReveal = () => {
        if (hasPlayedRef.current) return;
        hasPlayedRef.current = true;

        const tl = gsap.timeline();
        tl.to(
          strips,
          {
            clipPath: "inset(0 0% 0 0)",
            duration: revealDuration,
            ease: "power3.out",
            stagger: stripStagger,
          },
          0,
        );
        tl.to(
          zooms,
          {
            scale: 1,
            duration: zoomDuration,
            ease: "power3.out",
          },
          0,
        );
      };

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            playReveal();
            observer.disconnect();
          }
        },
        { threshold: 0.2 },
      );

      observer.observe(root);

      const fallbackCheck = requestAnimationFrame(() => {
        const rect = root.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
          playReveal();
          observer.disconnect();
        }
      });

      return () => {
        cancelAnimationFrame(fallbackCheck);
        observer.disconnect();
      };
    }, rootRef);

    return () => ctx.revert();
  }, [revealDuration, stripCount, stripStagger, zoomDuration, zoomFrom]);

  const width = 100 / stripCount;

  return (
    <div ref={rootRef} className={`relative h-full w-full overflow-hidden ${className}`.trim()}>
      {Array.from({ length: stripCount }, (_, i) => (
        <div
          key={i}
          ref={(el) => {
            stripsRef.current[i] = el;
          }}
          className="absolute inset-y-0 overflow-hidden"
          style={{
            left: `${i * width}%`,
            width: `${width}%`,
            marginLeft: i === 0 ? 0 : "-0.5px",
            paddingLeft: i === 0 ? 0 : "0.5px",
            clipPath: "inset(0 100% 0 0)",
          }}
        >
          <div
            className="absolute inset-y-0"
            style={{
              left: `-${i * 100}%`,
              width: `${stripCount * 100}%`,
            }}
          >
            <div
              ref={(el) => {
                zoomRef.current[i] = el;
              }}
              className="relative h-full w-full will-change-transform"
              style={{ transform: `scale(${zoomFrom})` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={i === 0 ? alt : ""}
                draggable={false}
                className="absolute inset-0 h-full w-full select-none object-cover"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Full interactive ParallaxStripSlider component ported cleanly to JavaScript + GSAP.
 */
export default function ParallaxStripSlider({
  slides = [],
  className = "",
  stripCount = STRIP_COUNT,
  revealDuration = REVEAL_DURATION,
  stripStagger = STRIP_STAGGER,
  zoomFrom = ZOOM_FROM,
  zoomDuration = ZOOM_DURATION,
  autoplay = false,
  showProgressBar = true,
  showCounter = true,
  showControls = true,
  accentColor = "#66142a",
  backgroundColor = "#fbf7f6",
  onSlideChange,
}) {
  const [current, setCurrent] = useState(0);
  const [incoming, setIncoming] = useState(null);
  const [caption, setCaption] = useState(0);
  const [direction, setDirection] = useState("next");
  const [isPaused, setIsPaused] = useState(false);

  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const stripsRef = useRef([]);
  const zoomRef = useRef([]);
  const isAnimating = useRef(false);
  const swipeRef = useRef(null);
  const didSwipeRef = useRef(false);

  const total = slides.length;

  const goTo = useCallback(
    (next, transitionDirection) => {
      if (isAnimating.current || next === current || total < 2) return;
      isAnimating.current = true;
      setDirection(transitionDirection);
      setIncoming(next);
      onSlideChange?.(next);
    },
    [current, total, onSlideChange],
  );

  const onNext = useCallback(() => goTo((current + 1) % total, "next"), [current, total, goTo]);
  const onPrev = useCallback(
    () => goTo((current - 1 + total) % total, "prev"),
    [current, total, goTo],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let isVisible = true;
    const syncPaused = () => setIsPaused(!isVisible || document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        syncPaused();
      },
      { threshold: 0.1 },
    );

    observer.observe(root);
    document.addEventListener("visibilitychange", syncPaused);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPaused);
    };
  }, []);

  useEffect(() => {
    if (!autoplay || total < 2 || isPaused) return undefined;
    if (prefersReducedMotion()) return undefined;
    const id = window.setInterval(() => {
      if (!isAnimating.current) onNext();
    }, AUTOPLAY_INTERVAL);
    return () => window.clearInterval(id);
  }, [autoplay, total, isPaused, onNext]);

  useLayoutEffect(() => {
    if (incoming === null) return undefined;

    const strips = stripsRef.current.slice(0, stripCount).filter(Boolean);
    const zooms = zoomRef.current.slice(0, stripCount).filter(Boolean);
    if (!strips.length) return undefined;

    const isPrevious = direction === "prev";
    const orderedStrips = isPrevious ? [...strips].reverse() : strips;

    if (prefersReducedMotion()) {
      const doneFrame = requestAnimationFrame(() => {
        setCaption(incoming);
        setCurrent(incoming);
        setIncoming(null);
        isAnimating.current = false;
      });
      return () => cancelAnimationFrame(doneFrame);
    }

    const ctx = gsap.context(() => {
      const settle = () => {
        setCaption(incoming);
        setCurrent(incoming);
        setIncoming(null);
        isAnimating.current = false;
      };

      const tl = gsap.timeline({ onComplete: settle });

      tl.fromTo(
        orderedStrips,
        { clipPath: isPrevious ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" },
        {
          clipPath: isPrevious ? "inset(0 0 0 0%)" : "inset(0 0% 0 0)",
          duration: revealDuration,
          ease: "power3.out",
          stagger: stripStagger,
        },
        0,
      );

      tl.fromTo(
        zooms,
        { scale: zoomFrom },
        { scale: 1, duration: zoomDuration, ease: "power3.out" },
        0,
      );

      if (progressRef.current) {
        tl.to(
          progressRef.current,
          { scaleX: (incoming + 1) / total, duration: PROGRESS_DURATION, ease: "power3.inOut" },
          0,
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [
    direction,
    incoming,
    revealDuration,
    stripCount,
    stripStagger,
    total,
    zoomDuration,
    zoomFrom,
  ]);

  if (total === 0) return null;

  const renderStrips = (slide) => {
    const width = 100 / stripCount;

    return Array.from({ length: stripCount }, (_, i) => (
      <div
        key={i}
        ref={(el) => {
          stripsRef.current[i] = el;
        }}
        className="absolute inset-y-0 overflow-hidden"
        style={{
          left: `${i * width}%`,
          width: `${width}%`,
          marginLeft: i === 0 ? 0 : "-0.5px",
          paddingLeft: i === 0 ? 0 : "0.5px",
        }}
      >
        <div
          className="absolute inset-y-0"
          style={{
            left: `-${i * 100}%`,
            width: `${stripCount * 100}%`,
          }}
        >
          <div
            ref={(el) => {
              zoomRef.current[i] = el;
            }}
            className="relative h-full w-full will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.src}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full select-none object-cover"
            />
          </div>
        </div>
      </div>
    ));
  };

  const activeSlide = slides[caption] ?? slides[0];

  const handlePointerDown = (e) => {
    didSwipeRef.current = false;
    swipeRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start || isAnimating.current || total < 2) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didSwipeRef.current = true;
      if (dx < 0) onNext();
      else onPrev();
    }
  };

  const handlePointerCancel = () => {
    swipeRef.current = null;
  };

  return (
    <div
      ref={rootRef}
      style={{ backgroundColor }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className={`parallax-strip-slider relative h-full w-full touch-pan-y overflow-hidden ${className}`.trim()}
    >
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slides[current].src}
          alt={slides[current].title}
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover"
        />
      </div>

      {incoming !== null && (
        <div className="absolute inset-0">{renderStrips(slides[incoming])}</div>
      )}

      {showControls && total > 1 && (
        <>
          <div
            className="absolute inset-0 z-20 cursor-pointer"
            onClick={(e) => {
              if (didSwipeRef.current) {
                didSwipeRef.current = false;
                return;
              }
              if (isAnimating.current) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const isLeft = e.clientX < rect.left + rect.width / 2;
              if (isLeft) onPrev();
              else onNext();
            }}
          />
          <button
            type="button"
            aria-label="Previous slide"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-3 top-1/2 z-30 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-background/80 text-heading shadow-sm backdrop-blur-sm transition-colors hover:bg-background hover:text-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-3 top-1/2 z-30 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-background/80 text-heading shadow-sm backdrop-blur-sm transition-colors hover:bg-background hover:text-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </>
      )}

      {showProgressBar && (
        <div
          className="pointer-events-none absolute inset-x-6 top-6 z-10 h-px"
          style={{ backgroundColor: `${accentColor}33` }}
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left"
            style={{
              transform: `scaleX(${(caption + 1) / total})`,
              backgroundColor: accentColor,
            }}
          />
        </div>
      )}

      {showCounter && (
        <div
          className="pointer-events-none absolute bottom-4 right-4 z-20 rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium tabular-nums backdrop-blur-sm"
          style={{ color: accentColor }}
          aria-label={activeSlide.title}
        >
          {String(caption + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      )}
    </div>
  );
}
