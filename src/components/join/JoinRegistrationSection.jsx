"use client";

import { CheckCircle2, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { cn } from "@/lib/utils";

export function JoinRegistrationSection() {
  const { plans } = JOIN_MEMBERSHIP_DATA;
  const [selectedLevel, setSelectedLevel] = useState("super-fan");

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

  const handleQuickTierPick = (plan) => {
    setSelectedLevel(plan.level);
    const priceSummary =
      plan.priceDisplay === "Free" ? "Free" : `${plan.priceDisplay} ${plan.intervalDisplay}`;

    window.dispatchEvent(
      new CustomEvent("unitedfc:select-membership", {
        detail: {
          level: plan.level,
          name: plan.name,
          priceLabel: priceSummary,
        },
      }),
    );
  };

  return (
    <section id="join-registration" className="scroll-mt-24 bg-surface py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-14">
        <RevealBlock className="lg:col-span-5">
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
            PRE-LAUNCH SIGN-UP UI
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
            Register Tier Interest Without Online Checkout.
          </h2>
          <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
            Real payment collection requires registered entity onboarding, club banking, and a
            verified merchant payment gateway — all in progress directly by the club. Record your
            selected tier intent cleanly here so onboarding switches on seamlessly once gateway
            activation completes.
          </p>

          {/* Interactive Tier Intent Quick Switcher */}
          <div className="mt-7 rounded-[6px] bg-primary p-5 text-on-primary sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                ACTIVE TIER SELECTION
              </p>
              <span className="inline-flex items-center gap-1.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                <CheckCircle2 size={13} className="text-accent" aria-hidden="true" />
                <span>{activePlan.name}</span>
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Quick select membership tier before submitting"
              className="mt-4 grid grid-cols-2 gap-2"
            >
              {plans.map((plan) => {
                const isSelected = plan.level === activePlan.level;
                return (
                  <button
                    key={plan.level}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleQuickTierPick(plan)}
                    className={cn(
                      "cursor-pointer rounded-[6px] px-3 py-2 text-left transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-accent",
                      isSelected
                        ? "bg-background text-heading"
                        : "bg-secondary/65 text-on-primary hover:bg-secondary",
                    )}
                  >
                    <p
                      className={cn(
                        "font-subheading text-xs font-extrabold",
                        isSelected ? "text-primary" : "text-on-primary",
                      )}
                    >
                      {plan.shortName}
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 font-body text-[11px]",
                        isSelected ? "text-text" : "text-accent",
                      )}
                    >
                      {plan.priceDisplay}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3.5 rounded-[6px] bg-background p-5 shadow-[0_10px_28px_rgba(34,30,30,0.06)]">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                ZERO PRE-GATEWAY BILLING
              </p>
              <p className="mt-1.5 font-body text-xs leading-relaxed text-heading/85 sm:text-sm">
                No card details, UPI mandates, or advance deposits are collected here. Submitting
                simply reserves your tier preference with the club membership desk.
              </p>
            </div>
          </div>
        </RevealBlock>

        <div className="lg:col-span-7">
          <RevealBlock delay={0.08}>
            <div className="rounded-[6px] bg-background p-4 shadow-[0_12px_36px_rgba(34,30,30,0.07)] sm:p-6">
              <ContactForm defaultTrack="Membership" />
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
