"use client";

import { Check, Clock, Star } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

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

  const mobileY = useTransform(scrollProgress, [0, 0.3, 0.72, 1], [36 + index * 6, 0, 0, -14]);
  const mobileScale = useTransform(scrollProgress, [0, 0.3, 0.72, 1], [0.95, 1, 1, 0.97]);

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
        };

  return (
    <motion.article
      onClick={() => onSelect(plan)}
      style={motionStyle}
      className={cn(
        "relative flex h-full cursor-pointer flex-col rounded-[6px] bg-background p-6 text-center transition-shadow duration-300 will-change-[transform,opacity]",
        isPopular || isSelected
          ? "z-20 shadow-[0_24px_56px_rgba(102,20,42,0.18)]"
          : "z-0 shadow-[0_12px_32px_rgba(34,30,30,0.08)] hover:z-10 hover:shadow-[0_18px_40px_rgba(34,30,30,0.12)]",
      )}
    >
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

        <div className="mt-5 flex items-baseline justify-center gap-x-1.5">
          <span className="font-sports text-5xl leading-none tracking-tight text-heading tabular-nums">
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
              "inline-flex w-full cursor-pointer items-center justify-center rounded-[6px] px-5 py-3 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              isPopular || isSelected
                ? "bg-primary text-on-primary hover:opacity-90"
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
  };

  return (
    <div className={cn("w-full", containerClassName, className)} {...props}>
      {/* Centered Cycle View Switch */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-background/95 px-5 py-2.5 shadow-[0_8px_24px_rgba(34,30,30,0.16)] backdrop-blur-[2px]">
          <span
            className={cn(
              "font-subheading text-xs font-bold uppercase tracking-[0.14em] transition-colors",
              !showAnnualView ? "text-heading" : "text-text/75",
            )}
          >
            Installment Cycle
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={showAnnualView}
            aria-label="Toggle between installment cycle and annual total pricing view"
            onClick={() => setShowAnnualView((prev) => !prev)}
            className={cn(
              "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              showAnnualView ? "bg-primary" : "bg-surface",
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 rounded-full transition-transform duration-200",
                showAnnualView ? "translate-x-6 bg-on-primary" : "translate-x-1 bg-primary",
              )}
            />
          </button>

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
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-[6px] bg-background p-5 text-heading shadow-[0_10px_28px_rgba(34,30,30,0.06)] sm:flex-row sm:items-center sm:p-6">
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
  const { id, eyebrow, title, subtitle, dependencyNotice, plans } = JOIN_MEMBERSHIP_DATA;

  return (
    <section
      id={id}
      className="relative overflow-hidden scroll-mt-24 bg-secondary py-24 text-on-primary md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[min(100%,860px)] select-none"
        aria-hidden="true"
      >
        <Image
          src="/images/join-lineup-bg.jpg"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-[50%_46%] opacity-48"
        />
        <div className="absolute inset-0 bg-linear-to-b from-secondary/88 via-primary/35 to-secondary" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        <RevealBlock className="relative mx-auto mb-10 max-w-3xl rounded-[6px] bg-secondary/70 px-6 py-5 text-center backdrop-blur-[2px]">
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-accent">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight tracking-tight text-on-primary sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-on-primary/85 sm:text-base">
            <EnomotiaText text={subtitle} inverted />
          </p>
        </RevealBlock>

        <PricingTable plans={plans} dependencyNotice={dependencyNotice} defaultPlan="super-fan" />
      </div>
    </section>
  );
}
