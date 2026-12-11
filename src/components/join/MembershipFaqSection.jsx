"use client";

import { ArrowLeft, ArrowRight, Award, ShieldCheck, Sparkles, Users, Vote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const FAQ_THEMES = {
  "free-fan-access": {
    icon: Users,
    accentPill: "₹0 Forever • Open Entry",
    softSurface: "bg-[#E6F4F1] hover:bg-[#D7EEE9]",
    activeSurface: "bg-[#0F766E] text-[#FFFFFF] shadow-[0_20px_48px_rgba(15,118,110,0.28)]",
    dossierSurface: "bg-[#0B4F4A] text-[#FFFFFF] shadow-[0_24px_56px_rgba(11,79,74,0.28)]",
    numberInactive: "bg-[#0F766E] text-[#FFFFFF]",
    numberActive: "bg-[#FFFFFF] text-[#0F766E]",
    topicInactive: "bg-[#FFFFFF] text-[#0F766E]",
    topicActive: "bg-[#FFFFFF]/15 text-[#CCFBF1]",
    questionInactive: "text-[#0F2F2C]",
    subpanelBg: "bg-[#FFFFFF]/10",
    subpanelLabel: "text-[#99F6E4]",
    ctaClass: "bg-[#FFFFFF] text-[#0B4F4A] hover:bg-[#CCFBF1]",
    dotColor: "bg-[#0F766E]",
    highlights: [
      { label: "Cost & Commitment", value: "Free Forever • ₹0 Fees" },
      { label: "Routine Polls", value: "Crest, Name & Kit Ideas" },
      { label: "Ballot & Elections", value: "Starts at Super Fan" },
    ],
  },
  "super-fan-ballot-rights": {
    icon: Vote,
    accentPill: "₹300/yr • Verified Ballot",
    softSurface: "bg-[#FEF3C7] hover:bg-[#FDE68A]",
    activeSurface: "bg-[#B45309] text-[#FFFFFF] shadow-[0_20px_48px_rgba(180,83,9,0.28)]",
    dossierSurface: "bg-[#78350F] text-[#FFFFFF] shadow-[0_24px_56px_rgba(120,53,15,0.28)]",
    numberInactive: "bg-[#B45309] text-[#FFFFFF]",
    numberActive: "bg-[#FFFFFF] text-[#B45309]",
    topicInactive: "bg-[#FFFFFF] text-[#92400E]",
    topicActive: "bg-[#FFFFFF]/15 text-[#FDE68A]",
    questionInactive: "text-[#451A03]",
    subpanelBg: "bg-[#FFFFFF]/10",
    subpanelLabel: "text-[#FCD34D]",
    ctaClass: "bg-[#FFFFFF] text-[#78350F] hover:bg-[#FEF3C7]",
    dotColor: "bg-[#D97706]",
    highlights: [
      { label: "Annual Tier Dues", value: "₹300 Billed Annually" },
      { label: "Governance Access", value: "Private Secret Ballot" },
      { label: "Candidacy Rule", value: "Member & Super Member" },
    ],
  },
  "member-repeat-cycle-rules": {
    icon: Award,
    accentPill: "Repeat Cycle vs Immediate",
    softSurface: "bg-[#E0E7FF] hover:bg-[#C7D2FE]",
    activeSurface: "bg-[#3730A3] text-[#FFFFFF] shadow-[0_20px_48px_rgba(55,48,163,0.28)]",
    dossierSurface: "bg-[#1E1B4B] text-[#FFFFFF] shadow-[0_24px_56px_rgba(30,27,75,0.3)]",
    numberInactive: "bg-[#3730A3] text-[#FFFFFF]",
    numberActive: "bg-[#FFFFFF] text-[#3730A3]",
    topicInactive: "bg-[#FFFFFF] text-[#3730A3]",
    topicActive: "bg-[#FFFFFF]/15 text-[#C7D2FE]",
    questionInactive: "text-[#1E1B4B]",
    subpanelBg: "bg-[#FFFFFF]/10",
    subpanelLabel: "text-[#A5B4FC]",
    ctaClass: "bg-[#FFFFFF] text-[#1E1B4B] hover:bg-[#E0E7FF]",
    dotColor: "bg-[#4338CA]",
    highlights: [
      { label: "Member Tier", value: "₹15,000 × 2 • Repeat Cycle" },
      { label: "Super Member", value: "₹50,000/yr • Immediate" },
      { label: "Secret Ballot", value: "Active Right Away" },
    ],
  },
  "zero-pre-gateway-charging": {
    icon: ShieldCheck,
    accentPill: "Checkout Off • ₹0 Charged",
    softSurface: "bg-[#FCE7F3] hover:bg-[#FBCFE8]",
    activeSurface: "bg-[#9D174D] text-[#FFFFFF] shadow-[0_20px_48px_rgba(157,23,77,0.28)]",
    dossierSurface: "bg-[#66142A] text-[#FFFFFF] shadow-[0_24px_56px_rgba(102,20,42,0.3)]",
    numberInactive: "bg-[#9D174D] text-[#FFFFFF]",
    numberActive: "bg-[#FFFFFF] text-[#9D174D]",
    topicInactive: "bg-[#FFFFFF] text-[#9D174D]",
    topicActive: "bg-[#FFFFFF]/15 text-[#FBCFE8]",
    questionInactive: "text-[#500724]",
    subpanelBg: "bg-[#FFFFFF]/10",
    subpanelLabel: "text-[#F9A8D4]",
    ctaClass: "bg-[#FFFFFF] text-[#66142A] hover:bg-[#FCE7F3]",
    dotColor: "bg-[#BE185D]",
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
  const activeTheme = FAQ_THEMES[activeFaq.id] ?? FAQ_THEMES["free-fan-access"];
  const ActiveIcon = activeTheme.icon;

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
    <section
      id="membership-faqs"
      className="relative overflow-hidden scroll-mt-24 bg-[#F8FAFC] py-20 md:py-28"
    >
      {/* Subtle Multi-Hue Ambient Aura Backdrops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#99F6E4]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-96 w-96 rounded-full bg-[#C7D2FE]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-16 h-72 w-72 rounded-full bg-[#FDE68A]/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Editorial Header */}
        <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-[#FFFFFF] px-4 py-1.5 shadow-[0_6px_20px_rgba(15,23,42,0.06)]">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#0F766E]" />
                <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                <span className="h-2 w-2 rounded-full bg-[#3730A3]" />
                <span className="h-2 w-2 rounded-full bg-[#9D174D]" />
              </span>
              <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.2em] text-[#1E293B]">
                MEMBERSHIP GOVERNANCE FAQ
              </span>
            </div>

            <h2 className="mt-4 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-[#0F172A] sm:text-5xl">
              Plain Answers on Access, Voting &amp; Billing.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-body text-sm leading-relaxed text-[#475569] sm:text-base">
              Select any color-coded supporter question below to inspect Fan entry access, ₹300
              Super Fan ballot rights, Member repeat-cycle election eligibility, and zero
              pre-gateway billing rules.
            </p>
          </div>
        </RevealBlock>

        {/* Interactive Split Spotlight Architecture */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Vibrant Color-Coded Question Selector Stack */}
          <div
            role="tablist"
            aria-label="Membership governance frequently asked questions"
            className="flex flex-col justify-between gap-3.5 lg:col-span-5"
          >
            {faqs.map((faq, index) => {
              const isSelected = index === activeIndex;
              const theme = FAQ_THEMES[faq.id] ?? FAQ_THEMES["free-fan-access"];
              const Icon = theme.icon;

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
                    "group flex w-full cursor-pointer items-start justify-between gap-4 rounded-[6px] p-5 text-left transition-all duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]",
                    isSelected ? theme.activeSurface : theme.softSurface,
                  )}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={cn(
                        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] font-sports text-xl leading-none tracking-wider transition-colors",
                        isSelected ? theme.numberActive : theme.numberInactive,
                      )}
                    >
                      {faq.number}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "rounded-[6px] px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                            isSelected ? theme.topicActive : theme.topicInactive,
                          )}
                        >
                          {faq.topic}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "mt-2 font-subheading text-base font-extrabold leading-snug sm:text-lg",
                          isSelected ? "text-[#FFFFFF]" : theme.questionInactive,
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
                        ? "scale-110 text-[#FFFFFF]"
                        : "opacity-60 group-hover:scale-105 group-hover:opacity-100",
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Chromatic Answer Spotlight Stage */}
          <div className="flex flex-col lg:col-span-7">
            <div
              id={`faq-stage-${activeFaq.id}`}
              role="tabpanel"
              aria-labelledby={`faq-tab-${activeFaq.id}`}
              className={cn(
                "flex h-full flex-col justify-between rounded-[6px] p-7 transition-colors duration-300 sm:p-9",
                activeTheme.dossierSurface,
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
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-[#FFFFFF]/15 text-[#FFFFFF]">
                          <ActiveIcon size={18} aria-hidden="true" />
                        </span>
                        <span className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-[#FFFFFF]/85">
                          FAQ {activeFaq.number} &bull; {activeFaq.topic}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/15 px-3.5 py-1 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFFFFF]">
                        <Sparkles size={12} aria-hidden="true" />
                        <span>{activeTheme.accentPill}</span>
                      </span>
                    </div>

                    <h3 className="mt-6 font-heading text-2xl font-extrabold leading-tight text-[#FFFFFF] sm:text-3xl">
                      {activeFaq.question}
                    </h3>

                    <div className={cn("mt-6 rounded-[6px] p-5 sm:p-6", activeTheme.subpanelBg)}>
                      <p className="font-body text-sm leading-relaxed text-[#FFFFFF]/95 sm:text-base [&_a]:text-[#FFFFFF] [&_a]:underline [&_a]:decoration-[#FFFFFF]/70 [&_a]:underline-offset-4">
                        <EnomotiaText text={activeFaq.answer} />
                      </p>
                    </div>

                    {/* 3 Structured At-a-Glance Spec Pills */}
                    <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {activeTheme.highlights.map((item) => (
                        <div
                          key={item.label}
                          className={cn("rounded-[6px] p-3.5", activeTheme.subpanelBg)}
                        >
                          <dt
                            className={cn(
                              "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                              activeTheme.subpanelLabel,
                            )}
                          >
                            {item.label}
                          </dt>
                          <dd className="mt-1 font-subheading text-xs font-bold text-[#FFFFFF] sm:text-sm">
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
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/25 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FFFFFF]"
                      >
                        <ArrowLeft size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep(1)}
                        aria-label="Next FAQ"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF]/15 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/25 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FFFFFF]"
                      >
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>

                      <div className="ml-2 flex items-center gap-1.5" aria-hidden="true">
                        {faqs.map((item, idx) => (
                          <span
                            key={item.id}
                            className={cn(
                              "h-2 rounded-full transition-all duration-200",
                              idx === activeIndex ? "w-6 bg-[#FFFFFF]" : "w-2 bg-[#FFFFFF]/35",
                            )}
                          />
                        ))}
                      </div>
                    </div>

                    <a
                      href="#join-registration"
                      className={cn(
                        "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-[#FFFFFF]",
                        activeTheme.ctaClass,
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
