import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants";

export const metadata = {
  title: "404 — Offside",
  description: "This page flagged offside on the United Thamizhagam FC pitch.",
};

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[100svh] items-center bg-background pt-[var(--navbar-height)]">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)] py-20">
        <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
          STATUS 404 • VAR CHECK COMPLETE
        </p>

        <h1 className="mt-4 font-heading text-[clamp(3.25rem,9vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight text-heading">
          WAY OFFSIDE.
        </h1>

        <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-text sm:text-lg">
          That URL ran miles ahead of the backline — no page exists here. Drop back into active play
          below.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
          >
            <span>Back to Home</span>
            <ArrowRight size={15} className="text-accent" aria-hidden="true" />
          </Link>

          <Link
            href={ROUTES.DIVUP}
            className="font-subheading text-sm font-bold uppercase tracking-[0.14em] text-primary transition-opacity hover:opacity-80 focus:outline-none"
          >
            View DIVUP →
          </Link>
        </div>
      </div>
    </main>
  );
}
