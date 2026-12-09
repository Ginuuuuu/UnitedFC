"use client";

import { ArrowRight, Check, Lock } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { ROUTES } from "@/constants";
import { COMMUNITY_VOTING_DATA } from "@/data/community";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "utfc-public-poll-votes-v1";
const VOTE_EVENT = "utfc:poll-vote-updated";
const EMPTY_SNAPSHOT = "{}";

function subscribeToVotes(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(VOTE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(VOTE_EVENT, callback);
  };
}

function getClientVotesSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerVotesSnapshot() {
  return EMPTY_SNAPSHOT;
}

export function CommunityVotingBoard() {
  const { publicSection, privateSection } = COMMUNITY_VOTING_DATA;
  const rawVotes = useSyncExternalStore(
    subscribeToVotes,
    getClientVotesSnapshot,
    getServerVotesSnapshot,
  );

  let selectedVotes = {};
  try {
    selectedVotes = JSON.parse(rawVotes);
  } catch {
    selectedVotes = {};
  }

  const castPublicVote = (pollId, optionId) => {
    const next = { ...selectedVotes, [pollId]: optionId };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(VOTE_EVENT));
    } catch {
      // Ignore storage failures cleanly
    }
  };

  return (
    <>
      {/* Mode 1: Public Voting — Pure Interactive Typographic Tallies (Zero Option Boxes / Progress Lines) */}
      <section className="flex min-h-[90svh] items-center bg-section py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {publicSection.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                {publicSection.title}
              </h2>
            </div>

            <p className="font-body text-sm leading-relaxed text-text sm:text-base lg:col-span-5 lg:col-start-8">
              {publicSection.subtitle}
            </p>
          </RevealBlock>

          <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
            {publicSection.polls.map((poll, pollIdx) => {
              const userChoice = selectedVotes[poll.id] ?? null;
              const totalVotes = poll.options.reduce(
                (sum, opt) => sum + opt.votes + (userChoice === opt.id ? 1 : 0),
                0,
              );

              return (
                <RevealBlock key={poll.id} delay={pollIdx * 0.06}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                      {poll.topic}
                    </p>
                    <span className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-text">
                      {totalVotes} total votes • Tap to vote
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-snug text-heading sm:text-3xl">
                    {poll.question}
                  </h3>

                  <div className="mt-8 space-y-6">
                    {poll.options.map((option, optIdx) => {
                      const isChosen = userChoice === option.id;
                      const count = option.votes + (isChosen ? 1 : 0);
                      const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => castPublicVote(poll.id, option.id)}
                          aria-pressed={isChosen}
                          className="group flex w-full cursor-pointer items-baseline justify-between gap-6 py-1 text-left transition-opacity focus:outline-none"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-3">
                              <span
                                className={cn(
                                  "font-sports text-xl leading-none tracking-wider",
                                  isChosen
                                    ? "text-primary"
                                    : "text-text/60 group-hover:text-primary",
                                )}
                              >
                                {String(optIdx + 1).padStart(2, "0")}
                              </span>
                              <span
                                className={cn(
                                  "font-heading text-lg font-bold leading-snug transition-colors sm:text-xl",
                                  isChosen
                                    ? "text-primary"
                                    : "text-heading group-hover:text-primary",
                                )}
                              >
                                {option.label}
                              </span>
                            </div>

                            <div className="mt-1.5 flex items-center gap-3 pl-8 font-body text-xs text-text">
                              <span>{count} supporter votes</span>
                              {isChosen ? (
                                <span className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] text-primary">
                                  <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                                  Your Vote
                                </span>
                              ) : null}
                            </div>
                          </div>

                          <span
                            className={cn(
                              "shrink-0 font-sports text-4xl leading-none tracking-wide tabular-nums transition-colors sm:text-5xl",
                              isChosen
                                ? "text-primary"
                                : "text-heading/45 group-hover:text-primary",
                            )}
                          >
                            {pct}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mode 2: Private Voting (Secret Ballot Gated by Membership Tier) — Asymmetric 12-Col Open Layout */}
      <section className="bg-surface py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Sticky Explanation + Lock Status (Zero Box Wrapper) */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {privateSection.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
                {privateSection.title}
              </h2>
              <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
                {privateSection.subtitle}
              </p>

              <div className="mt-8 space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Lock size={15} aria-hidden="true" />
                  <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em]">
                    {privateSection.gateStatus.label}
                  </span>
                </div>
                <p className="font-body text-sm leading-relaxed text-heading/85">
                  {privateSection.gateStatus.detail}
                </p>
              </div>

              <div className="mt-10">
                <Link
                  href={ROUTES.JOIN}
                  className="inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-opacity hover:opacity-90"
                >
                  <span>Inspect Membership Tiers</span>
                  <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Open 2×2 Tier Eligibility Typography Grid (Zero Horizontal Bars / Card Boxes) */}
            <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {privateSection.eligibilityTiers.map((row) => (
                <div key={row.tier}>
                  <p className="font-sports text-4xl leading-none tracking-wide text-primary sm:text-5xl">
                    {row.cost}
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold text-heading">
                    {row.tier}
                  </h3>

                  <dl className="mt-4 space-y-3">
                    <div>
                      <dt className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                        Private Ballot
                      </dt>
                      <dd
                        className={cn(
                          "mt-0.5 font-body text-sm font-semibold",
                          row.eligible ? "text-primary" : "text-heading/75",
                        )}
                      >
                        {row.voteAccess}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-text">
                        Election Standing
                      </dt>
                      <dd className="mt-0.5 font-body text-sm leading-snug text-heading">
                        {row.electionAccess}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
