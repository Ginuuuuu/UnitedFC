"use client";

import { ArrowLeft, ArrowRight, Award, ChevronDown, ShieldCheck, Users, Vote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const FAQ_SPECS = {
  "free-fan-access": {
    icon: Users,
    accentPill: "₹0 Forever • Open Entry",
    highlights: [
      { label: "Cost & Commitment", value: "Free Forever • ₹0 Fees" },
      { label: "Routine Polls", value: "Crest, Name & Kit Ideas" },
      { label: "Ballot & Elections", value: "Starts at Super Fan" },
    ],
  },
  "super-fan-ballot-rights": {
    icon: Vote,
    accentPill: "₹300/yr • Verified Ballot",
    highlights: [
      { label: "Annual Tier Dues", value: "₹300 Billed Annually" },
      { label: "Governance Access", value: "Private Secret Ballot" },
      { label: "Candidacy Rule", value: "Member & Super Member" },
    ],
  },
  "member-repeat-cycle-rules": {
    icon: Award,
    accentPill: "Repeat Cycle vs Immediate",
    highlights: [
      { label: "Member Tier", value: "₹15,000 × 2 • Repeat Cycle" },
      { label: "Super Member", value: "₹50,000/yr • Immediate" },
      { label: "Secret Ballot", value: "Active Right Away" },
    ],
  },
  "zero-pre-gateway-charging": {
    icon: ShieldCheck,
    accentPill: "Checkout Off • ₹0 Charged",
    highlights: [
      { label: "Online Billing", value: "Switched Off Pre-Launch" },
      { label: "Dependencies", value: "Entity, Bank & Gateway" },
      { label: "Draft Status", value: "Pending Club Entity Sign-Off" },
    ],
  },
};

export function MembershipFaqSection() {
  const { faqs } = JOIN_MEMBERSHIP_DATA;
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState(0);
  const tabRefs = useRef([]);
  const panelRef = useRef(null);

  const activeFaq = faqs[activeIndex] ?? faqs[0];
  const activeConfig = FAQ_SPECS[activeFaq.id] ?? FAQ_SPECS["free-fan-access"];
  const ActiveIcon = activeConfig.icon;

  const handleSelectTab = (index) => {
    setActiveIndex(index);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      panelRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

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

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="membership-faqs" className="scroll-mt-24 bg-background py-14 lg:py-28">
      {/* Compact Mobile Accordion FAQ Cards (< lg) */}
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:hidden">
        <p className="font-accent text-lg italic tracking-tight text-focus-ring">
          / Membership Governance FAQ
        </p>
        <h2 className="mt-1.5 font-heading text-[1.75rem] font-extrabold leading-[1.08] tracking-tight">
          <span className="text-heading">Plain Answers on Access, </span>
          <span className="text-focus-ring">Voting &amp; Billing.</span>
        </h2>

        <div className="mt-5 space-y-2.5">
          {faqs.map((faq, index) => {
            const isOpen = index === mobileOpenIndex;
            const spec = FAQ_SPECS[faq.id] ?? FAQ_SPECS["free-fan-access"];
            const SpecIcon = spec.icon;

            return (
              <div
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-all duration-200",
                  isOpen
                    ? "border-divider/80 bg-gradient-to-b from-section via-section/45 to-background shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]"
                    : "border-divider/55 bg-background shadow-[0_6px_18px_rgba(34, 30, 30,0.03)]",
                )}
              >
                <button
                  type="button"
                  id={`mobile-faq-trigger-${faq.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`mobile-faq-content-${faq.id}`}
                  onClick={() => setMobileOpenIndex((prev) => (prev === index ? -1 : index))}
                  className="flex min-h-[52px] w-full cursor-pointer items-start gap-3 px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring"
                >
                  <span
                    className={cn(
                      "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors",
                      isOpen ? "bg-primary text-on-primary" : "bg-section text-focus-ring",
                    )}
                  >
                    <SpecIcon size={14} aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-focus-ring">
                        {faq.number} • {faq.topic}
                      </span>
                    </div>
                    <h3 className="mt-1 font-heading text-sm font-extrabold leading-snug text-heading">
                      {faq.question}
                    </h3>
                  </div>

                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={cn(
                      "mt-1 shrink-0 text-text transition-transform duration-200",
                      isOpen && "rotate-180 text-heading",
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`mobile-faq-content-${faq.id}`}
                      role="region"
                      aria-labelledby={`mobile-faq-trigger-${faq.id}`}
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-divider/60 px-4 pt-3 pb-4">
                        <p className="font-body text-xs leading-relaxed text-text [&_a]:font-semibold [&_a]:text-heading [&_a]:underline [&_a]:decoration-divider [&_a]:underline-offset-4">
                          <EnomotiaText text={faq.answer} />
                        </p>

                        <dl className="mt-3 divide-y divide-divider/60 rounded-xl bg-background/90 px-3 py-1">
                          {spec.highlights.map((item) => (
                            <div
                              key={item.label}
                              className="flex items-baseline justify-between gap-3 py-2"
                            >
                              <dt className="font-subheading text-[9.5px] font-bold uppercase tracking-[0.1em] text-text">
                                {item.label}
                              </dt>
                              <dd className="text-right font-subheading text-[11px] font-bold text-heading">
                                {item.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-5">
          <a
            href="#join-registration"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-focus-ring"
          >
            <span>Register Tier Intent</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Desktop Split Layout (lg+) — Unchanged */}
      <div className="mx-auto hidden w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)] lg:block">
        {/* Top Corporate Editorial Header */}
        <RevealBlock className="grid grid-cols-1 items-end gap-8 border-b border-divider pb-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
              / Membership Governance FAQ
            </p>
            <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              <span className="text-heading">Plain Answers on Access, </span>
              <span className="text-focus-ring">Voting &amp; Billing.</span>
            </h2>
          </div>

          <p className="font-body text-sm leading-relaxed text-text sm:text-base lg:col-span-5">
            Select any supporter question below to inspect Fan entry access, ₹300 Super Fan ballot
            rights, Member repeat-cycle election eligibility, and zero pre-gateway billing rules.
          </p>
        </RevealBlock>

        {/* Corporate Split: Left Hairline Selector Index + Right Executive Answer Dossier */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Hairline Question Index */}
          <div
            role="tablist"
            aria-label="Membership governance frequently asked questions"
            className="divide-y divide-divider border-b border-divider lg:col-span-5"
          >
            {faqs.map((faq, index) => {
              const isSelected = index === activeIndex;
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
                  onClick={() => handleSelectTab(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className="group flex w-full cursor-pointer items-start gap-4 py-5 text-left transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <div className="mt-1 flex items-center gap-2.5 shrink-0">
                    <span
                      className={cn(
                        "font-subheading text-xs font-bold tabular-nums transition-colors",
                        isSelected ? "text-focus-ring" : "text-muted group-hover:text-maroon",
                      )}
                    >
                      {faq.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-px transition-all duration-300",
                        isSelected
                          ? "w-6 bg-focus-ring"
                          : "w-3 bg-divider group-hover:w-5 group-hover:bg-maroon",
                      )}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                        isSelected ? "text-focus-ring" : "text-muted",
                      )}
                    >
                      {faq.topic}
                    </p>
                    <h3
                      className={cn(
                        "mt-1 font-heading text-base font-extrabold leading-snug transition-colors sm:text-lg",
                        isSelected ? "text-heading" : "text-text/75 group-hover:text-maroon",
                      )}
                    >
                      {faq.question}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Clean Corporate Answer Dossier */}
          <div className="lg:col-span-7">
            <div
              ref={panelRef}
              id={`faq-stage-${activeFaq.id}`}
              role="tabpanel"
              aria-labelledby={`faq-tab-${activeFaq.id}`}
              className="scroll-mt-24 rounded-2xl border-0 bg-gradient-to-b from-section via-section/90 to-transparent p-6 shadow-none sm:p-9"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeFaq.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-divider pb-4">
                    <div className="flex items-center gap-2.5">
                      <ActiveIcon size={16} className="text-focus-ring" aria-hidden="true" />
                      <span className="font-subheading text-xs font-bold uppercase tracking-[0.16em] text-focus-ring">
                        FAQ {activeFaq.number} • {activeFaq.topic}
                      </span>
                    </div>

                    <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading">
                      {activeConfig.accentPill}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-2xl font-extrabold leading-snug text-heading sm:text-3xl">
                    {activeFaq.question}
                  </h3>

                  <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base [&_a]:font-semibold [&_a]:text-heading [&_a]:underline [&_a]:decoration-divider [&_a]:underline-offset-4 hover:[&_a]:text-maroon">
                    <EnomotiaText text={activeFaq.answer} />
                  </p>

                  {/* Hairline-Divided 3-Column Spec Summary */}
                  <dl className="mt-7 grid grid-cols-1 divide-y divide-divider border-t border-b border-divider sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {activeConfig.highlights.map((item) => (
                      <div key={item.label} className="py-3.5 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                        <dt className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-text">
                          {item.label}
                        </dt>
                        <dd className="mt-1 font-subheading text-xs font-bold text-heading sm:text-sm">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Controls Bar */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStep(-1)}
                        aria-label="Previous FAQ"
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-surface/75 text-heading shadow-none transition-colors hover:bg-primary-hover hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
                      >
                        <ArrowLeft size={15} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStep(1)}
                        aria-label="Next FAQ"
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-surface/75 text-heading shadow-none transition-colors hover:bg-primary-hover hover:text-on-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
                      >
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                      <span className="ml-2 font-subheading text-xs font-bold tabular-nums text-muted">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(faqs.length).padStart(2, "0")}
                      </span>
                    </div>

                    <a
                      href="#join-registration"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-focus-ring sm:w-auto"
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
