"use client";

import { ArrowRight, Check, Minus } from "lucide-react";
import * as React from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { CONTACT_DATA } from "@/data/clubPages";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function shouldShowCheck(feature, level) {
  if (Array.isArray(feature.includedIn)) {
    return feature.includedIn.includes(level);
  }
  return false;
}

export function PricingTable({
  features,
  plans,
  onPlanSelect,
  defaultPlan = "super-fan",
  className,
  containerClassName,
  buttonClassName,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedPlan, setSelectedPlan] = React.useState(defaultPlan);

  const activePlan = plans.find((plan) => plan.level === selectedPlan) ?? plans[0];

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan.level);
    onPlanSelect?.(plan.level, plan);
  };

  const handleGetStarted = () => {
    const priceSummary =
      activePlan.priceDisplay === "Free"
        ? "Free"
        : `${activePlan.priceDisplay} ${activePlan.intervalDisplay}`;

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("unitedfc:select-membership", {
          detail: {
            level: activePlan.level,
            name: activePlan.name,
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
      {/* Flowing 4-Tier Plan Strip — Zero Boxed Cards, Zero Lines */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.level;

          return (
            <button
              key={plan.level}
              type="button"
              onClick={() => handlePlanSelect(plan)}
              aria-pressed={isSelected}
              className={cn(
                "group relative flex cursor-pointer flex-col justify-between px-4 py-7 text-left transition-colors focus:outline-none lg:px-6",
                isSelected ? "bg-surface/65" : "bg-transparent hover:bg-surface/35",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                    {plan.tierLabel}
                  </span>
                  {plan.badge ? (
                    <span
                      className={cn(
                        "font-body text-[10px] font-bold uppercase tracking-[0.14em]",
                        plan.popular ? "text-primary" : "text-heading/75",
                      )}
                    >
                      {plan.badge}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-heading sm:text-[1.65rem]">
                  {plan.name}
                </h3>

                <div className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span className="font-sports text-4xl leading-none tracking-wide text-primary sm:text-5xl">
                    {plan.priceDisplay}
                  </span>
                  <span className="font-body text-xs font-medium text-text sm:text-sm">
                    {plan.intervalDisplay}
                  </span>
                </div>

                <p className="mt-3 font-body text-xs font-bold uppercase tracking-[0.14em] text-heading">
                  Rights: <span className="text-primary">{plan.rightsSummary}</span>
                </p>
              </div>

              <div className="mt-5">
                <p className="font-body text-xs leading-relaxed text-text sm:text-sm">
                  {plan.summary}
                </p>
                <p className="mt-3 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-heading/80">
                  {plan.billingNote}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Flowing Feature Comparison Matrix — Zero Outer Box, Zero Lines */}
      <div className="mt-10 overflow-x-auto">
        <div className="min-w-[680px]">
          <div className="grid grid-cols-[1.8fr_repeat(4,minmax(6rem,1fr))] items-center gap-4 pb-4">
            <div className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Provisional Rights &amp; Governance Access
            </div>
            {plans.map((plan) => {
              const isSelected = selectedPlan === plan.level;
              return (
                <button
                  key={plan.level}
                  type="button"
                  onClick={() => handlePlanSelect(plan)}
                  className={cn(
                    "cursor-pointer text-center font-heading text-xs font-extrabold uppercase tracking-[0.12em] transition-colors focus:outline-none sm:text-sm",
                    isSelected ? "text-primary" : "text-heading/75 hover:text-heading",
                  )}
                >
                  {plan.shortName}
                </button>
              );
            })}
          </div>

          {features.map((feature, rowIdx) => {
            const activeIncludes = shouldShowCheck(feature, selectedPlan);

            return (
              <div
                key={feature.name}
                className={cn(
                  "grid grid-cols-[1.8fr_repeat(4,minmax(6rem,1fr))] items-center gap-4 rounded-md px-3 transition-colors",
                  rowIdx % 2 === 0 ? "bg-section/40" : "bg-transparent",
                )}
              >
                <div
                  className={cn(
                    "py-4 pr-4 font-body text-sm transition-colors",
                    activeIncludes ? "font-medium text-heading" : "text-text",
                  )}
                >
                  {feature.name}
                </div>

                {plans.map((plan) => {
                  const included = shouldShowCheck(feature, plan.level);
                  const isSelectedCol = plan.level === selectedPlan;

                  return (
                    <div
                      key={plan.level}
                      className={cn(
                        "flex h-full items-center justify-center py-4 transition-colors",
                        isSelectedCol && "bg-surface/45",
                      )}
                    >
                      {included ? (
                        <Check
                          size={18}
                          strokeWidth={2.25}
                          aria-label={`${plan.name} includes ${feature.name}`}
                          className={cn(isSelectedCol ? "text-primary" : "text-heading/70")}
                        />
                      ) : (
                        <Minus
                          size={16}
                          aria-label={`${plan.name} does not include ${feature.name}`}
                          className="text-text/30"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Flowing Action Footer */}
      <div className="mt-10 flex flex-col items-start justify-between gap-6 pt-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Selected Provisional Tier
          </p>
          <p className="mt-1 font-heading text-xl font-extrabold text-heading sm:text-2xl">
            {activePlan.name}{" "}
            <span className="font-sports text-2xl tracking-wide text-primary">
              — {activePlan.priceDisplay}
            </span>{" "}
            <span className="font-body text-xs font-medium text-text sm:text-sm">
              {activePlan.intervalDisplay}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleGetStarted}
          className={cn(
            "inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none sm:w-auto sm:text-sm",
            buttonClassName,
          )}
        >
          <span>Register Intent for {activePlan.name}</span>
          <ArrowRight size={15} className="text-accent" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function MembershipPricingSection() {
  const { membership } = CONTACT_DATA;

  return (
    <section id={membership.id} className="scroll-mt-24 bg-background py-24 md:py-32">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
        <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {membership.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
              {membership.title}
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            <p className="font-body text-sm leading-relaxed text-text sm:text-base">
              {membership.subtitle}
            </p>
            <p className="font-body text-xs leading-relaxed text-heading/85">
              <span className="font-bold uppercase tracking-[0.14em] text-primary">
                {membership.dependencyNotice.label}:{" "}
              </span>
              {membership.dependencyNotice.text}
            </p>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.08}>
          <PricingTable
            features={membership.features}
            plans={membership.plans}
            defaultPlan="super-fan"
          />
        </RevealBlock>
      </div>
    </section>
  );
}
