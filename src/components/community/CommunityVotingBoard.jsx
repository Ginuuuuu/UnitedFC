"use client";

import { Check } from "lucide-react";
import { useSyncExternalStore } from "react";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { getEditorialTheme } from "@/constants/editorialPalette";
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

function parseVotesSnapshot(rawSnapshot) {
  try {
    const parsed = JSON.parse(rawSnapshot);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed;
    }
    return {};
  } catch {
    return {};
  }
}

export function CommunityVotingBoard() {
  const { publicSection } = COMMUNITY_VOTING_DATA;
  const rawVotes = useSyncExternalStore(
    subscribeToVotes,
    getClientVotesSnapshot,
    getServerVotesSnapshot,
  );

  const selectedVotes = parseVotesSnapshot(rawVotes);
  const votedPollCount = publicSection.polls.filter((poll) =>
    Boolean(selectedVotes[poll.id]),
  ).length;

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
    <section className="bg-[#DED9D3] py-20 md:py-28">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#7A1725]">
              {publicSection.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
              {publicSection.title}
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-5 lg:col-start-8">
            <p className="font-body text-sm leading-relaxed text-text sm:text-base">
              {publicSection.subtitle}
            </p>
            <p className="inline-flex items-center rounded-[6px] bg-[#E8D6C5] px-3.5 py-2 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-[#350008] tabular-nums">
              {votedPollCount} of {publicSection.polls.length} Open Polls Voted
            </p>
          </div>
        </RevealBlock>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {publicSection.polls.map((poll, pollIdx) => {
            const pollTheme = getEditorialTheme(pollIdx);
            const userChoice = selectedVotes[poll.id] ?? null;
            const totalVotes = poll.options.reduce(
              (sum, opt) => sum + opt.votes + (userChoice === opt.id ? 1 : 0),
              0,
            );

            return (
              <RevealBlock key={poll.id} delay={pollIdx * 0.05} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-[6px] bg-background p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className={cn(
                          "font-subheading text-[11px] font-bold uppercase tracking-[0.18em]",
                          pollTheme.accentText,
                        )}
                      >
                        {poll.topic}
                      </p>
                      <span
                        className={cn(
                          "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                          userChoice ? pollTheme.badge : pollTheme.softBadge,
                        )}
                      >
                        {userChoice ? "Voted" : poll.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-subheading text-2xl font-extrabold leading-snug text-heading sm:text-[1.7rem]">
                      {poll.question}
                    </h3>

                    {poll.context ? (
                      <p className="mt-2 font-body text-sm leading-relaxed text-text">
                        {poll.context}
                      </p>
                    ) : null}

                    <div className="mt-7 space-y-3">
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
                            className={cn(
                              "group relative flex w-full cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[6px] p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:py-4",
                              isChosen
                                ? pollTheme.mediumBg
                                : cn(pollTheme.softBg, pollTheme.softBgHover),
                            )}
                          >
                            <span
                              aria-hidden="true"
                              style={{ width: `${pct}%` }}
                              className={cn(
                                "pointer-events-none absolute inset-y-0 left-0 transition-all duration-500 ease-out",
                                pollTheme.barFill,
                              )}
                            />

                            <div className="relative z-10 flex min-w-0 flex-1 items-start gap-3.5">
                              <span
                                className={cn(
                                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] font-sports text-base leading-none tracking-wider transition-colors",
                                  isChosen
                                    ? pollTheme.solidBg
                                    : cn("bg-background", pollTheme.accentText),
                                )}
                              >
                                {isChosen ? (
                                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                                ) : (
                                  String(optIdx + 1).padStart(2, "0")
                                )}
                              </span>

                              <div className="min-w-0 flex-1">
                                <span
                                  className={cn(
                                    "block font-subheading text-base font-bold leading-snug transition-colors sm:text-lg",
                                    isChosen ? pollTheme.deepText : "text-heading",
                                  )}
                                >
                                  {option.label}
                                </span>

                                <div className="mt-1.5 flex flex-wrap items-center gap-2 font-body text-xs text-text">
                                  <span className="tabular-nums">{count} supporter votes</span>
                                  {isChosen ? (
                                    <span
                                      className={cn(
                                        "inline-flex items-center rounded-[6px] px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                                        pollTheme.badge,
                                      )}
                                    >
                                      Your Vote
                                    </span>
                                  ) : null}
                                </div>
                              </div>
                            </div>

                            <span
                              className={cn(
                                "relative z-10 shrink-0 pl-2 text-right font-sports text-3xl leading-none tracking-wide tabular-nums transition-colors sm:text-4xl",
                                isChosen ? pollTheme.accentText : "text-heading/65",
                              )}
                            >
                              {pct}%
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 pt-1 font-body text-xs text-text">
                    <span>
                      {userChoice
                        ? "Tap another option anytime to switch your tally."
                        : "Tap any option card to record your live vote."}
                    </span>
                    <span className="font-subheading font-semibold uppercase tracking-[0.12em] text-heading/85 tabular-nums">
                      {totalVotes} total votes
                    </span>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
