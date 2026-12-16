"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { COMMUNITY_VOTING_DATA } from "@/data/community";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "utfc-public-poll-votes-v1";
const VOTE_EVENT = "utfc:poll-vote-updated";

const MOBILE_POLL_LABELS = {
  "kit-accent-direction": "Kit Trim",
  "crest-story-spot": "Programme",
  "matchday-supporter-chant": "Terrace Chant",
  "grassroots-open-day": "Open Day",
};

function parseVotesSnapshot(rawSnapshot) {
  if (!rawSnapshot) return {};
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
  const polls = publicSection.polls;
  const prefersReducedMotion = useReducedMotion();

  const [activePollIdx, setActivePollIdx] = useState(0);
  const [selectedVotes, setSelectedVotes] = useState({});
  const [justVotedPollId, setJustVotedPollId] = useState(null);
  const votesRef = useRef({});
  const tabRefs = useRef([]);
  const mobileTabRefs = useRef([]);
  const spotlightRef = useRef(null);
  const feedbackTimerRef = useRef(null);

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const stored = parseVotesSnapshot(window.localStorage.getItem(STORAGE_KEY));
        votesRef.current = stored;
        setSelectedVotes(stored);
      } catch {
        // Storage blocked: preserve existing in-memory votesRef.current
        setSelectedVotes({ ...votesRef.current });
      }
    };

    syncFromStorage();
    window.addEventListener("storage", syncFromStorage);
    window.addEventListener(VOTE_EVENT, syncFromStorage);

    return () => {
      window.removeEventListener("storage", syncFromStorage);
      window.removeEventListener(VOTE_EVENT, syncFromStorage);
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const castPublicVote = useCallback((pollId, optionId) => {
    const next = { ...votesRef.current, [pollId]: optionId };
    votesRef.current = next;
    setSelectedVotes(next);
    setJustVotedPollId(pollId);

    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setJustVotedPollId((curr) => (curr === pollId ? null : curr));
    }, 2200);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(VOTE_EVENT));
    } catch {
      // Storage blocked: in-memory state + ref already updated
    }
  }, []);

  if (!polls || polls.length === 0) return null;

  const activePoll = polls[activePollIdx] ?? polls[0];
  const votedPollCount = polls.filter((poll) => Boolean(selectedVotes[poll.id])).length;
  const progressPct = Math.round((votedPollCount / polls.length) * 100);

  const userChoice = selectedVotes[activePoll.id] ?? null;
  const totalVotes = activePoll.options.reduce(
    (sum, opt) => sum + opt.votes + (userChoice === opt.id ? 1 : 0),
    0,
  );

  const handleTabKeyDown = (event, idx) => {
    let next = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (idx + 1) % polls.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (idx - 1 + polls.length) % polls.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = polls.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    setActivePollIdx(next);
    tabRefs.current[next]?.focus();
  };

  const handleStepPoll = (delta) => {
    setActivePollIdx((prev) => (prev + delta + polls.length) % polls.length);
  };

  const handleMobileTabKeyDown = (event, idx) => {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (idx + 1) % polls.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (idx - 1 + polls.length) % polls.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = polls.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    setActivePollIdx(next);
    mobileTabRefs.current[next]?.focus();
  };

  const handleSelectPoll = (idx) => {
    setActivePollIdx(idx);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        spotlightRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <section className="bg-section py-12 text-heading lg:py-28">
      <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
        {/* Mobile Layout (< lg) */}
        <div className="lg:hidden">
          {/* Compact Mobile Header */}
          <div>
            <p className="font-accent text-xl italic tracking-tight text-focus-ring">
              / Public Voting
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-extrabold leading-[1.06] tracking-tight">
              <span className="text-heading">Open Community </span>
              <span className="text-focus-ring">Suggestions.</span>
            </h2>
            <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
              <EnomotiaText text={publicSection.subtitle} />
            </p>
          </div>

          {/* Floating Ballot Progress Card */}
          <div className="mt-5 rounded-2xl bg-background p-4 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                  Your Ballot Progress
                </p>
                <p className="mt-0.5 font-heading text-2xl font-extrabold tracking-tight text-heading tabular-nums">
                  {String(votedPollCount).padStart(2, "0")}{" "}
                  <span className="text-focus-ring">/ {String(polls.length).padStart(2, "0")}</span>
                </p>
              </div>
              <span className="inline-flex items-center rounded-full bg-section px-3 py-1.5 font-subheading text-[11px] font-bold uppercase tracking-[0.12em] text-maroon tabular-nums">
                {progressPct}% Done
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface">
              <motion.div
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full rounded-full bg-maroon"
              />
            </div>
          </div>

          {/* Sleek 2x2 Poll Switcher Pills */}
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between px-0.5">
              <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Select Poll
              </span>
              <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-muted tabular-nums">
                {String(activePollIdx + 1).padStart(2, "0")} of{" "}
                {String(polls.length).padStart(2, "0")}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Open community suggestion polls"
              aria-orientation="horizontal"
              className="grid grid-cols-2 gap-2"
            >
              {polls.map((poll, idx) => {
                const isSelected = idx === activePollIdx;
                const hasVoted = Boolean(selectedVotes[poll.id]);
                const stepNum = String(idx + 1).padStart(2, "0");
                const shortLabel = MOBILE_POLL_LABELS[poll.id] ?? poll.topic.split(" ")[0];

                return (
                  <button
                    key={poll.id}
                    ref={(node) => {
                      mobileTabRefs.current[idx] = node;
                    }}
                    id={`mobile-poll-tab-${poll.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`mobile-poll-panel-${poll.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActivePollIdx(idx)}
                    onKeyDown={(event) => handleMobileTabKeyDown(event, idx)}
                    className={cn(
                      "flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                      isSelected
                        ? "bg-maroon text-on-primary shadow-sm"
                        : "bg-background text-heading shadow-[0_6px_20px_rgba(34, 30, 30,0.04)] hover:bg-background/90",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={cn(
                          "font-sports text-lg leading-none tracking-wide tabular-nums",
                          isSelected ? "text-on-primary" : "text-maroon",
                        )}
                      >
                        {stepNum}
                      </span>
                      <span className="truncate font-subheading text-xs font-bold leading-tight">
                        {shortLabel}
                      </span>
                    </span>

                    {hasVoted ? (
                      <span
                        aria-label="Voted"
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          isSelected
                            ? "bg-on-primary/20 text-on-primary"
                            : "bg-maroon/10 text-maroon",
                        )}
                      >
                        <Check size={11} strokeWidth={2.75} aria-hidden="true" />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full",
                          isSelected ? "bg-on-primary/50" : "bg-divider",
                        )}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Floating Ballot Card */}
          <div className="mt-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePoll.id}
                id={`mobile-poll-panel-${activePoll.id}`}
                role="tabpanel"
                aria-labelledby={`mobile-poll-tab-${activePoll.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl bg-background p-4 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-focus-ring">
                    {String(activePollIdx + 1).padStart(2, "0")} · {activePoll.topic}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.12em]",
                      userChoice ? "bg-maroon/10 text-maroon" : "bg-section text-muted",
                    )}
                  >
                    {justVotedPollId === activePoll.id
                      ? "✓ Vote Saved"
                      : userChoice
                        ? "✓ Voted"
                        : "Open"}
                  </span>
                </div>

                <h3 className="mt-2.5 font-heading text-lg font-extrabold leading-snug text-heading">
                  <EnomotiaText text={activePoll.question} />
                </h3>

                {activePoll.context ? (
                  <p className="mt-1.5 font-body text-xs leading-relaxed text-text">
                    <EnomotiaText text={activePoll.context} />
                  </p>
                ) : null}

                {/* Compact Interactive Option Cards */}
                <div className="mt-4 space-y-2.5">
                  {activePoll.options.map((option, optIdx) => {
                    const isChosen = userChoice === option.id;
                    const count = option.votes + (isChosen ? 1 : 0);
                    const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => castPublicVote(activePoll.id, option.id)}
                        aria-pressed={isChosen}
                        className={cn(
                          "block min-h-[44px] w-full cursor-pointer rounded-xl p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                          isChosen
                            ? "bg-section ring-1 ring-maroon/35"
                            : "bg-subtle hover:bg-section/80",
                        )}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex min-w-0 flex-1 items-start gap-2.5">
                            <span
                              className={cn(
                                "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-sports text-sm leading-none tracking-wider transition-colors",
                                isChosen
                                  ? "bg-maroon text-on-primary"
                                  : "bg-background text-heading/75",
                              )}
                            >
                              {isChosen ? (
                                <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                              ) : (
                                String(optIdx + 1).padStart(2, "0")
                              )}
                            </span>
                            <span
                              className={cn(
                                "block font-subheading text-[13px] font-bold leading-snug",
                                isChosen ? "text-heading" : "text-heading/90",
                              )}
                            >
                              <EnomotiaText text={option.label} />
                            </span>
                          </div>

                          <span
                            className={cn(
                              "shrink-0 font-sports text-xl leading-none tracking-wide tabular-nums",
                              isChosen ? "text-maroon" : "text-heading/60",
                            )}
                          >
                            {pct}%
                          </span>
                        </div>

                        <div className="mt-2.5">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                            <motion.div
                              initial={false}
                              animate={{ width: `${pct}%` }}
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.45,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={cn(
                                "h-full rounded-full",
                                isChosen ? "bg-maroon" : "bg-maroon/45",
                              )}
                            />
                          </div>

                          <div className="mt-1.5 flex items-center justify-between gap-2 font-body text-[11px] text-text">
                            <span className="tabular-nums">{count} supporter votes</span>
                            {isChosen ? (
                              <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-maroon">
                                Your Choice
                              </span>
                            ) : null}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback & Poll Stepper Footer */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-divider/70 pt-3.5">
                  <div className="min-w-0">
                    <p
                      aria-live="polite"
                      className={cn(
                        "font-body text-xs leading-snug",
                        justVotedPollId === activePoll.id
                          ? "font-semibold text-maroon"
                          : "text-text",
                      )}
                    >
                      {justVotedPollId === activePoll.id
                        ? "Live tally updated!"
                        : userChoice
                          ? "Tap another option to switch."
                          : "Tap an option to vote."}
                    </p>
                    <p className="mt-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading/80 tabular-nums">
                      {totalVotes} total votes
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleStepPoll(-1)}
                      aria-label="Previous poll"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                    </button>
                    <span className="px-1 font-subheading text-[11px] font-bold uppercase tracking-[0.12em] text-focus-ring tabular-nums">
                      {String(activePollIdx + 1).padStart(2, "0")}/
                      {String(polls.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStepPoll(1)}
                      aria-label="Next poll"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-section text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Layout (lg+ untouched verbatim) */}
        <div className="hidden lg:block">
          {/* Top Editorial Console Header + Live Participation Counter */}
          <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
                / Public Voting
              </p>
              <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.25rem]">
                <span className="text-heading">Open Community </span>
                <span className="text-focus-ring">Suggestions.</span>
              </h2>
              <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
                <EnomotiaText text={publicSection.subtitle} />
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border-0 bg-gradient-to-b from-background/85 via-background/60 to-transparent p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                      Your Ballot Progress
                    </p>
                    <p className="mt-1 font-heading text-3xl font-extrabold tracking-tight text-heading tabular-nums sm:text-4xl">
                      {String(votedPollCount).padStart(2, "0")}{" "}
                      <span className="text-focus-ring">
                        / {String(polls.length).padStart(2, "0")}
                      </span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-heading text-2xl font-extrabold tracking-tight text-maroon tabular-nums sm:text-3xl">
                      100%
                    </p>
                    <p className="mt-0.5 font-body text-xs text-text">Open public tier</p>
                  </div>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                  <motion.div
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full rounded-full bg-maroon"
                  />
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Split Focus Voting Console */}
          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Poll Directory (01..04 Selector Tabs) */}
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                  Poll Directory
                </span>
                <span className="font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-muted tabular-nums">
                  {String(votedPollCount).padStart(2, "0")} /{" "}
                  {String(polls.length).padStart(2, "0")} Voted
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Open community suggestion polls"
                aria-orientation="vertical"
                className="space-y-2.5"
              >
                {polls.map((poll, idx) => {
                  const isSelected = idx === activePollIdx;
                  const hasVoted = Boolean(selectedVotes[poll.id]);
                  const stepNum = String(idx + 1).padStart(2, "0");

                  return (
                    <button
                      key={poll.id}
                      ref={(node) => {
                        tabRefs.current[idx] = node;
                      }}
                      id={`poll-tab-${poll.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`poll-panel-${poll.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => handleSelectPoll(idx)}
                      onKeyDown={(event) => handleTabKeyDown(event, idx)}
                      className={cn(
                        "group relative flex w-full cursor-pointer items-start gap-3 rounded-xl border-0 px-3.5 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:gap-4 sm:px-5 sm:py-4",
                        isSelected
                          ? "bg-background text-heading"
                          : "bg-background/40 text-heading hover:bg-background/75",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-y-3 left-0 w-[3px] rounded-full transition-colors",
                          isSelected ? "bg-maroon" : "bg-transparent group-hover:bg-divider",
                        )}
                      />

                      <span
                        className={cn(
                          "mt-0.5 font-sports text-2xl leading-none tracking-wide tabular-nums transition-colors",
                          isSelected ? "text-maroon" : "text-focus-ring/70 group-hover:text-maroon",
                        )}
                      >
                        {stepNum}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.12em] text-focus-ring sm:tracking-[0.18em]">
                            {poll.topic}
                          </span>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em]",
                              hasVoted ? "bg-maroon/10 text-maroon" : "bg-section text-muted",
                            )}
                          >
                            {hasVoted ? "✓ Voted" : "Open"}
                          </span>
                        </div>

                        <p
                          className={cn(
                            "mt-1.5 font-heading text-base font-extrabold leading-snug transition-colors",
                            isSelected
                              ? "text-heading"
                              : "text-heading/80 group-hover:text-heading",
                          )}
                        >
                          <EnomotiaText text={poll.question} />
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Active Ballot Spotlight */}
            <div
              ref={spotlightRef}
              className="scroll-mt-[calc(var(--navbar-height)+1rem)] lg:col-span-7"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePoll.id}
                  id={`poll-panel-${activePoll.id}`}
                  role="tabpanel"
                  aria-labelledby={`poll-tab-${activePoll.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="scroll-mt-[calc(var(--navbar-height)+1rem)] rounded-2xl border-0 bg-gradient-to-b from-background via-background/90 to-transparent p-4 pb-6 shadow-none sm:p-9 sm:pb-12"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-focus-ring">
                      {String(activePollIdx + 1).padStart(2, "0")} · {activePoll.topic}
                    </p>
                    <span
                      className={cn(
                        "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                        userChoice ? "text-maroon" : "text-muted",
                      )}
                    >
                      {userChoice ? "✓ Vote Recorded" : activePoll.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-snug text-heading sm:text-[1.75rem]">
                    <EnomotiaText text={activePoll.question} />
                  </h3>

                  {activePoll.context ? (
                    <p className="mt-2 font-body text-sm leading-relaxed text-text">
                      <EnomotiaText text={activePoll.context} />
                    </p>
                  ) : null}

                  {/* Live Voting Options With Animated Maroon Share Bars */}
                  <div className="mt-7 space-y-3">
                    {activePoll.options.map((option, optIdx) => {
                      const isChosen = userChoice === option.id;
                      const count = option.votes + (isChosen ? 1 : 0);
                      const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => castPublicVote(activePoll.id, option.id)}
                          aria-pressed={isChosen}
                          className={cn(
                            "group block w-full cursor-pointer rounded-xl border-0 p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:px-5 sm:py-4",
                            isChosen
                              ? "bg-section text-heading"
                              : "bg-subtle hover:bg-section/80 text-heading",
                          )}
                        >
                          <div className="flex items-start justify-between gap-2.5 sm:gap-4">
                            <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3.5">
                              <span
                                className={cn(
                                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-sports text-base leading-none tracking-wider transition-colors",
                                  isChosen
                                    ? "bg-maroon text-on-primary"
                                    : "bg-background text-heading/75 group-hover:text-maroon",
                                )}
                              >
                                {isChosen ? (
                                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                                ) : (
                                  String(optIdx + 1).padStart(2, "0")
                                )}
                              </span>

                              <span
                                className={cn(
                                  "block font-subheading text-base font-bold leading-snug transition-colors sm:text-[1.0625rem]",
                                  isChosen
                                    ? "text-heading"
                                    : "text-heading/90 group-hover:text-maroon",
                                )}
                              >
                                <EnomotiaText text={option.label} />
                              </span>
                            </div>

                            <span
                              className={cn(
                                "shrink-0 pl-2 text-right font-sports text-2xl leading-none tracking-wide tabular-nums transition-colors sm:text-3xl",
                                isChosen
                                  ? "text-maroon"
                                  : "text-heading/55 group-hover:text-maroon",
                              )}
                            >
                              {pct}%
                            </span>
                          </div>

                          {/* Animated Maroon Share Bar */}
                          <div className="mt-3.5 pl-0 sm:pl-10">
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                              <motion.div
                                initial={false}
                                animate={{ width: `${pct}%` }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.5,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className={cn(
                                  "h-full rounded-full transition-colors",
                                  isChosen ? "bg-maroon" : "bg-maroon/45 group-hover:bg-maroon/75",
                                )}
                              />
                            </div>

                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-body text-xs text-text">
                              <span className="tabular-nums">{count} supporter votes</span>
                              {isChosen ? (
                                <span className="inline-flex items-center rounded-md bg-maroon/10 px-2 py-0.5 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-maroon">
                                  Your Vote
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Spotlight Footer & Quick Navigation */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-5">
                    <div>
                      <p className="font-body text-xs text-text">
                        {userChoice
                          ? "Tap another option anytime to switch your tally."
                          : "Tap any option above to record your live vote."}
                      </p>
                      <p className="mt-0.5 font-subheading text-[11px] font-bold uppercase tracking-[0.14em] text-heading/85 tabular-nums">
                        {totalVotes} total votes
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStepPoll(-1)}
                        aria-label="Previous poll"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-section text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                      >
                        <ArrowLeft size={15} aria-hidden="true" />
                      </button>
                      <span className="px-2 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-focus-ring tabular-nums">
                        {String(activePollIdx + 1).padStart(2, "0")} /{" "}
                        {String(polls.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleStepPoll(1)}
                        aria-label="Next poll"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-section text-heading transition-colors hover:bg-maroon hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                      >
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    </div>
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
