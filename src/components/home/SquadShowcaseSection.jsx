"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HOME_SQUAD_LINEUP } from "@/data/home";

export function SquadShowcaseSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const { eyebrow, headline, ctaLabel, ctaHref, players } = HOME_SQUAD_LINEUP;
  const activePlayer = hoveredIndex !== null ? players[hoveredIndex] : null;

  return (
    <section
      aria-label="UnitedFC first team squad group"
      className="relative z-20 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-background px-[var(--section-padding-x)] pt-20 pb-14"
    >
      {/* Top Middle Big Display Title */}
      <div className="mx-auto w-full max-w-[var(--container-max)] text-center">
        <p className="font-body text-xs font-bold uppercase tracking-[0.24em] text-primary">
          {eyebrow}
        </p>
        <h2
          className="mt-2 font-heading font-extrabold uppercase leading-[0.88] tracking-tight text-primary"
          style={{ fontSize: "clamp(3.4rem, 9vw, 8.5rem)" }}
        >
          {headline}
        </h2>
      </div>

      {/* Group Photo Composition of Separate Interactive Transparent PNG Players */}
      <div className="mx-auto mt-6 flex w-full max-w-6xl items-end justify-center px-2">
        <div className="flex items-end justify-center -space-x-6 sm:-space-x-10 lg:-space-x-12">
          {players.map((player, index) => {
            const isHovered = hoveredIndex === index;
            const isDimmed = hoveredIndex !== null && !isHovered;

            return (
              <motion.div
                key={player.number}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setHoveredIndex(index)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                tabIndex={0}
                aria-label={`${player.name} — #${player.number} ${player.position}`}
                animate={{
                  scale: isHovered ? 1.16 : isDimmed ? 0.94 : 1,
                  y: isHovered ? -18 : 0,
                  opacity: isDimmed ? 0.68 : 1,
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ zIndex: isHovered ? 40 : 10 + index }}
                className="relative h-[310px] w-[175px] shrink-0 cursor-pointer [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] focus:outline-none sm:h-[400px] sm:w-[235px] lg:h-[460px] lg:w-[270px]"
              >
                <Image
                  src={player.image}
                  alt={`${player.name} — #${player.number} ${player.position}`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 150px, (max-width: 1024px) 210px, 250px"
                  className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(34,30,30,0.22)]"
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Active Player Info Readout & Full Squad Link */}
      <div className="mx-auto mt-6 flex w-full max-w-4xl flex-col items-center justify-between gap-4 border-t border-divider pt-6 text-center sm:flex-row sm:text-left">
        {activePlayer ? (
          <div className="flex flex-wrap items-baseline justify-center gap-4 sm:justify-start">
            <span className="font-sports text-5xl leading-none tracking-wider text-primary">
              #{activePlayer.number}
            </span>
            <div>
              <h3 className="font-heading text-2xl font-extrabold text-heading sm:text-3xl">
                {activePlayer.name}
              </h3>
              <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-primary">
                {activePlayer.position}
              </p>
            </div>
          </div>
        ) : (
          <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-text sm:text-sm">
            Hover over a player to inspect jersey number, name &amp; position
          </p>
        )}

        <Link
          href={ctaHref}
          className="shrink-0 font-body text-xs font-bold uppercase tracking-[0.18em] text-primary transition-opacity hover:opacity-75 focus:outline-none sm:text-sm"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
