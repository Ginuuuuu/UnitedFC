import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function StatsSection() {
  return (
    <section
      aria-labelledby="club-pathway-heading"
      className="relative w-full bg-transparent px-[var(--section-padding-x)] py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Centered Editorial Heading */}
        <h2
          id="club-pathway-heading"
          className="text-center font-heading text-3xl font-extrabold tracking-tight text-heading sm:text-4xl lg:text-[2.65rem]"
        >
          A pathway built from trials to the badge
        </h2>

        {/* Wide Compact-Height Corporate Two-Column Feature Card */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border-0 bg-section lg:grid-cols-2">
          {/* Left Content Column */}
          <div className="flex flex-col justify-center p-5 sm:p-10 lg:p-12">
            <h3 className="font-heading text-2xl font-extrabold leading-tight tracking-tight text-heading sm:text-[1.75rem]">
              Take every player from open trials to first-team action
            </h3>

            <p className="mt-4 font-body text-sm leading-relaxed text-text">
              United Thamizhagam FC operates a transparent 150-player Chennai trial intake, merit
              evaluation dossiers, and bi-weekly 11-a-side DIVUP5 qualifying fixtures across our
              squad.
            </p>

            <p className="mt-3.5 font-body text-sm leading-relaxed text-text">
              Players earn minutes through performance, disciplinary records stay logged openly, and
              supporters follow every step toward League competition without shortcuts.
            </p>

            <Link
              href="/join"
              className="group mt-6 inline-flex min-h-[44px] w-fit items-center gap-1.5 py-2 font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span>Join the pathway</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Right Full-Bleed Visual Panel */}
          <div className="relative min-h-[260px] w-full sm:min-h-[340px] lg:min-h-[390px]">
            <Image
              src="/images/about-team.jpg"
              alt="United Thamizhagam FC players aligned before kickoff"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
