"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const QUICK_SUMMARY_ROWS = [
  { tier: "Fan", price: "Free", rule: "Public community polls only" },
  { tier: "Super Fan", price: "₹300 / yr", rule: "Private governance secret ballot" },
  { tier: "Member", price: "₹15,000 × 2", rule: "Ballot + repeat-cycle election" },
  { tier: "Super Member", price: "₹50,000 / yr", rule: "Ballot + immediate election" },
];

export function JoinFaqSection() {
  const { faqs } = JOIN_MEMBERSHIP_DATA;
  const prefersReducedMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState(() => (faqs[0]?.id ? [faqs[0].id] : []));

  const allExpanded = openIds.length === faqs.length;

  const toggleItem = (id) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleAll = () => {
    setOpenIds(allExpanded ? [] : faqs.map((faq) => faq.id));
  };

  return (
    <section id="membership-faqs" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-14">
        {/* Left Sticky Governance Anchor & At-a-Glance Summary */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <RevealBlock>
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              MEMBERSHIP GOVERNANCE FAQ
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
              Plain Answers on Access, Voting &amp; Billing.
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              Key supporter questions on free Fan access, ₹300 Super Fan ballot rights, Member
              repeat-cycle election rules, and zero pre-gateway charging.
            </p>

            <div className="mt-8 rounded-[6px] bg-secondary p-6 text-on-primary">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  GOVERNANCE RULEBOOK SUMMARY
                </p>
                <span className="rounded-[6px] bg-primary px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                  Provisional Draft
                </span>
              </div>

              <dl className="mt-4 space-y-2.5">
                {QUICK_SUMMARY_ROWS.map((row) => (
                  <div
                    key={row.tier}
                    className="grid grid-cols-[minmax(5.5rem,auto)_1fr_auto] items-center gap-3 rounded-[6px] bg-background/10 px-3.5 py-2.5"
                  >
                    <dt className="font-subheading text-xs font-extrabold text-on-primary">
                      {row.tier}
                    </dt>
                    <dd className="font-body text-xs text-on-primary/80">{row.rule}</dd>
                    <dd className="font-sports text-sm tracking-wide text-accent tabular-nums">
                      {row.price}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="#membership"
                  className="inline-flex items-center gap-1.5 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-accent transition-opacity hover:opacity-85 focus:outline-none"
                >
                  <span>Compare All Tiers</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>

                <a
                  href="#join-registration"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none"
                >
                  <span>Register Intent</span>
                </a>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Right Interactive Editorial Accordion */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-text">
              {faqs.length} Supporter Policy Clarifications
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="cursor-pointer rounded-[6px] bg-section px-3.5 py-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-surface focus:outline-none focus-visible:outline-2 focus-visible:outline-primary"
            >
              {allExpanded ? "Collapse All" : "Expand All"}
            </button>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openIds.includes(faq.id);
              const panelId = `faq-panel-${faq.id}`;
              const triggerId = `faq-trigger-${faq.id}`;

              return (
                <RevealBlock key={faq.id} delay={index * 0.04}>
                  <article
                    className={cn(
                      "rounded-[6px] transition-all duration-200",
                      isOpen
                        ? "bg-surface shadow-[0_14px_34px_rgba(34,30,30,0.08)]"
                        : "bg-section hover:bg-surface/75",
                    )}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(faq.id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-7"
                    >
                      <div className="flex items-start gap-4 sm:gap-5">
                        <span
                          className={cn(
                            "mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] font-sports text-xl leading-none tracking-wider transition-colors",
                            isOpen ? "bg-primary text-on-primary" : "bg-background text-primary",
                          )}
                        >
                          {faq.number}
                        </span>

                        <div>
                          <span className="inline-block rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                            {faq.topic}
                          </span>
                          <h3 className="mt-2.5 font-subheading text-lg font-extrabold leading-snug text-heading sm:text-xl">
                            {faq.question}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={cn(
                          "mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] transition-transform duration-200",
                          isOpen
                            ? "rotate-180 bg-primary text-on-primary"
                            : "bg-background text-primary",
                        )}
                        aria-hidden="true"
                      >
                        <ChevronDown size={16} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7 sm:pl-[5.75rem]">
                            <p className="rounded-[6px] bg-background p-4 font-body text-sm leading-relaxed text-heading/90 sm:p-5 sm:text-base">
                              <EnomotiaText text={faq.answer} />
                            </p>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
