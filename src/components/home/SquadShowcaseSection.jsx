"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HOME_SQUAD_LINEUP } from "@/data/home";

function SquadPlayerFigure({ player, isHovered, isFaded, onActivate, onDeactivate, zBase }) {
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
        scale: isHovered ? 1.2 : isFaded ? 0.96 : 1,
        y: isHovered ? -14 : 0,
        opacity: isFaded ? 0.42 : 1,
      }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ zIndex: isHovered ? 60 : zBase }}
      className="relative h-[160px] w-[70px] shrink-0 cursor-pointer focus:outline-none sm:h-[260px] sm:w-[116px] lg:h-[325px] lg:w-[144px] xl:h-[355px] xl:w-[158px]"
    >
      {/* Pure Text Details Near Hovered Player (No Card Box) */}
      {isHovered ? (
        <div className="pointer-events-none absolute -top-12 left-1/2 z-50 w-max -translate-x-1/2 text-center [text-shadow:0_2px_12px_rgba(251,247,246,0.98),0_0_6px_rgba(251,247,246,0.95)]">
          <p className="font-sports text-2xl leading-none tracking-wider text-primary sm:text-3xl">
            #{player.number}
          </p>
          <p className="font-heading text-sm font-extrabold leading-tight text-heading sm:text-base">
            {player.name}
          </p>
          <p className="font-body text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
            {player.position}
          </p>
        </div>
      ) : null}

      <div className="relative h-full w-full [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]">
        <Image
          src={player.image}
          alt={`${player.name} — #${player.number} ${player.position}`}
          fill
          unoptimized
          sizes="140px"
          className={`object-contain object-bottom drop-shadow-[0_12px_20px_rgba(34,30,30,0.18)] ${
            player.mirror ? "-scale-x-100" : ""
          }`}
        />
      </div>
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
      aria-label="UnitedFC first team squad group"
      className="relative z-20 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-background px-[var(--section-padding-x)] pt-12 pb-6"
    >
      {/* Top Middle Muted "squad" Heading Only */}
      <div className="mx-auto w-full text-center">
        <h2
          className="font-heading font-extrabold lowercase leading-[0.86] tracking-tight text-text/75"
          style={{ fontSize: "clamp(4.8rem, 11.5vw, 10rem)" }}
        >
          {headline}
        </h2>
      </div>

      {/* 22 Separate Transparent PNG Players Arranged as One Cohesive Group Photo */}
      <div className="relative mx-auto my-auto flex w-full max-w-[1460px] flex-col items-center justify-center pt-4">
        {/* Back Row (11 players) */}
        <div className="flex items-end justify-center -space-x-6 sm:-space-x-8 lg:-space-x-9 -mb-16 sm:-mb-24 lg:-mb-28">
          {backRow.map((player, index) => (
            <SquadPlayerFigure
              key={player.number}
              player={player}
              isHovered={hoveredNumber === player.number}
              isFaded={hoveredNumber !== null && hoveredNumber !== player.number}
              onActivate={() => setHoveredNumber(player.number)}
              onDeactivate={() => setHoveredNumber(null)}
              zBase={10 + index}
            />
          ))}
        </div>

        {/* Front Row (11 players) */}
        <div className="flex items-end justify-center -space-x-6 sm:-space-x-8 lg:-space-x-9">
          {frontRow.map((player, index) => (
            <SquadPlayerFigure
              key={player.number}
              player={player}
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
          className="font-body text-xs font-bold uppercase tracking-[0.18em] text-primary transition-opacity hover:opacity-75 focus:outline-none sm:text-sm"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
