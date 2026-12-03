"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { CONTACT_DATA } from "@/data/clubPages";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState(CONTACT_DATA.tracks[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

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
      <div className="bg-surface p-8 sm:p-10">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-heading">
          <Check size={18} aria-hidden="true" />
        </div>
        <p className="mt-5 font-body text-xs font-bold uppercase tracking-[0.2em] text-accent">
          DISPATCH LOGGED
        </p>
        <h3 className="mt-2 font-heading text-2xl font-bold text-heading sm:text-3xl">
          Received, {name.trim()}. Respect.
        </h3>
        <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
          Your <span className="text-heading">{track}</span> note has been queued for our Chennai
          front-office desk ({email.trim()}). Expect a direct human reply within 24–48 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.16em] text-heading transition-opacity hover:opacity-90 focus:outline-none"
        >
          Send Another Note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6 bg-section p-8 sm:p-10">
      <div>
        <label
          htmlFor="contact-track"
          className="block font-body text-xs font-bold uppercase tracking-[0.18em] text-accent"
        >
          Inquiry Track
        </label>
        <select
          id="contact-track"
          value={track}
          onChange={(event) => setTrack(event.target.value)}
          className="mt-2 w-full bg-surface px-4 py-3.5 font-body text-sm text-heading focus:outline-none"
        >
          {CONTACT_DATA.tracks.map((option) => (
            <option key={option} value={option} className="bg-surface text-heading">
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-body text-xs font-bold uppercase tracking-[0.18em] text-accent"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Full Name"
            className="mt-2 w-full bg-surface px-4 py-3.5 font-body text-sm text-heading placeholder:text-text/60 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-body text-xs font-bold uppercase tracking-[0.18em] text-accent"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@domain.com"
            className="mt-2 w-full bg-surface px-4 py-3.5 font-body text-sm text-heading placeholder:text-text/60 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-body text-xs font-bold uppercase tracking-[0.18em] text-accent"
        >
          Details
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell us your position, volunteer track, fixture dates, or partnership brief..."
          className="mt-2 w-full resize-none bg-surface px-4 py-3.5 font-body text-sm text-heading placeholder:text-text/60 focus:outline-none"
        />
      </div>

      {error ? (
        <p role="alert" className="font-body text-xs font-semibold text-accent">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-heading transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
      >
        <span>Submit to Club Desk</span>
        <ArrowRight size={15} className="text-accent" aria-hidden="true" />
      </button>
    </form>
  );
}
