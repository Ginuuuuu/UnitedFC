"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HOME_SQUAD_LINEUP } from "@/data/home";

function SquadPlayerFigure({ player, row, isHovered, isFaded, onActivate, onDeactivate, zBase }) {
  const isBackRow = row === "back";

  return (
    <motion.div
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onClick={onActivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      tabIndex={0}
      aria-label={`${player.name} — #${player.number} ${player.position}`}
      animate={{
        scale: isHovered ? 1.12 : isFaded ? 0.96 : 1,
        y: isHovered ? (isBackRow ? -8 : -6) : 0,
        opacity: isFaded ? 0.45 : 1,
      }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        zIndex: isHovered ? 60 : zBase,
        transformOrigin: isBackRow ? "bottom center" : "top center",
      }}
      className="relative aspect-[560/860] w-[82px] shrink-0 cursor-pointer focus:outline-none sm:w-[120px] lg:w-[142px] xl:w-[168px]"
    >
      <div
        className="relative h-full w-full"
        style={{
          maskImage:
            "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.48) 12%, rgba(0, 0, 0, 0.9) 22%, black 32%)",
          WebkitMaskImage:
            "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.48) 12%, rgba(0, 0, 0, 0.9) 22%, black 32%)",
        }}
      >
        <Image
          src={player.image}
          alt={`${player.name} — #${player.number} ${player.position}`}
          fill
          unoptimized
          sizes="180px"
          className={`object-contain object-bottom ${player.mirror ? "-scale-x-100" : ""}`}
        />
      </div>

      {/* Pure Text Details Placed Outside Other Players' Faces (Above Back Row, Below Front Row) */}
      {isHovered ? (
        <div
          className={`pointer-events-none absolute left-1/2 z-[70] w-max -translate-x-1/2 text-center [text-shadow:0_2px_12px_rgba(251,247,246,0.98),0_0_6px_rgba(251,247,246,0.95)] ${
            isBackRow ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          <p className="font-sports text-xl leading-none tracking-wider text-primary sm:text-2xl">
            #{player.number}
          </p>
          <p className="font-subheading text-xs font-extrabold leading-tight text-heading sm:text-sm">
            {player.name}
          </p>
          <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
            {player.position}
          </p>
        </div>
      ) : null}
    </motion.div>
  );
}

export function SquadShowcaseSection() {
  const [hoveredNumber, setHoveredNumber] = useState(null);
  const { headline, ctaLabel, ctaHref, players } = HOME_SQUAD_LINEUP;

  const backRow = players.slice(0, 11);
  const frontRow = players.slice(11, 22);

  return (
    <section
      aria-label="United Thamizhagam FC first team squad group"
      className="relative z-20 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-background px-[var(--section-padding-x)] pt-6 pb-14"
    >
      {/* Top Middle Muted "squad" Heading Only */}
      <div className="mx-auto w-full text-center">
        <h2
          className="font-heading font-extrabold lowercase leading-[0.82] tracking-tight text-text/75"
          style={{ fontSize: "clamp(6.2rem, 16vw, 15.5rem)" }}
        >
          {headline}
        </h2>
      </div>

      {/* 22 Separate Transparent PNG Players Arranged as One Cohesive Group Photo */}
      <div className="relative mx-auto my-auto flex w-full max-w-[1560px] flex-col items-center justify-center pt-12 pb-16 sm:pt-14 sm:pb-20">
        {/* Back Row (11 players) */}
        <div className="mb-1 flex items-end justify-center -space-x-5 sm:mb-2 sm:-space-x-6 lg:-space-x-7">
          {backRow.map((player, index) => (
            <SquadPlayerFigure
              key={player.number}
              player={player}
              row="back"
              isHovered={hoveredNumber === player.number}
              isFaded={hoveredNumber !== null && hoveredNumber !== player.number}
              onActivate={() => setHoveredNumber(player.number)}
              onDeactivate={() => setHoveredNumber(null)}
              zBase={10 + index}
            />
          ))}
        </div>

        {/* Front Row (11 players) */}
        <div className="flex items-end justify-center -space-x-5 sm:-space-x-6 lg:-space-x-7">
          {frontRow.map((player, index) => (
            <SquadPlayerFigure
              key={player.number}
              player={player}
              row="front"
              isHovered={hoveredNumber === player.number}
              isFaded={hoveredNumber !== null && hoveredNumber !== player.number}
              onActivate={() => setHoveredNumber(player.number)}
              onDeactivate={() => setHoveredNumber(null)}
              zBase={30 + index}
            />
          ))}
        </div>
      </div>

      {/* Bottom Right Navigation Link Only */}
      <div className="mx-auto flex w-full max-w-[var(--container-max)] justify-end">
        <Link
          href={ctaHref}
          className="font-subheading text-xs font-bold uppercase tracking-[0.18em] text-primary transition-opacity hover:opacity-75 focus:outline-none sm:text-sm"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
