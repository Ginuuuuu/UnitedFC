"use client";

import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CONTACT_DATA } from "@/data/contact";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ContactForm({ defaultTrack = CONTACT_DATA.tracks[0] }) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState(defaultTrack);
  const [selectedMembership, setSelectedMembership] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeOptionIdx, setActiveOptionIdx] = useState(() =>
    Math.max(0, CONTACT_DATA.tracks.indexOf(defaultTrack)),
  );
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const nameInputRef = useRef(null);

  const activeDesk =
    CONTACT_DATA.desks.items.find((item) => item.routeValue === track) ??
    CONTACT_DATA.desks.items[0];

  useEffect(() => {
    const handleTrackSelect = (event) => {
      const nextTrack = event.detail?.track;
      if (!nextTrack) return;
      setSubmitted(false);
      setTrack(nextTrack);
    };

    const handleMembershipSelect = (event) => {
      const detail = event.detail;
      if (!detail?.name) return;

      setSubmitted(false);
      setTrack("Membership");
      window.dispatchEvent(
        new CustomEvent("unitedfc:track-changed", {
          detail: { track: "Membership" },
        }),
      );
      setSelectedMembership({
        name: detail.name,
        priceLabel: detail.priceLabel,
      });
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `I would like to register provisional interest for the ${detail.name} tier (${detail.priceLabel}).`,
      );

      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    };

    window.addEventListener("unitedfc:select-track", handleTrackSelect);
    window.addEventListener("unitedfc:select-membership", handleMembershipSelect);
    return () => {
      window.removeEventListener("unitedfc:select-track", handleTrackSelect);
      window.removeEventListener("unitedfc:select-membership", handleMembershipSelect);
    };
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return undefined;

    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        event.target instanceof Node &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setError("Drop at least a quick 10-character message so we know what you need.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border-0 shadow-none bg-gradient-to-b from-background via-background/95 to-background/60 p-6 sm:p-8">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-success text-on-primary">
          <Check size={18} aria-hidden="true" />
        </div>
        <p className="mt-5 font-subheading text-xs font-bold uppercase tracking-[0.2em] text-success">
          DISPATCH LOGGED
        </p>
        <h3 className="mt-2 font-heading text-2xl font-extrabold text-heading sm:text-3xl">
          Received, {name.trim()}.
        </h3>
        <p className="mt-3 max-w-xl break-words font-body text-sm leading-relaxed text-text sm:text-base">
          Your <span className="font-semibold text-heading">{track}</span>
          {selectedMembership && track === "Membership" ? (
            <span className="font-semibold text-maroon"> ({selectedMembership.name})</span>
          ) : null}{" "}
          dispatch is queued for{" "}
          <span className="break-all font-medium text-heading">{activeDesk?.email}</span> with reply
          contact <span className="break-all font-medium text-heading">{email.trim()}</span>.
        </p>

        {activeDesk ? (
          <dl className="mt-5 divide-y divide-divider border-t border-b border-divider text-xs">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="font-subheading font-bold uppercase tracking-[0.14em] text-text">
                Desk
              </dt>
              <dd className="break-words text-right font-semibold text-heading">
                {activeDesk.deskName}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="font-subheading font-bold uppercase tracking-[0.14em] text-text">
                Response Window
              </dt>
              <dd className="break-words text-right font-semibold text-heading">
                {activeDesk.sla}
              </dd>
            </div>
          </dl>
        ) : null}

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-7 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-focus-ring sm:w-auto"
        >
          Send Another Brief
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border-0 shadow-none bg-gradient-to-b from-background via-background/95 to-background/60 p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-divider pb-5">
        <div className="min-w-0">
          <p className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-heading">
            Direct Dispatch Brief
          </p>
          {activeDesk ? (
            <p className="mt-1 break-all font-body text-xs font-medium text-focus-ring sm:break-normal">
              {activeDesk.email}
            </p>
          ) : null}
        </div>
        <span className="rounded-full border border-divider bg-section px-3 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading">
          SLA • {activeDesk?.sla ?? "24–48 HRS"}
        </span>
      </div>

      <div className="mt-6 space-y-5">
        {/* Custom Corporate Track Selector */}
        <div ref={dropdownRef} className="relative">
          <label
            id="contact-track-label"
            htmlFor="contact-track"
            className="block font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text"
          >
            Inquiry Track
          </label>
          <button
            ref={triggerRef}
            type="button"
            id="contact-track"
            role="combobox"
            aria-labelledby="contact-track-label contact-track-value"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            aria-controls="contact-track-listbox"
            aria-activedescendant={
              dropdownOpen ? `contact-track-option-${activeOptionIdx}` : undefined
            }
            onClick={() => {
              setDropdownOpen((prev) => {
                const next = !prev;
                if (next) {
                  const currentIdx = CONTACT_DATA.tracks.indexOf(track);
                  setActiveOptionIdx(currentIdx >= 0 ? currentIdx : 0);
                }
                return next;
              });
            }}
            onKeyDown={(event) => {
              const tracks = CONTACT_DATA.tracks;
              if (event.key === "ArrowDown") {
                event.preventDefault();
                if (!dropdownOpen) {
                  const currentIdx = tracks.indexOf(track);
                  setActiveOptionIdx(currentIdx >= 0 ? currentIdx : 0);
                  setDropdownOpen(true);
                } else {
                  setActiveOptionIdx((prev) => (prev + 1) % tracks.length);
                }
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                if (!dropdownOpen) {
                  const currentIdx = tracks.indexOf(track);
                  setActiveOptionIdx(currentIdx >= 0 ? currentIdx : 0);
                  setDropdownOpen(true);
                } else {
                  setActiveOptionIdx((prev) => (prev - 1 + tracks.length) % tracks.length);
                }
              } else if (event.key === "Home" && dropdownOpen) {
                event.preventDefault();
                setActiveOptionIdx(0);
              } else if (event.key === "End" && dropdownOpen) {
                event.preventDefault();
                setActiveOptionIdx(tracks.length - 1);
              } else if ((event.key === "Enter" || event.key === " ") && dropdownOpen) {
                event.preventDefault();
                const chosen = tracks[activeOptionIdx];
                if (chosen) {
                  setTrack(chosen);
                  setDropdownOpen(false);
                  window.dispatchEvent(
                    new CustomEvent("unitedfc:track-changed", {
                      detail: { track: chosen },
                    }),
                  );
                }
              }
            }}
            className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-lg border border-divider bg-subtle px-4 py-3 text-left font-body text-base font-medium text-heading transition-colors hover:border-heading focus:border-heading focus:outline-none focus-visible:outline-2 focus-visible:outline-focus-ring sm:text-sm"
          >
            <span id="contact-track-value">{track}</span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 text-text transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {dropdownOpen ? (
              <motion.ul
                id="contact-track-listbox"
                role="listbox"
                aria-labelledby="contact-track-label"
                initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-lg border border-divider bg-background py-1 shadow-[0_16px_36px_rgba(34, 30, 30,0.12)]"
              >
                {CONTACT_DATA.tracks.map((option, idx) => {
                  const selected = option === track;
                  const isHighlighted = idx === activeOptionIdx;
                  const selectOption = () => {
                    setTrack(option);
                    setActiveOptionIdx(idx);
                    setDropdownOpen(false);
                    window.dispatchEvent(
                      new CustomEvent("unitedfc:track-changed", {
                        detail: { track: option },
                      }),
                    );
                    triggerRef.current?.focus();
                  };
                  return (
                    <li
                      key={option}
                      id={`contact-track-option-${idx}`}
                      role="option"
                      tabIndex={-1}
                      aria-selected={selected}
                      onMouseEnter={() => setActiveOptionIdx(idx)}
                      onClick={selectOption}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectOption();
                        }
                      }}
                      className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between px-4 py-3 text-left font-body text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring ${
                        selected || isHighlighted
                          ? "bg-section font-semibold text-heading"
                          : "text-text hover:bg-subtle hover:text-maroon"
                      }`}
                    >
                      <span>{option}</span>
                      {selected ? (
                        <Check size={14} className="shrink-0 text-maroon" aria-hidden="true" />
                      ) : null}
                    </li>
                  );
                })}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text"
            >
              Your Name
            </label>
            <input
              ref={nameInputRef}
              id="contact-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Full Name"
              className="mt-2 w-full rounded-lg border border-divider bg-subtle px-4 py-3 font-body text-base text-heading placeholder:text-muted transition-colors focus:border-heading focus:bg-background focus:outline-none sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@domain.com"
              className="mt-2 w-full rounded-lg border border-divider bg-subtle px-4 py-3 font-body text-base text-heading placeholder:text-muted transition-colors focus:border-heading focus:bg-background focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        {selectedMembership && track === "Membership" ? (
          <div className="flex items-center justify-between gap-4 rounded-lg border border-divider bg-section px-4 py-3">
            <div>
              <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-focus-ring">
                Selected Membership Tier
              </p>
              <p className="mt-0.5 font-body text-sm font-semibold text-heading">
                {selectedMembership.name} &mdash; {selectedMembership.priceLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedMembership(null)}
              className="min-h-[44px] shrink-0 cursor-pointer rounded-md px-3 py-2 font-subheading text-xs font-semibold uppercase tracking-[0.14em] text-text transition-colors hover:text-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-focus-ring"
            >
              Clear
            </button>
          </div>
        ) : null}

        <div>
          <label
            htmlFor="contact-message"
            className="block font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-text"
          >
            Brief Details
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Tell us your position, volunteer track, fixture dates, or partnership brief..."
            className="mt-2 w-full resize-none rounded-lg border border-divider bg-subtle px-4 py-3 font-body text-base text-heading placeholder:text-muted transition-colors focus:border-heading focus:bg-background focus:outline-none sm:text-sm"
          />
        </div>

        {error ? (
          <p role="alert" className="font-body text-xs font-semibold text-error">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-5">
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:w-auto"
          >
            <span>Submit Brief</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>

          <p className="font-body text-xs text-text">
            {activeDesk?.routingNote ?? "Routed directly to club front-office operations."}
          </p>
        </div>
      </div>
    </form>
  );
}
