"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ROUTES } from "@/constants";
import { HOME_SQUAD_LINEUP } from "@/data/home";

const MOBILE_CARD_W = 148;
const MOBILE_CARD_H = 142;
const MOBILE_CARD_GAP = 10;
const MOBILE_STEP_X = MOBILE_CARD_W + MOBILE_CARD_GAP; // 158
const MOBILE_STEP_Y = MOBILE_CARD_H + MOBILE_CARD_GAP; // 152
const MOBILE_GRID_W = MOBILE_CARD_W * 3 + MOBILE_CARD_GAP * 2; // 464
const MOBILE_GRID_H = MOBILE_CARD_H * 3 + MOBILE_CARD_GAP * 2; // 446

function drawThreeUnique(occupiedIndices, currentQueue, total) {
  const occupied = new Set(occupiedIndices);
  let pool = currentQueue.filter((idx) => !occupied.has(idx));
  const picked = [];

  while (picked.length < 3) {
    if (pool.length === 0) {
      const taken = new Set([...occupied, ...picked]);
      pool = Array.from({ length: total }, (_, i) => i).filter((i) => !taken.has(i));
    }
    const nextIdx = pool.shift();
    if (nextIdx !== undefined && !occupied.has(nextIdx) && !picked.includes(nextIdx)) {
      picked.push(nextIdx);
    }
  }

  return { incoming: picked, queue: pool };
}

function buildInitialSquadMatrix(players) {
  const total = players.length;
  const matrix = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
  ];
  const queue = Array.from({ length: Math.max(0, total - 9) }, (_, i) => i + 9);
  const { incoming, queue: remQueue } = drawThreeUnique(matrix.flat(), queue, total);
  return { matrix, incoming, queue: remQueue };
}

function advanceMatrixVertical({ matrix, incoming, queue }, total) {
  const newMatrix = [
    [incoming[0], matrix[1][1], incoming[2]],
    [matrix[0][0], matrix[2][1], matrix[0][2]],
    [matrix[1][0], incoming[1], matrix[1][2]],
  ];
  const { incoming: nextIncoming, queue: nextQueue } = drawThreeUnique(
    newMatrix.flat(),
    queue,
    total,
  );
  return { matrix: newMatrix, incoming: nextIncoming, queue: nextQueue };
}

function advanceMatrixHorizontal({ matrix, incoming, queue }, total) {
  // Row 0 & Row 2 move RIGHT (+X), Row 1 moves LEFT (-X)
  const newMatrix = [
    [incoming[0], matrix[0][0], matrix[0][1]],
    [matrix[1][1], matrix[1][2], incoming[1]],
    [incoming[2], matrix[2][0], matrix[2][1]],
  ];
  const { incoming: nextIncoming, queue: nextQueue } = drawThreeUnique(
    newMatrix.flat(),
    queue,
    total,
  );
  return { matrix: newMatrix, incoming: nextIncoming, queue: nextQueue };
}

function MobileGridCard({ player, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(player)}
      aria-label={`${player.name} — #${player.number} ${player.position}`}
      style={{ width: MOBILE_CARD_W, height: MOBILE_CARD_H }}
      className="relative shrink-0 cursor-pointer overflow-hidden rounded-xl bg-section/90 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      <div
        className="relative h-full w-full"
        style={{
          maskImage: "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.55) 14%, black 34%)",
          WebkitMaskImage:
            "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 0.55) 14%, black 34%)",
        }}
      >
        <Image
          src={player.image}
          alt={`${player.name} — #${player.number} ${player.position}`}
          fill
          unoptimized
          sizes="160px"
          className={`object-contain object-bottom pt-2 ${player.mirror ? "-scale-x-100" : ""}`}
        />
      </div>
      <span className="pointer-events-none absolute right-1.5 top-1.5 font-sports text-xs leading-none tracking-wider text-heading/75">
        #{player.number}
      </span>
    </button>
  );
}

function MobileSquadConveyorGrid({ players, prefersReducedMotion }) {
  const total = players.length;
  const [board, setBoard] = useState(() => buildInitialSquadMatrix(players));
  const [axis, setAxis] = useState("vertical");
  const [inspectedPlayer, setInspectedPlayer] = useState(null);

  const outerColY = useMotionValue(0);
  const midColY = useMotionValue(0);
  const outerRowX = useMotionValue(0);
  const midRowX = useMotionValue(0);
  const resetAfterCommitRef = useRef(false);
  const isPaused = inspectedPlayer !== null;

  useLayoutEffect(() => {
    if (resetAfterCommitRef.current) {
      resetAfterCommitRef.current = false;
      outerColY.set(0);
      midColY.set(0);
      outerRowX.set(0);
      midRowX.set(0);
    }
  }, [board, outerColY, midColY, outerRowX, midRowX]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || total < 9) {
      return undefined;
    }

    let cancelled = false;
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const runCycle = async () => {
      await sleep(750);
      while (!cancelled) {
        // Phase 1: Vertical — Col 0 & 2 move DOWN (+1 card), Col 1 moves UP (-1 card) at constant linear speed
        setAxis("vertical");
        await sleep(30);
        if (cancelled) break;

        const vOuter = animate(outerColY, MOBILE_STEP_Y, { duration: 1.4, ease: "linear" });
        const vMid = animate(midColY, -MOBILE_STEP_Y, { duration: 1.4, ease: "linear" });
        await Promise.all([vOuter.finished, vMid.finished]);
        if (cancelled) break;

        resetAfterCommitRef.current = true;
        setBoard((prev) => advanceMatrixVertical(prev, total));

        // Vertical movement freezes cleanly before horizontal phase begins
        await sleep(750);
        if (cancelled) break;

        // Phase 2: Horizontal — Row 0 & 2 move RIGHT (+1 card), Row 1 moves LEFT (-1 card) at constant linear speed
        setAxis("horizontal");
        await sleep(30);
        if (cancelled) break;

        const hOuter = animate(outerRowX, MOBILE_STEP_X, { duration: 1.4, ease: "linear" });
        const hMid = animate(midRowX, -MOBILE_STEP_X, { duration: 1.4, ease: "linear" });
        await Promise.all([hOuter.finished, hMid.finished]);
        if (cancelled) break;

        resetAfterCommitRef.current = true;
        setBoard((prev) => advanceMatrixHorizontal(prev, total));

        // Horizontal movement freezes cleanly before next vertical phase
        await sleep(750);
      }
    };

    runCycle();

    return () => {
      cancelled = true;
      outerColY.stop();
      midColY.stop();
      outerRowX.stop();
      midRowX.stop();
    };
  }, [prefersReducedMotion, isPaused, total, outerColY, midColY, outerRowX, midRowX]);

  const { matrix, incoming } = board;
  const incomingPlayer = (slot) => players[incoming[slot]];
  const centerPlayer = players[matrix[1][1]];
  const displayedPlayer = inspectedPlayer ?? centerPlayer;

  const handleCardTap = (player) => {
    setInspectedPlayer((prev) => (prev?.number === player.number ? null : player));
  };

  const horizontalEdgeMask =
    "linear-gradient(90deg, transparent 0px, rgba(0, 0, 0, 0.35) 20px, rgba(0, 0, 0, 0.85) 48px, black 72px, black calc(100% - 72px), rgba(0, 0, 0, 0.85) calc(100% - 48px), rgba(0, 0, 0, 0.35) calc(100% - 20px), transparent 100%)";
  const verticalEdgeMask =
    "linear-gradient(180deg, transparent 0px, transparent 8px, rgba(0, 0, 0, 0.42) 44px, rgba(0, 0, 0, 0.88) 84px, black 112px, black calc(100% - 112px), rgba(0, 0, 0, 0.88) calc(100% - 84px), rgba(0, 0, 0, 0.42) calc(100% - 44px), transparent calc(100% - 8px), transparent 100%)";

  return (
    <div className="relative z-10 my-4 flex w-full flex-col items-center gap-4 lg:hidden">
      {/* Full-bleed viewport wrapper masked smoothly horizontally so side edges dissolve cleanly without hard clipping */}
      <div
        className="relative flex w-screen justify-center overflow-x-clip overflow-y-visible"
        style={{
          maskImage: horizontalEdgeMask,
          WebkitMaskImage: horizontalEdgeMask,
        }}
      >
        <div
          role="region"
          aria-label="Squad 3 by 3 spotlight carousel"
          style={{
            width: MOBILE_GRID_W,
            height: MOBILE_GRID_H,
            maskImage: verticalEdgeMask,
            WebkitMaskImage: verticalEdgeMask,
          }}
          className="relative shrink-0 overflow-hidden bg-transparent"
        >
          {axis === "vertical"
            ? [0, 1, 2].map((colIdx) => {
                const trackPlayers = [
                  incomingPlayer(colIdx),
                  players[matrix[0][colIdx]],
                  players[matrix[1][colIdx]],
                  players[matrix[2][colIdx]],
                  incomingPlayer(colIdx),
                ];

                return (
                  <motion.div
                    key={`col-${colIdx}`}
                    data-mobile-col={colIdx}
                    style={{
                      left: colIdx * MOBILE_STEP_X,
                      top: -MOBILE_STEP_Y,
                      width: MOBILE_CARD_W,
                      y: colIdx === 1 ? midColY : outerColY,
                    }}
                    className="absolute flex flex-col gap-[10px] will-change-transform"
                  >
                    {trackPlayers.map((player, slotIdx) => (
                      <MobileGridCard
                        key={`vc-${colIdx}-${slotIdx}`}
                        player={player}
                        onSelect={handleCardTap}
                      />
                    ))}
                  </motion.div>
                );
              })
            : [0, 1, 2].map((rowIdx) => {
                const trackPlayers = [
                  incomingPlayer(rowIdx),
                  players[matrix[rowIdx][0]],
                  players[matrix[rowIdx][1]],
                  players[matrix[rowIdx][2]],
                  incomingPlayer(rowIdx),
                ];

                return (
                  <motion.div
                    key={`row-${rowIdx}`}
                    data-mobile-row={rowIdx}
                    style={{
                      top: rowIdx * MOBILE_STEP_Y,
                      left: -MOBILE_STEP_X,
                      height: MOBILE_CARD_H,
                      x: rowIdx === 1 ? midRowX : outerRowX,
                    }}
                    className="absolute flex flex-row gap-[10px] will-change-transform"
                  >
                    {trackPlayers.map((player, slotIdx) => (
                      <MobileGridCard
                        key={`hr-${rowIdx}-${slotIdx}`}
                        player={player}
                        onSelect={handleCardTap}
                      />
                    ))}
                  </motion.div>
                );
              })}

          {/* Gradual Radial Spotlight Fade: Center (1,1) stays 100% vivid while side & corner cards dissolve smoothly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "radial-gradient(ellipse 64% 62% at 50% 50%, rgba(251, 247, 246,0) 0%, rgba(251, 247, 246,0) 26%, rgba(251, 247, 246,0.22) 48%, rgba(251, 247, 246,0.52) 72%, rgba(251, 247, 246,0.82) 92%, rgba(251, 247, 246,0.96) 100%)",
            }}
          />

          {/* Crisp Framing Outline Around Clear Center Slot */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-30 rounded-xl ring-1 ring-primary/35 shadow-[0_8px_24px_rgba(34, 30, 30,0.08)]"
            style={{
              left: MOBILE_STEP_X,
              top: MOBILE_STEP_Y,
              width: MOBILE_CARD_W,
              height: MOBILE_CARD_H,
            }}
          />
        </div>
      </div>

      {/* Live Center Player Spotlight Card With Underlined "More" Profile Link */}
      <div
        aria-live="polite"
        className="mx-auto flex min-h-[68px] w-full max-w-[336px] items-center justify-between gap-3 rounded-xl bg-gradient-to-b from-section to-section/45 px-4 py-2.5 text-left"
      >
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="font-sports text-xl leading-none tracking-wider text-primary">
              #{displayedPlayer.number}
            </span>
            <span className="truncate font-subheading text-sm font-extrabold text-heading">
              {displayedPlayer.name}
            </span>
          </div>
          <p className="mt-1 truncate font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
            {displayedPlayer.position} • {displayedPlayer.unit}
            {isPaused ? " • Paused" : ""}
          </p>
        </div>

        <Link
          href={`${ROUTES.SQUAD}/${displayedPlayer.id}`}
          aria-label={`View more details for ${displayedPlayer.name}`}
          className="inline-flex min-h-[44px] shrink-0 items-center px-2 font-subheading text-xs font-extrabold uppercase tracking-[0.14em] text-heading underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          More
        </Link>
      </div>
    </div>
  );
}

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
          className={`pointer-events-none absolute left-1/2 z-[70] w-max -translate-x-1/2 text-center [text-shadow:0_2px_12px_rgba(251, 247, 246,0.98),0_0_6px_rgba(251, 247, 246,0.95)] ${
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
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimateHover = !prefersReducedMotion;
  const sectionRef = useRef(null);
  const { headline, ctaLabel, ctaHref, players } = HOME_SQUAD_LINEUP;

  // Scroll-driven upward hover so ONLY the squad text + player contents glide over the previous section without carrying a background box
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const contentHoverY = useTransform(scrollYProgress, [0, 0.45, 1], [44, -95, -24]);

  const backRow = players.slice(0, 11);
  const frontRow = players.slice(11, 22);

  return (
    <section
      ref={sectionRef}
      aria-label="United Thamizhagam FC first team squad group"
      className="pointer-events-none relative z-30 flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip overflow-y-visible bg-transparent px-[var(--section-padding-x)] pt-16 pb-16 lg:pt-6 lg:pb-14"
    >
      <motion.div
        style={shouldAnimateHover ? { y: contentHoverY } : undefined}
        className="pointer-events-auto flex w-full flex-1 flex-col justify-between"
      >
        {/* Top Middle Muted "squad" Heading Only */}
        <div className="relative z-20 mx-auto w-full text-center">
          <h2 className="font-heading text-[clamp(4.75rem,24vw,7.5rem)] font-extrabold lowercase leading-[0.8] tracking-tight text-text/80 drop-shadow-[0_4px_20px_rgba(251, 247, 246,0.65)] lg:text-[clamp(3.75rem,16vw,15.5rem)]">
            {headline}
          </h2>
        </div>

        {/* Mobile & Tablet (< lg): 3x3 Orthogonal Conveyor Spotlight Grid */}
        <MobileSquadConveyorGrid players={players} prefersReducedMotion={prefersReducedMotion} />

        {/* Desktop (lg+): 22 Separate Transparent PNG Players Arranged as One Cohesive Group Photo */}
        <div className="relative mx-auto my-auto hidden w-full max-w-[1560px] flex-col items-center justify-center pt-12 pb-16 sm:pt-14 sm:pb-20 lg:flex">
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
            className="inline-flex min-h-[44px] items-center rounded-md px-2 font-subheading text-xs font-bold uppercase tracking-[0.18em] text-primary transition-opacity hover:opacity-75 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:text-sm"
          >
            {ctaLabel}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
