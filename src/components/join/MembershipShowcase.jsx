"use client";

import { ArrowRight, Check, Clock, Lock, ShieldCheck, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const CURRENCY_FORMATTER = new Intl.NumberFormat("en-IN");

function AnimatedPriceReadout({ amount, fallbackText }) {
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

    const durationMs = 380;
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

function getTierElectionReadout(level) {
  if (level === "super-member") {
    return "Immediate standing";
  }
  if (level === "member") {
    return "After repeat cycle";
  }
  return "Starts at Member";
}

function getTierBallotReadout(level) {
  return level === "fan" ? "Upgrade at ₹300+" : "Verified secret ballot";
}

export function MembershipShowcase() {
  const { id, eyebrow, title, subtitle, dependencyNotice, plans, features } = JOIN_MEMBERSHIP_DATA;
  const prefersReducedMotion = useReducedMotion();
  const [selectedLevel, setSelectedLevel] = useState("super-fan");
  const [showAnnualView, setShowAnnualView] = useState(false);

  const activePlan = plans.find((plan) => plan.level === selectedLevel) ?? plans[1] ?? plans[0];

  useEffect(() => {
    const handleSyncSelection = (event) => {
      if (event.detail?.level && plans.some((plan) => plan.level === event.detail.level)) {
        setSelectedLevel(event.detail.level);
      }
    };

    window.addEventListener("unitedfc:select-membership", handleSyncSelection);
    return () => window.removeEventListener("unitedfc:select-membership", handleSyncSelection);
  }, [plans]);

  const dispatchSelection = (plan, shouldScroll = false) => {
    setSelectedLevel(plan.level);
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

      if (shouldScroll) {
        const target =
          document.getElementById("join-registration") ??
          document.getElementById("contact-channels");
        target?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  };

  const activeAmount = showAnnualView ? activePlan.annualNumeric : activePlan.cycleNumeric;
  const activePeriod = showAnnualView ? activePlan.annualPeriod : activePlan.cyclePeriod;
  const activeBillingNote = showAnnualView
    ? activePlan.annualBillingNote
    : activePlan.cycleBillingNote;

  return (
    <section id={id} className="relative overflow-hidden scroll-mt-24 bg-surface py-20 md:py-28">
      {/* Palette-Matched Player Lineup Architectural Backdrop */}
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
          className="object-cover object-[50%_42%] opacity-52"
        />
        <div className="absolute inset-0 bg-linear-to-b from-surface/78 via-surface/32 to-surface" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Asymmetric Header + Billing Mode Controls */}
        <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="rounded-[6px] bg-surface/65 p-5 backdrop-blur-[2px] sm:p-6 lg:col-span-7">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-heading sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-heading/85 sm:text-base">
              <EnomotiaText text={subtitle} />
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <span className="inline-flex items-center gap-2 rounded-[6px] bg-secondary px-3.5 py-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>Provisional Draft &bull; Zero Pre-Gateway Fee</span>
            </span>

            {/* Clean Segmented Billing View Switch */}
            <div
              role="group"
              aria-label="Pricing billing view"
              className="inline-flex rounded-[6px] bg-background/95 p-1.5 shadow-[0_8px_24px_rgba(34,30,30,0.08)]"
            >
              <button
                type="button"
                aria-pressed={!showAnnualView}
                onClick={() => setShowAnnualView(false)}
                className={cn(
                  "cursor-pointer rounded-[6px] px-4 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-primary",
                  !showAnnualView ? "bg-primary text-on-primary" : "text-text hover:text-heading",
                )}
              >
                Installment Cycle
              </button>
              <button
                type="button"
                aria-pressed={showAnnualView}
                onClick={() => setShowAnnualView(true)}
                className={cn(
                  "cursor-pointer rounded-[6px] px-4 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-primary",
                  showAnnualView ? "bg-primary text-on-primary" : "text-text hover:text-heading",
                )}
              >
                Annual Total (Member 2&times;)
              </button>
            </div>
          </div>
        </RevealBlock>

        {/* Interactive Two-Column Tier Explorer */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Rail: 4 Interactive Tier Selector Cards */}
          <div
            role="radiogroup"
            aria-label="Choose provisional membership tier"
            className="flex flex-col justify-between gap-3 lg:col-span-5"
          >
            {plans.map((plan, index) => {
              const isSelected = plan.level === activePlan.level;
              const isPopular = Boolean(plan.popular);
              const rowAmount = showAnnualView ? plan.annualNumeric : plan.cycleNumeric;
              const rowPriceText =
                rowAmount === 0 ? plan.priceDisplay : `₹${CURRENCY_FORMATTER.format(rowAmount)}`;

              return (
                <button
                  key={plan.level}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => dispatchSelection(plan, false)}
                  className={cn(
                    "group relative flex w-full cursor-pointer items-center justify-between gap-4 rounded-[6px] p-5 text-left transition-all duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-6",
                    isSelected
                      ? "bg-primary text-on-primary shadow-[0_18px_40px_rgba(102,20,42,0.22)]"
                      : "bg-background/95 text-heading shadow-[0_6px_18px_rgba(34,30,30,0.06)] hover:bg-background",
                  )}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "font-sports text-sm tracking-wider",
                          isSelected ? "text-accent" : "text-primary",
                        )}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={cn(
                          "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                          isSelected ? "text-accent" : "text-text",
                        )}
                      >
                        {plan.tierLabel}
                      </span>
                      {isPopular ? (
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-[6px] px-2 py-0.5 font-subheading text-[9px] font-bold uppercase tracking-[0.14em]",
                            isSelected
                              ? "bg-background text-primary"
                              : "bg-primary text-on-primary",
                          )}
                        >
                          <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                          Popular
                        </span>
                      ) : null}
                    </div>

                    <h3
                      className={cn(
                        "mt-1.5 font-subheading text-xl font-extrabold tracking-tight sm:text-2xl",
                        isSelected ? "text-on-primary" : "text-heading",
                      )}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 font-body text-xs",
                        isSelected ? "text-on-primary/80" : "text-text",
                      )}
                    >
                      Rights: {plan.rightsSummary}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p
                      className={cn(
                        "font-sports text-2xl leading-none tracking-tight tabular-nums sm:text-3xl",
                        isSelected ? "text-on-primary" : "text-heading",
                      )}
                    >
                      {rowPriceText}
                    </p>
                    <p
                      className={cn(
                        "mt-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em]",
                        isSelected ? "text-accent" : "text-primary",
                      )}
                    >
                      {plan.level === "member" && !showAnnualView
                        ? "× 2 / year"
                        : plan.level === "fan"
                          ? "Forever"
                          : "Per year"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Expanded Active Tier Dossier */}
          <div className="flex flex-col rounded-[6px] bg-background p-6 shadow-[0_18px_48px_rgba(34,30,30,0.09)] sm:p-8 lg:col-span-7 lg:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePlan.level}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-subheading text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      {activePlan.tierLabel}
                    </span>
                    <span className="rounded-[6px] bg-surface px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      Rights: {activePlan.rightsSummary}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-heading text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
                      {activePlan.name}
                    </h3>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-sports text-5xl leading-none tracking-tight text-primary tabular-nums sm:text-6xl">
                        <AnimatedPriceReadout
                          amount={activeAmount}
                          fallbackText={activePlan.priceDisplay}
                        />
                      </span>
                      <span className="font-body text-sm font-semibold text-text">
                        {activePeriod}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    {activeBillingNote}
                  </p>

                  <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
                    {activePlan.summary}
                  </p>

                  {/* Structured 2x2 Governance Entitlement Summary */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-[6px] bg-section p-3.5">
                      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                        Public Polls &amp; Alerts
                      </p>
                      <p className="mt-1 font-body text-xs font-semibold text-heading">
                        Active on Club Entry
                      </p>
                    </div>
                    <div className="rounded-[6px] bg-section p-3.5">
                      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                        Private Ballot Access
                      </p>
                      <p className="mt-1 font-body text-xs font-semibold text-heading">
                        {getTierBallotReadout(activePlan.level)}
                      </p>
                    </div>
                    <div className="rounded-[6px] bg-section p-3.5">
                      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                        Election Candidacy
                      </p>
                      <p className="mt-1 font-body text-xs font-semibold text-heading">
                        {getTierElectionReadout(activePlan.level)}
                      </p>
                    </div>
                    <div className="rounded-[6px] bg-section p-3.5">
                      <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                        Online Billing Status
                      </p>
                      <p className="mt-1 font-body text-xs font-semibold text-heading">
                        ₹0 Due Now &bull; Intent Only
                      </p>
                    </div>
                  </div>

                  {/* Active Tier Feature Checklist */}
                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {(activePlan.featuresList ?? []).map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-primary"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="font-body text-xs leading-snug text-heading sm:text-[13px]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[6px] bg-section p-4 sm:p-5">
                  <div>
                    <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                      Pre-Launch Supporter Intent
                    </p>
                    <p className="mt-0.5 font-body text-xs text-text">
                      Pre-fills the Membership track below with no charge collected.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => dispatchSelection(activePlan, true)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>Register {activePlan.shortName}</span>
                    <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Full Rights Matrix Across All Four Tiers */}
        <RevealBlock delay={0.05} className="mt-8 rounded-[6px] bg-background p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                PROVISIONAL RIGHTS MATRIX
              </p>
              <h3 className="mt-1 font-subheading text-xl font-extrabold text-heading sm:text-2xl">
                Side-by-Side Tier Comparison
              </h3>
            </div>
            <p className="font-body text-xs text-text">
              Click any column header or row badge above to switch the active tier.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <div className="min-w-[640px] space-y-2">
              <div className="grid grid-cols-[minmax(14rem,1.8fr)_repeat(4,minmax(6.5rem,1fr))] items-center gap-3 px-4 py-2">
                <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text">
                  Supporter Right
                </span>
                {plans.map((plan) => {
                  const isActive = plan.level === activePlan.level;
                  return (
                    <button
                      key={plan.level}
                      type="button"
                      onClick={() => dispatchSelection(plan, false)}
                      className={cn(
                        "cursor-pointer rounded-[6px] px-2.5 py-1.5 text-center font-subheading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none",
                        isActive
                          ? "bg-primary text-on-primary"
                          : "bg-section text-heading hover:bg-surface",
                      )}
                    >
                      {plan.shortName}
                    </button>
                  );
                })}
              </div>

              {features.map((feature) => (
                <div
                  key={feature.name}
                  className="grid grid-cols-[minmax(14rem,1.8fr)_repeat(4,minmax(6.5rem,1fr))] items-center gap-3 rounded-[6px] bg-section px-4 py-3"
                >
                  <span className="font-body text-xs font-medium text-heading sm:text-sm">
                    {feature.name}
                  </span>
                  {plans.map((plan) => {
                    const included = feature.includedIn.includes(plan.level);
                    const isSelectedCol = plan.level === activePlan.level;
                    return (
                      <div
                        key={`${feature.name}-${plan.level}`}
                        className={cn(
                          "flex items-center justify-center rounded-[6px] py-1",
                          isSelectedCol ? "bg-surface/75" : "",
                        )}
                      >
                        {included ? (
                          <Check
                            size={16}
                            strokeWidth={2.5}
                            className="text-primary"
                            aria-label={`${plan.name}: Included`}
                          />
                        ) : (
                          <Lock
                            size={14}
                            className="text-text/45"
                            aria-label={`${plan.name}: Not included`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </RevealBlock>

        {/* Deferred Payment Dependency Banner */}
        {dependencyNotice ? (
          <RevealBlock
            delay={0.08}
            className="mt-6 flex flex-col justify-between gap-4 rounded-[6px] bg-secondary p-6 text-on-primary sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-primary text-accent">
                <Clock size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  {dependencyNotice.label}
                </p>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-on-primary/85 sm:text-sm">
                  {dependencyNotice.text}
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit shrink-0 items-center rounded-[6px] bg-primary px-3.5 py-2 font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-on-primary">
              Checkout Off &bull; Intent Only
            </span>
          </RevealBlock>
        ) : null}
      </div>
    </section>
  );
}
