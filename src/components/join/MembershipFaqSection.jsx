"use client";

import { ArrowLeft, ArrowRight, Award, ShieldCheck, Sparkles, Users, Vote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Strictly uses only the core United Thamizhagam FC palette tokens
 * (Warm Ivory bg-background, Warm Blush bg-section, Champagne bg-surface,
 * Deep Maroon bg-primary, Charcoal Ink bg-secondary / text-heading, Champagne Sand text-accent).
 */
const OLD_PALETTE_FAQ_CONFIG = {
  "free-fan-access": {
    icon: Users,
    accentPill: "₹0 Forever • Open Entry",
    dossierSurface: "bg-primary text-on-primary",
    subpanelBg: "bg-secondary/35",
    subpanelLabel: "text-accent",
    ctaClass: "bg-background text-primary hover:bg-section",
    highlights: [
      { label: "Cost & Commitment", value: "Free Forever • ₹0 Fees" },
      { label: "Routine Polls", value: "Crest, Name & Kit Ideas" },
      { label: "Ballot & Elections", value: "Starts at Super Fan" },
    ],
  },
  "super-fan-ballot-rights": {
    icon: Vote,
    accentPill: "₹300/yr • Verified Ballot",
    dossierSurface: "bg-secondary text-on-primary",
    subpanelBg: "bg-background/10",
    subpanelLabel: "text-accent",
    ctaClass: "bg-primary text-on-primary hover:opacity-90",
    highlights: [
      { label: "Annual Tier Dues", value: "₹300 Billed Annually" },
      { label: "Governance Access", value: "Private Secret Ballot" },
      { label: "Candidacy Rule", value: "Member & Super Member" },
    ],
  },
  "member-repeat-cycle-rules": {
    icon: Award,
    accentPill: "Repeat Cycle vs Immediate",
    dossierSurface: "bg-primary text-on-primary",
    subpanelBg: "bg-secondary/35",
    subpanelLabel: "text-accent",
    ctaClass: "bg-background text-primary hover:bg-section",
    highlights: [
      { label: "Member Tier", value: "₹15,000 × 2 • Repeat Cycle" },
      { label: "Super Member", value: "₹50,000/yr • Immediate" },
      { label: "Secret Ballot", value: "Active Right Away" },
    ],
  },
  "zero-pre-gateway-charging": {
    icon: ShieldCheck,
    accentPill: "Checkout Off • ₹0 Charged",
    dossierSurface: "bg-secondary text-on-primary",
    subpanelBg: "bg-background/10",
    subpanelLabel: "text-accent",
    ctaClass: "bg-primary text-on-primary hover:opacity-90",
    highlights: [
      { label: "Online Billing", value: "Switched Off Pre-Launch" },
      { label: "Dependencies", value: "Entity, Bank & Gateway" },
      { label: "Draft Status", value: "Pending ENOMOTIA Sign-Off" },
    ],
  },
};

export function MembershipFaqSection() {
  const { faqs } = JOIN_MEMBERSHIP_DATA;
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  const activeFaq = faqs[activeIndex] ?? faqs[0];
  const activeConfig =
    OLD_PALETTE_FAQ_CONFIG[activeFaq.id] ?? OLD_PALETTE_FAQ_CONFIG["free-fan-access"];
  const ActiveIcon = activeConfig.icon;

  const handleStep = (delta) => {
    setActiveIndex((prev) => (prev + delta + faqs.length) % faqs.length);
  };

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % faqs.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + faqs.length) % faqs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = faqs.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="membership-faqs" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Editorial Header */}
        <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-section px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                MEMBERSHIP GOVERNANCE FAQ
              </span>
            </div>

            <h2 className="mt-4 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-heading sm:text-5xl">
              Plain Answers on Access, Voting &amp; Billing.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-body text-sm leading-relaxed text-text sm:text-base">
              Select any supporter question below to inspect Fan entry access, ₹300 Super Fan ballot
              rights, Member repeat-cycle election eligibility, and zero pre-gateway billing rules.
            </p>
          </div>
        </RevealBlock>

        {/* Interactive Split Spotlight Architecture */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Old-Palette Interactive Question Selector Stack */}
          <div
            role="tablist"
            aria-label="Membership governance frequently asked questions"
            className="flex flex-col justify-between gap-3.5 lg:col-span-5"
          >
            {faqs.map((faq, index) => {
              const isSelected = index === activeIndex;
              const config =
                OLD_PALETTE_FAQ_CONFIG[faq.id] ?? OLD_PALETTE_FAQ_CONFIG["free-fan-access"];
              const Icon = config.icon;

              return (
                <button
                  key={faq.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`faq-tab-${faq.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`faq-stage-${faq.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    "group flex w-full cursor-pointer items-start justify-between gap-4 rounded-[6px] p-5 text-left transition-all duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    isSelected
                      ? "bg-primary text-on-primary shadow-[0_18px_42px_rgba(102,20,42,0.2)]"
                      : "bg-section text-heading hover:bg-surface",
                  )}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={cn(
                        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] font-sports text-xl leading-none tracking-wider transition-colors",
                        isSelected
                          ? "bg-background text-primary"
                          : "bg-surface text-primary group-hover:bg-background",
                      )}
                    >
                      {faq.number}
                    </span>

                    <div className="min-w-0">
                      <span
                        className={cn(
                          "inline-block rounded-[6px] px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                          isSelected
                            ? "bg-background/15 text-accent"
                            : "bg-background text-primary",
                        )}
                      >
                        {faq.topic}
                      </span>

                      <h3
                        className={cn(
                          "mt-2 font-subheading text-base font-extrabold leading-snug sm:text-lg",
                          isSelected ? "text-on-primary" : "text-heading",
                        )}
                      >
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <Icon
                    size={18}
                    aria-hidden="true"
                    className={cn(
                      "mt-1 shrink-0 transition-transform duration-200",
                      isSelected
                        ? "scale-110 text-accent"
                        : "text-primary/65 group-hover:scale-105 group-hover:text-primary",
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Editorial Answer Spotlight Card */}
          <div className="flex flex-col lg:col-span-7">
            <div
              id={`faq-stage-${activeFaq.id}`}
              role="tabpanel"
              aria-labelledby={`faq-tab-${activeFaq.id}`}
              className={cn(
                "flex h-full flex-col justify-between rounded-[6px] p-7 shadow-[0_22px_52px_rgba(34,30,30,0.16)] transition-colors duration-300 sm:p-9",
                activeConfig.dossierSurface,
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeFaq.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-background/15 text-accent">
                          <ActiveIcon size={18} aria-hidden="true" />
                        </span>
                        <span className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-accent">
                          FAQ {activeFaq.number} &bull; {activeFaq.topic}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-background/15 px-3.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary">
                        <Sparkles size={12} className="text-accent" aria-hidden="true" />
                        <span>{activeConfig.accentPill}</span>
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-2xl font-extrabold leading-tight text-on-primary sm:text-3xl">
                      {activeFaq.question}
                    </h3>

                    <div className={cn("mt-6 rounded-[6px] p-5 sm:p-6", activeConfig.subpanelBg)}>
                      <p className="font-body text-sm leading-relaxed text-on-primary/95 sm:text-base [&_a]:text-accent [&_a]:underline [&_a]:decoration-accent/80 [&_a]:underline-offset-4">
                        <EnomotiaText text={activeFaq.answer} />
                      </p>
                    </div>

                    {/* 3 Structured At-a-Glance Spec Pills */}
                    <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {activeConfig.highlights.map((item) => (
                        <div
                          key={item.label}
                          className={cn("rounded-[6px] p-3.5", activeConfig.subpanelBg)}
                        >
                          <dt
                            className={cn(
                              "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                              activeConfig.subpanelLabel,
                            )}
                          >
                            {item.label}
                          </dt>
                          <dd className="mt-1 font-subheading text-xs font-bold text-on-primary sm:text-sm">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Interactive Prev/Next Question Navigation & Action */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStep(-1)}
                        aria-label="Previous FAQ"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-background/15 text-on-primary transition-colors hover:bg-background/25 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        <ArrowLeft size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep(1)}
                        aria-label="Next FAQ"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-background/15 text-on-primary transition-colors hover:bg-background/25 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>

                      <div className="ml-2 flex items-center gap-1.5" aria-hidden="true">
                        {faqs.map((item, idx) => (
                          <span
                            key={item.id}
                            className={cn(
                              "h-2 rounded-full transition-all duration-200",
                              idx === activeIndex ? "w-6 bg-accent" : "w-2 bg-on-primary/35",
                            )}
                          />
                        ))}
                      </div>
                    </div>

                    <a
                      href="#join-registration"
                      className={cn(
                        "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-accent",
                        activeConfig.ctaClass,
                      )}
                    >
                      <span>Register Tier Intent</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
