"use client";

import { Award, Check, Clock, Crown, Star, Users, Vote, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { PlayerCutoutCollage } from "@/components/ui/PlayerCutoutCollage";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const MOBILE_TIER_THEMES = {
  fan: {
    icon: Users,
    shortLabel: "Fan",
    shortCyclePrice: "Free",
    shortAnnualPrice: "Free",
    eyebrowTag: "Tier 01 • Open Entry",
    dividerSymbol: "✦",
    emblemClass: "bg-graphite text-on-primary shadow-[0_10px_24px_rgba(34, 30, 30,0.22)]",
    activeTileClass:
      "border-graphite/40 bg-background shadow-[0_10px_24px_rgba(34, 30, 30,0.12)] ring-2 ring-graphite/35",
    backdropGlow:
      "bg-[radial-gradient(ellipse_at_bottom,rgba(34, 30, 30,0.16)_0%,rgba(232, 218, 210,0.2)_45%,transparent_78%)]",
    cardTopGlow: "bg-[radial-gradient(circle_at_top,rgba(34, 30, 30,0.08)_0%,transparent_65%)]",
    accentText: "text-graphite",
    dividerLine: "via-divider",
  },
  "super-fan": {
    icon: Vote,
    shortLabel: "Super Fan",
    shortCyclePrice: "₹300/yr",
    shortAnnualPrice: "₹300/yr",
    eyebrowTag: "Popular • Voting Tier",
    dividerSymbol: "♣",
    emblemClass: "bg-maroon text-on-primary shadow-[0_10px_24px_rgba(102,20,42,0.28)]",
    activeTileClass:
      "border-maroon/40 bg-background shadow-[0_10px_24px_rgba(102,20,42,0.16)] ring-2 ring-maroon/45",
    backdropGlow:
      "bg-[radial-gradient(ellipse_at_bottom,rgba(102,20,42,0.16)_0%,rgba(243, 235, 231,0.24)_45%,transparent_78%)]",
    cardTopGlow: "bg-[radial-gradient(circle_at_top,rgba(102,20,42,0.09)_0%,transparent_65%)]",
    accentText: "text-maroon",
    dividerLine: "via-maroon/40",
  },
  member: {
    icon: Award,
    shortLabel: "Member",
    shortCyclePrice: "₹15k × 2",
    shortAnnualPrice: "₹30k/yr",
    eyebrowTag: "Tier 03 • Repeat Cycle",
    dividerSymbol: "♠",
    emblemClass: "bg-charcoal text-on-primary shadow-[0_10px_24px_rgba(34, 30, 30,0.26)]",
    activeTileClass:
      "border-charcoal/40 bg-background shadow-[0_10px_24px_rgba(34, 30, 30,0.14)] ring-2 ring-charcoal/40",
    backdropGlow:
      "bg-[radial-gradient(ellipse_at_bottom,rgba(34, 30, 30,0.16)_0%,rgba(232, 218, 210,0.22)_45%,transparent_78%)]",
    cardTopGlow: "bg-[radial-gradient(circle_at_top,rgba(34, 30, 30,0.08)_0%,transparent_65%)]",
    accentText: "text-heading",
    dividerLine: "via-divider",
  },
  "super-member": {
    icon: Crown,
    shortLabel: "Super Member",
    shortCyclePrice: "₹50k/yr",
    shortAnnualPrice: "₹50k/yr",
    eyebrowTag: "Tier 04 • Immediate",
    dividerSymbol: "♦",
    emblemClass:
      "bg-gradient-to-br from-maroon to-heading text-on-primary shadow-[0_10px_24px_rgba(102,20,42,0.3)]",
    activeTileClass:
      "border-maroon/45 bg-background shadow-[0_10px_24px_rgba(102,20,42,0.18)] ring-2 ring-maroon/50",
    backdropGlow:
      "bg-[radial-gradient(ellipse_at_bottom,rgba(102,20,42,0.2)_0%,rgba(34, 30, 30,0.08)_48%,transparent_78%)]",
    cardTopGlow: "bg-[radial-gradient(circle_at_top,rgba(102,20,42,0.1)_0%,transparent_65%)]",
    accentText: "text-maroon",
    dividerLine: "via-maroon/45",
  },
};

function dispatchMembershipRegister(plan, prefersReducedMotion) {
  const priceSummary =
    plan.priceDisplay === "Free" ? "Free" : `${plan.priceDisplay} ${plan.intervalDisplay}`;

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("unitedfc:select-membership", {
        detail: {
          level: plan.level,
          name: plan.name,
          priceLabel: priceSummary,
        },
      }),
    );

    const target =
      document.getElementById("join-registration") ?? document.getElementById("contact-channels");
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }
}

function MobileMembershipPricing({ plans, features, dependencyNotice }) {
  const prefersReducedMotion = useReducedMotion();
  const initialIdx = Math.max(
    0,
    plans.findIndex((p) => p.level === "super-fan"),
  );
  const [activeIndex, setActiveIndex] = useState(initialIdx);
  const [showAnnualView, setShowAnnualView] = useState(false);
  const scrollerRef = useRef(null);
  const cardRefs = useRef([]);
  const pointerDrag = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const skipNextScrollSync = useRef(false);

  const activePlan = plans[activeIndex] ?? plans[0];
  const activeTheme = MOBILE_TIER_THEMES[activePlan.level] ?? MOBILE_TIER_THEMES.fan;

  useEffect(() => {
    const scroller = scrollerRef.current;
    const targetCard = cardRefs.current[initialIdx];
    if (!scroller || !targetCard) return;
    const centerOffset =
      targetCard.offsetLeft - (scroller.clientWidth - targetCard.clientWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, centerOffset), behavior: "auto" });
  }, [initialIdx]);

  const scrollToTierIndex = (idx) => {
    setActiveIndex(idx);
    const scroller = scrollerRef.current;
    const card = cardRefs.current[idx];
    if (!scroller || !card) return;
    skipNextScrollSync.current = true;
    const centerOffset = card.offsetLeft - (scroller.clientWidth - card.clientWidth) / 2;
    scroller.scrollTo({
      left: Math.max(0, centerOffset),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    window.setTimeout(() => {
      skipNextScrollSync.current = false;
    }, 380);
  };

  const handleTrackScroll = () => {
    if (skipNextScrollSync.current) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const centerX = scroller.scrollLeft + scroller.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    cardRefs.current.forEach((node, idx) => {
      if (!node) return;
      const nodeCenter = node.offsetLeft + node.clientWidth / 2;
      const dist = Math.abs(nodeCenter - centerX);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === "touch") return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    pointerDrag.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: scroller.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event) => {
    if (!pointerDrag.current.active) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const dx = event.clientX - pointerDrag.current.startX;
    if (Math.abs(dx) > 6) {
      pointerDrag.current.moved = true;
    }
    if (pointerDrag.current.moved) {
      scroller.scrollLeft = pointerDrag.current.startScrollLeft - dx;
    }
  };

  const handlePointerUp = () => {
    if (!pointerDrag.current.active) return;
    const wasDragged = pointerDrag.current.moved;
    pointerDrag.current.active = false;
    pointerDrag.current.moved = false;
    if (wasDragged) {
      handleTrackScroll();
      scrollToTierIndex(activeIndex);
    }
  };

  return (
    <div className="relative lg:hidden">
      {/* Ambient club-toned backdrop wash */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -inset-x-6 -bottom-14 top-20 transition-all duration-500",
          activeTheme.backdropGlow,
        )}
      />

      <div className="relative z-10">
        {/* Centered Eyebrow Pill + 2-Line Editorial Title */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-divider/70 bg-background/95 px-3.5 py-1 font-subheading text-[11px] font-bold tracking-[0.1em] text-heading shadow-[0_4px_14px_rgba(34, 30, 30,0.06)]">
            <span aria-hidden="true" className="text-muted">
              {"{"}
            </span>
            <span>Provisional Pricing</span>
            <span aria-hidden="true" className="text-muted">
              {"}"}
            </span>
          </span>

          <h2 className="mt-3 font-heading text-[1.75rem] font-extrabold leading-[1.08] tracking-tight text-heading">
            <span className="block">Four Provisional Tiers.</span>
            <span className="block text-maroon">Built for Governance.</span>
          </h2>

          <p className="mx-auto mt-2 max-w-[34ch] font-body text-xs leading-relaxed text-text">
            Provisional draft (pending club entity sign-off). Swipe or tap any tier to compare — ₹0
            charged online.
          </p>
        </div>

        {/* 4-Tier Quick-Selector Icon + Price Strip */}
        <div
          role="tablist"
          aria-label="Select membership tier to preview"
          className="mt-5 grid grid-cols-4 gap-1.5"
        >
          {plans.map((plan, index) => {
            const theme = MOBILE_TIER_THEMES[plan.level] ?? MOBILE_TIER_THEMES.fan;
            const TierIcon = theme.icon;
            const isSelected = index === activeIndex;
            const quickPrice = showAnnualView ? theme.shortAnnualPrice : theme.shortCyclePrice;

            return (
              <button
                key={plan.level}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`mobile-tier-card-${plan.level}`}
                onClick={() => scrollToTierIndex(index)}
                className="group flex min-h-[44px] cursor-pointer flex-col items-center rounded-2xl px-1 py-1 text-center transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <span
                  className={cn(
                    "relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-200",
                    isSelected
                      ? theme.activeTileClass
                      : "border-divider/70 bg-background/85 shadow-[0_6px_14px_rgba(34, 30, 30,0.05)] group-hover:bg-background",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 items-center justify-center rounded-xl transition-colors",
                      isSelected ? theme.emblemClass : "bg-section text-heading",
                    )}
                  >
                    <TierIcon className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                  </span>
                  {plan.popular ? (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-maroon text-on-primary shadow-sm"
                    >
                      <Star className="h-2 w-2 fill-current" />
                    </span>
                  ) : null}
                </span>

                <span
                  className={cn(
                    "mt-1.5 font-subheading text-[10.5px] font-bold leading-tight tracking-tight transition-colors",
                    isSelected ? "text-heading" : "text-text",
                  )}
                >
                  {theme.shortLabel}
                </span>
                <span
                  className={cn(
                    "mt-0.5 font-sports text-[10.5px] font-bold leading-none tabular-nums",
                    isSelected ? theme.accentText : "text-muted",
                  )}
                >
                  {quickPrice}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact Cycle Switch */}
        <div className="mt-3 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-divider/60 bg-background/85 p-1 shadow-[0_4px_12px_rgba(34, 30, 30,0.04)] backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setShowAnnualView(false)}
              className={cn(
                "min-h-[36px] cursor-pointer rounded-full px-3.5 font-subheading text-[10.5px] font-bold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                !showAnnualView ? "bg-heading text-on-primary" : "text-text hover:text-heading",
              )}
            >
              Installment
            </button>
            <button
              type="button"
              onClick={() => setShowAnnualView(true)}
              className={cn(
                "min-h-[36px] cursor-pointer rounded-full px-3.5 font-subheading text-[10.5px] font-bold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-focus-ring",
                showAnnualView ? "bg-heading text-on-primary" : "text-text hover:text-heading",
              )}
            >
              Annual Total
            </button>
          </div>
        </div>

        {/* Swipeable Scroll-Snap Horizontal Pricing Carousel (Zero Arrow Buttons) */}
        <div
          ref={scrollerRef}
          onScroll={handleTrackScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          role="region"
          aria-label="Swipeable membership tier pricing cards"
          className="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[8vw] pb-3 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {plans.map((plan, index) => {
            const theme = MOBILE_TIER_THEMES[plan.level] ?? MOBILE_TIER_THEMES.fan;
            const EmblemIcon = theme.icon;
            const isSelected = index === activeIndex;
            const cardAmount = showAnnualView ? plan.annualNumeric : plan.cycleNumeric;
            const cardPeriod = showAnnualView ? plan.annualPeriod : plan.cyclePeriod;
            const cardBilling = showAnnualView ? plan.annualBillingNote : plan.cycleBillingNote;

            return (
              <article
                key={plan.level}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                id={`mobile-tier-card-${plan.level}`}
                role="tabpanel"
                onClick={() => {
                  if (!isSelected && !pointerDrag.current.moved) {
                    scrollToTierIndex(index);
                  }
                }}
                className={cn(
                  "relative w-[84vw] max-w-[330px] shrink-0 snap-center overflow-hidden rounded-3xl border bg-background/95 p-5 shadow-[0_22px_50px_rgba(34, 30, 30,0.09)] backdrop-blur-md transition-all duration-300",
                  isSelected
                    ? "scale-100 border-divider/90 opacity-100"
                    : "scale-[0.96] border-divider/50 opacity-75",
                )}
              >
                {/* Soft Top Radial Glow Inside Card */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-28",
                    theme.cardTopGlow,
                  )}
                />

                {/* Centered Tier Emblem (Arrow Buttons Removed) */}
                <div className="relative flex justify-center">
                  <div
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300",
                      theme.emblemClass,
                    )}
                  >
                    <EmblemIcon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                  </div>
                </div>

                {/* Tier Tag + Name + Price + Concise Description */}
                <div className="relative mt-3 text-center">
                  <p
                    className={cn(
                      "font-subheading text-[10.5px] font-bold uppercase tracking-[0.15em]",
                      theme.accentText,
                    )}
                  >
                    {theme.eyebrowTag}
                  </p>

                  <h3 className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-heading">
                    {plan.name}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-baseline justify-center gap-x-1.5">
                    <span className="font-sports text-4xl font-extrabold leading-none tracking-tight text-heading tabular-nums">
                      <AnimatedPriceValue amount={cardAmount} fallbackText={plan.priceDisplay} />
                    </span>
                    <span className="font-body text-xs font-semibold text-text">{cardPeriod}</span>
                  </div>

                  <p className="mt-1 font-body text-[11px] font-medium text-text/90">
                    {cardBilling}
                  </p>

                  <p className="mx-auto mt-2.5 max-w-[36ch] font-body text-xs leading-relaxed text-text">
                    {plan.summary}
                  </p>
                </div>

                {/* Tapered Hairline Divider with Centered Emblem */}
                <div className="my-4 flex items-center gap-3">
                  <span
                    className={cn(
                      "h-px flex-1 bg-gradient-to-r from-transparent to-transparent",
                      theme.dividerLine,
                    )}
                  />
                  <span className={cn("text-sm leading-none", theme.accentText)} aria-hidden="true">
                    {theme.dividerSymbol}
                  </span>
                  <span
                    className={cn(
                      "h-px flex-1 bg-gradient-to-r from-transparent to-transparent",
                      theme.dividerLine,
                    )}
                  />
                </div>

                {/* Full Cross-Tier Comparison Checklist (Checks + Muted Crosses) */}
                <ul className="space-y-2.5 text-left" aria-label={`${plan.name} tier comparison`}>
                  {features.map((feature) => {
                    const isIncluded = feature.includedIn.includes(plan.level);
                    return (
                      <li key={feature.name} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            isIncluded ? "bg-heading text-on-primary" : "bg-surface text-muted/90",
                          )}
                        >
                          {isIncluded ? (
                            <Check className="h-3 w-3" strokeWidth={2.75} />
                          ) : (
                            <X className="h-3 w-3" strokeWidth={2.5} />
                          )}
                        </span>
                        <span
                          className={cn(
                            "font-body text-[12.5px] leading-snug",
                            isIncluded
                              ? "font-medium text-heading"
                              : "text-muted line-through decoration-muted/40",
                          )}
                        >
                          {feature.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {/* Full-Width Dark Pill CTA */}
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    dispatchMembershipRegister(plan, prefersReducedMotion);
                  }}
                  className="mt-5 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-secondary to-heading px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-on-primary shadow-[0_10px_24px_rgba(34, 30, 30,0.22)] transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  Register as {plan.name}
                </button>
              </article>
            );
          })}
        </div>

        {/* Subtle Swipe Dots Indicator */}
        <div className="mt-1 flex items-center justify-center gap-1.5" aria-hidden="true">
          {plans.map((plan, idx) => (
            <span
              key={`${plan.level}-dot`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-200",
                idx === activeIndex ? "w-5 bg-maroon" : "w-1.5 bg-divider",
              )}
            />
          ))}
        </div>

        {/* Compact Deferred Payment Pill Notice */}
        {dependencyNotice ? (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-divider/60 bg-background/85 p-3.5 shadow-[0_10px_26px_rgba(34, 30, 30,0.05)] backdrop-blur-sm">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-section text-maroon">
              <Clock size={15} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
                  {dependencyNotice.label}
                </p>
                <span className="rounded-full bg-section px-2 py-0.5 font-subheading text-[9px] font-bold uppercase tracking-[0.12em] text-heading">
                  Checkout Off
                </span>
              </div>
              <p className="mt-1 font-body text-[11.5px] leading-relaxed text-text">
                {dependencyNotice.text}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

const CURRENCY_FORMATTER = new Intl.NumberFormat("en-IN");

function AnimatedPriceValue({ amount, fallbackText }) {
  const prefersReducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState(amount);
  const currentRef = useRef(amount);

  useEffect(() => {
    const startValue = currentRef.current;
    const diff = amount - startValue;

    if (prefersReducedMotion || amount === 0 || diff === 0) {
      currentRef.current = amount;
      return undefined;
    }

    const durationMs = 460;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const nextVal = Math.round(startValue + diff * eased);
      currentRef.current = nextVal;
      setAnimatedValue(nextVal);

      if (elapsed < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [amount, prefersReducedMotion]);

  if (amount === 0) {
    return <span>{fallbackText}</span>;
  }

  const displayed = prefersReducedMotion ? amount : animatedValue;
  return <span>₹{CURRENCY_FORMATTER.format(displayed)}</span>;
}

function getCardScrollTargets(index, isPopular) {
  if (isPopular) {
    return {
      y: [52, -18, -18, -42],
      x: [0, 0, 0, 0],
      scale: [0.92, 1.03, 1.03, 0.97],
      rotateY: [0, 0, 0, 0],
      opacity: [0.45, 1, 1, 0.8],
    };
  }

  if (index === 0) {
    return {
      y: [78, 12, 12, -26],
      x: [44, 6, 6, 22],
      scale: [0.89, 0.95, 0.95, 0.92],
      rotateY: [14, 6, 6, 10],
      opacity: [0.35, 1, 1, 0.72],
    };
  }

  if (index === 2) {
    return {
      y: [64, 2, 2, -32],
      x: [-18, 0, 0, -10],
      scale: [0.91, 0.98, 0.98, 0.94],
      rotateY: [-10, -3, -3, -8],
      opacity: [0.4, 1, 1, 0.76],
    };
  }

  return {
    y: [78, 12, 12, -26],
    x: [-44, -6, -6, -22],
    scale: [0.89, 0.95, 0.95, 0.92],
    rotateY: [-14, -6, -6, -10],
    opacity: [0.35, 1, 1, 0.72],
  };
}

function PricingDeckCard({
  plan,
  index,
  scrollProgress,
  isDesktop,
  prefersReducedMotion,
  isSelected,
  showAnnualView,
  buttonClassName,
  onSelect,
  onRegister,
}) {
  const isPopular = Boolean(plan.popular);
  const targets = getCardScrollTargets(index, isPopular);

  const desktopY = useTransform(scrollProgress, [0, 0.34, 0.68, 1], targets.y);
  const desktopX = useTransform(scrollProgress, [0, 0.34, 0.68, 1], targets.x);
  const desktopScale = useTransform(scrollProgress, [0, 0.34, 0.68, 1], targets.scale);
  const desktopRotateY = useTransform(scrollProgress, [0, 0.34, 0.68, 1], targets.rotateY);
  const scrollOpacity = useTransform(scrollProgress, [0, 0.28, 0.72, 1], targets.opacity);
  const mobileY = useTransform(scrollProgress, [0, 0.32, 0.72, 1], [36, 0, 0, -12]);
  const mobileScale = useTransform(scrollProgress, [0, 0.32, 0.72, 1], [0.96, 1, 1, 0.98]);

  const displayAmount = showAnnualView ? plan.annualNumeric : plan.cycleNumeric;
  const periodLabel = showAnnualView ? plan.annualPeriod : plan.cyclePeriod;
  const billingLabel = showAnnualView ? plan.annualBillingNote : plan.cycleBillingNote;
  const featureItems = plan.featuresList ?? [];

  const motionStyle = prefersReducedMotion
    ? undefined
    : isDesktop
      ? {
          y: desktopY,
          x: desktopX,
          scale: desktopScale,
          rotateY: desktopRotateY,
          opacity: scrollOpacity,
          transformOrigin:
            index === 0 ? "right center" : index >= 2 ? "left center" : "center center",
        }
      : {
          y: mobileY,
          scale: mobileScale,
          opacity: scrollOpacity,
          transformOrigin: "center center",
        };

  return (
    <motion.article
      onClick={() => onSelect(plan)}
      style={motionStyle}
      className={cn(
        "relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[6px] border-0 px-6 pt-9 pb-6 text-center shadow-none transition-colors duration-300 will-change-[transform,opacity]",
        isPopular || isSelected
          ? "z-20 bg-gradient-to-b from-section via-background/95 to-background/70"
          : "z-0 bg-gradient-to-b from-background via-background/95 to-background/70 hover:z-10 hover:from-subtle",
      )}
    >
      {isPopular || isSelected ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-maroon/85"
        />
      ) : null}
      {isPopular ? (
        <div className="absolute top-0 right-0 flex items-center gap-1 rounded-tr-[6px] rounded-bl-[6px] bg-primary px-2.5 py-1 text-on-primary">
          <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em]">
            Popular
          </span>
        </div>
      ) : isSelected ? (
        <div className="absolute top-0 right-0 flex items-center gap-1 rounded-tr-[6px] rounded-bl-[6px] bg-surface px-2.5 py-1 text-primary">
          <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
          <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em]">
            Selected
          </span>
        </div>
      ) : null}

      <div className="flex flex-1 flex-col">
        <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
          {plan.tierLabel}
        </p>

        <h3 className="mt-2 font-subheading text-2xl font-extrabold tracking-tight text-heading">
          {plan.name}
        </h3>

        <div className="mt-5 flex flex-wrap items-baseline justify-center gap-x-1.5 gap-y-1">
          <span className="font-sports text-4xl leading-none tracking-tight text-heading tabular-nums sm:text-[2.75rem] xl:text-5xl">
            <AnimatedPriceValue amount={displayAmount} fallbackText={plan.priceDisplay} />
          </span>
          <span className="font-body text-xs font-semibold leading-6 tracking-wide text-text">
            {periodLabel}
          </span>
        </div>

        <p className="mt-1.5 font-body text-xs leading-5 text-text">{billingLabel}</p>

        <ul className="mt-6 flex flex-col gap-2.5 text-left">
          {featureItems.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <span className="font-body text-xs leading-snug text-heading sm:text-[13px]">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="mb-4 rounded-[6px] bg-section px-3 py-2">
            <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              Rights: {plan.rightsSummary}
            </p>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onRegister(plan);
            }}
            className={cn(
              "inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[6px] px-5 py-3 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              isPopular || isSelected
                ? "bg-primary text-on-primary hover:bg-primary-hover"
                : "bg-section text-heading hover:bg-primary hover:text-on-primary",
              buttonClassName,
            )}
          >
            {plan.ctaLabel ?? "Register"}
          </button>

          <p className="mt-4 font-body text-xs leading-5 text-text">{plan.summary}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function PricingTable({
  plans,
  dependencyNotice = JOIN_MEMBERSHIP_DATA.dependencyNotice,
  onPlanSelect,
  defaultPlan = "super-fan",
  className,
  containerClassName,
  buttonClassName,
  ...props
}) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const prefersReducedMotion = useReducedMotion();
  const [selectedPlan, setSelectedPlan] = useState(defaultPlan);
  const [showAnnualView, setShowAnnualView] = useState(false);

  const deckRef = useRef(null);
  const { scrollYProgress: rawScrollProgress } = useScroll({
    target: deckRef,
    offset: ["start end", "end start"],
  });
  const scrollProgress = useSpring(rawScrollProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan.level);
    onPlanSelect?.(plan.level, plan);
  };

  const handleRegister = (plan) => {
    setSelectedPlan(plan.level);
    onPlanSelect?.(plan.level, plan);
    dispatchMembershipRegister(plan, prefersReducedMotion);
  };

  return (
    <div className={cn("w-full", containerClassName, className)} {...props}>
      {/* Centered Cycle View Switch */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border-0 bg-gradient-to-b from-background via-background/95 to-background/70 px-4 py-3 text-center shadow-none backdrop-blur-[2px] sm:rounded-full sm:px-5 sm:py-2.5">
          <span
            className={cn(
              "font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors",
              !showAnnualView ? "text-heading" : "text-text/75",
            )}
          >
            Installment Cycle
          </span>

          <div className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center">
            <button
              type="button"
              role="switch"
              aria-checked={showAnnualView}
              aria-label="Toggle between installment cycle and annual total pricing view"
              onClick={() => setShowAnnualView((prev) => !prev)}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span
                className={cn(
                  "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
                  showAnnualView ? "bg-primary" : "bg-surface",
                )}
              >
                <span
                  className={cn(
                    "inline-block h-4 w-4 rounded-full transition-transform duration-200",
                    showAnnualView ? "translate-x-6 bg-on-primary" : "translate-x-1 bg-primary",
                  )}
                />
              </span>
            </button>
          </div>

          <span
            className={cn(
              "font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors",
              showAnnualView ? "text-heading" : "text-text/75",
            )}
          >
            Annual Total <span className="text-primary">(Member 2× Cycle)</span>
          </span>
        </div>
      </div>

      {/* 4-Card Scroll-Driven 3D Layered Perspective Deck */}
      <div
        ref={deckRef}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch lg:gap-4"
        style={{ perspective: "1400px" }}
      >
        {plans.map((plan, index) => (
          <PricingDeckCard
            key={plan.level}
            plan={plan}
            index={index}
            scrollProgress={scrollProgress}
            isDesktop={isDesktop}
            prefersReducedMotion={prefersReducedMotion}
            isSelected={selectedPlan === plan.level}
            showAnnualView={showAnnualView}
            buttonClassName={buttonClassName}
            onSelect={handlePlanSelect}
            onRegister={handleRegister}
          />
        ))}
      </div>

      {/* Deferred-Payment Notice Banner Card */}
      {dependencyNotice ? (
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-[6px] border-0 bg-gradient-to-b from-background via-background/95 to-background/70 p-5 text-heading shadow-none sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-4">
            <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-surface text-primary">
              <Clock size={18} aria-hidden="true" />
            </div>
            <div>
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                {dependencyNotice.label}
              </p>
              <p className="mt-1.5 font-body text-xs leading-relaxed text-heading/85 sm:text-sm">
                {dependencyNotice.text}
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center rounded-[6px] bg-surface px-3 py-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
            Checkout Off • Intent Only
          </span>
        </div>
      ) : null}
    </div>
  );
}

export function MembershipPricingSection() {
  const { id, eyebrow, title, subtitle, dependencyNotice, plans, features } = JOIN_MEMBERSHIP_DATA;

  return (
    <section
      id={id}
      className="relative overflow-hidden scroll-mt-24 bg-section py-14 text-heading lg:py-32"
    >
      <div className="hidden lg:block">
        <PlayerCutoutCollage variant="flanks" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        <MobileMembershipPricing
          plans={plans}
          features={features}
          dependencyNotice={dependencyNotice}
        />

        <div className="hidden lg:block">
          <RevealBlock className="relative mx-auto mb-10 max-w-3xl rounded-[6px] bg-background/90 px-6 py-5 text-center backdrop-blur-[2px]">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              <EnomotiaText text={subtitle} />
            </p>
          </RevealBlock>

          <PricingTable plans={plans} dependencyNotice={dependencyNotice} defaultPlan="super-fan" />
        </div>
      </div>
    </section>
  );
}
