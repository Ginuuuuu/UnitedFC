"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants";

export default function ErrorPage({ error, reset }) {
  return (
    <main className="flex min-h-[100svh] items-center bg-background pt-[var(--navbar-height)]">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-20">
        <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
          SYSTEM STOPPAGE • MATCH PAUSED
        </p>

        <h1 className="mt-4 font-heading text-[clamp(3rem,8vw,6.75rem)] font-extrabold uppercase leading-[0.88] tracking-tight text-heading">
          BAD TACKLE IN THE CODE.
        </h1>

        <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-text sm:text-lg">
          Something crashed during render — low-key annoying, we know. Hit retry to reset play or
          head back to club home.
        </p>

        {error?.digest ? (
          <p className="mt-3 font-body text-xs uppercase tracking-[0.16em] text-text/75">
            Reference Code: {error.digest}
          </p>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
          >
            <RotateCcw size={15} className="text-accent" aria-hidden="true" />
            <span>Retry Play</span>
          </button>

          <Link
            href={ROUTES.HOME}
            className="font-subheading text-sm font-bold uppercase tracking-[0.14em] text-primary transition-opacity hover:opacity-80 focus:outline-none"
          >
            Return Home →
          </Link>
        </div>
      </div>
    </main>
  );
}
