import { ArrowRight, BarChart3, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { SQUAD_DATA } from "@/data/clubPages";
import styles from "./SquadEditorialSection.module.css";

function SquadMemberCard({ player, tilted = false, className = "" }) {
  return (
    <article
      className={`group relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-background ${
        tilted ? styles.tiltedCard : ""
      } ${className}`.trim()}
    >
      {/* Base Portrait — blurs and dims smoothly on hover */}
      <Image
        src={player.image}
        alt={`${player.name} — ${player.role}`}
        fill
        sizes="(max-width: 640px) 68vw, (max-width: 1024px) 44vw, 280px"
        className="object-cover object-top grayscale transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-[0.65] group-hover:blur-[5px]"
      />

      {/* Subtle bottom gradient for resting player name legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent transition-opacity duration-300 group-hover:opacity-60"
      />

      {/* Halftone stippled dot overlay visible on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(rgba(34, 30, 30, 0.55) 1px, rgba(251, 247, 246, 0.08) 1px)",
          backgroundSize: "4px 4px",
        }}
      />

      {/* Hover Overlay Content Layer matching Create Studio KPI card */}
      <div className="relative z-10 flex h-full flex-col justify-between p-4">
        {/* Top Row: //KPI left + Huge KPI Value & 2-line Caption right */}
        <div className="flex items-start justify-between gap-3">
          <p className="font-body text-[11px] font-medium uppercase tracking-[0.14em] text-on-primary/80 opacity-0 transition-all duration-300 group-hover:opacity-100">
            &#47;&#47;KPI
          </p>

          <div className="translate-y-1 text-right opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <p className="font-heading text-4xl font-bold leading-none tracking-tight text-on-primary sm:text-[2.6rem]">
              {player.kpiValue}
            </p>
            <p className="ml-auto mt-1.5 max-w-[9.5rem] font-body text-[11px] leading-[1.3] text-on-primary/85">
              {player.kpiLabel}
            </p>
          </div>
        </div>

        {/* Thin Vertical Hairline Rule on Right Edge */}
        <div
          aria-hidden="true"
          className="my-3 ml-auto mr-1 w-px flex-1 bg-on-primary/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Bottom Row: Player Name / Role / Links left + Bar Signal Icon right */}
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-heading text-base font-bold leading-snug text-on-primary">
              {player.name}
            </h3>
            <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:mt-0.5 group-hover:max-h-20 group-hover:opacity-100">
              <p className="truncate font-body text-xs text-on-primary/80">{player.role}</p>
              <div className="mt-2.5 flex items-center gap-3 text-on-primary/80">
                <Link
                  href="/contact"
                  aria-label={`Contact ${player.name}`}
                  className="transition-colors duration-200 hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
                <Link
                  href="/divup"
                  aria-label={`${player.name} X dispatch`}
                  className="inline-flex h-3.5 w-3.5 items-center justify-center transition-colors duration-200 hover:text-accent"
                >
                  <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </Link>
                <Link
                  href="/story"
                  aria-label={`${player.name} Instagram`}
                  className="inline-flex h-3.5 w-3.5 items-center justify-center transition-colors duration-200 hover:text-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 fill-none stroke-current"
                    strokeWidth="1.9"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
                  </svg>
                </Link>
                <Link
                  href="/squad"
                  aria-label={`${player.name} profile`}
                  className="font-heading text-[11px] font-bold leading-none transition-colors duration-200 hover:text-accent"
                >
                  in
                </Link>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="shrink-0 text-on-primary/85 opacity-0 transition-all duration-300 group-hover:opacity-100"
          >
            <BarChart3 className="h-4 w-4" strokeWidth={2} />
          </div>
        </div>
      </div>
    </article>
  );
}

function SquadMarqueeRow({ players, direction = "left" }) {
  const trackClass = direction === "right" ? styles.marqueeTrackRight : styles.marqueeTrackLeft;

  return (
    <div className={styles.marqueeWrap}>
      <div className={trackClass}>
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex shrink-0 items-stretch gap-5 pr-5 lg:gap-6 lg:pr-6">
            {players.map((player) => (
              <div
                key={`${copyIndex}-${player.number}`}
                className="w-[195px] shrink-0 sm:w-[225px] lg:w-[250px]"
              >
                <SquadMemberCard player={player} tilted={false} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SquadEditorialSection() {
  const { featured } = SQUAD_DATA;

  return (
    <section className="flex min-h-[100svh] items-center bg-section py-20 md:py-28">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
        {/* Top Split Headline & Note */}
        <RevealBlock className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-heading sm:text-4xl lg:text-[2.6rem]">
              {featured.headline}
            </h2>
          </div>

          <div className="border-l border-primary pl-4 lg:col-span-4 lg:col-start-8">
            <p className="font-body text-xs leading-relaxed text-text sm:text-sm">
              {featured.note}
            </p>
          </div>
        </RevealBlock>

        {/* 8-Card 2-Row × 4-Column Tilted Lineup Grid (straightens + halftone KPI on hover) */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featured.members.map((player, index) => (
            <RevealBlock key={player.number} delay={Math.min(index * 0.04, 0.28)}>
              <SquadMemberCard player={player} tilted />
            </RevealBlock>
          ))}
        </div>

        {/* 14 Remaining Squad Members in Two Counter-Scrolling Infinite Marquee Rows (85% length, straight cards) */}
        <div className="mx-auto mt-14 w-[85%] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="space-y-6">
            <SquadMarqueeRow players={featured.marqueeRowOne} direction="right" />
            <SquadMarqueeRow players={featured.marqueeRowTwo} direction="left" />
          </div>
        </div>

        {/* Bottom Split Statement & Action */}
        <RevealBlock className="mt-20 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h3 className="font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              <span className="block text-heading">{featured.closingPrimary}</span>
              <span className="block text-primary">{featured.closingHighlight}</span>
            </h3>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h4 className="font-heading text-xl font-bold text-heading sm:text-2xl">
              {featured.discoverTitle}
            </h4>
            <p className="mt-2 max-w-md font-body text-xs leading-relaxed text-text sm:text-sm">
              {featured.discoverBody}
            </p>

            <a
              href="#roster"
              className="group mt-6 inline-flex items-center gap-3 font-body text-xs font-semibold text-heading focus:outline-none sm:text-sm"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-primary text-on-primary transition-opacity group-hover:opacity-90">
                <ArrowRight size={16} aria-hidden="true" />
              </span>
              <span className="transition-colors group-hover:text-primary">
                {featured.discoverLabel}
              </span>
            </a>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
