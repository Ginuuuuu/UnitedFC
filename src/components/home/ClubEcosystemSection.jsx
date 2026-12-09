"use client";

import { ChevronDown } from "lucide-react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ENOMOTIA_URL } from "@/constants";
import { CLUB_ECOSYSTEM_DATA } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function EnomotiaPartnerMark() {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="56 96 368 272"
      className="h-10 w-13 shrink-0 xl:h-12 xl:w-16 2xl:h-14 2xl:w-[4.5rem]"
      fill="none"
    >
      <path
        d="M151 208H181V134H334L364 104H178.947C171.488 103.888 164.303 106.807 159.035 112.09C153.767 117.372 150.868 124.565 151 132.024V208Z"
        className="fill-heading"
      />
      <path
        d="M151 256H181V330H334L364 360H178.947C171.488 360.112 164.303 357.193 159.035 351.91C153.767 346.628 150.868 339.435 151 331.976V256Z"
        className="fill-heading"
      />
      <circle cx="87" cy="231.8" r="24.5" className="fill-heading" />
      <circle cx="392.1" cy="231.8" r="24.5" className="fill-primary" />
      <path d="M129 231.8H351" className="stroke-primary" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}

function PartnerCenterNode({ data }) {
  return (
    <div className="flex flex-col items-center text-center">
      <p className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
        {data.eyebrow}
      </p>
      <a
        href={ENOMOTIA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit ENOMOTIA website (opens in a new tab)"
        className="group mt-1 inline-flex items-center gap-3 transition-opacity hover:opacity-80 focus:outline-none"
      >
        <EnomotiaPartnerMark />
        <span className="font-heading text-2xl font-extrabold tracking-tight text-heading transition-colors group-hover:text-primary xl:text-3xl 2xl:text-4xl">
          {data.name}
        </span>
      </a>
    </div>
  );
}

function CrestStoryBlock({
  item,
  artSide = "left",
  compact = false,
  tiltClass = "",
  collapsed = false,
  onToggle,
}) {
  const isArtRight = artSide === "right";
  const thumbWidth = compact ? "w-24 xl:w-28 2xl:w-34" : "w-28 sm:w-32";
  const gridTemplate = compact
    ? isArtRight
      ? "grid-cols-[1fr_6rem] xl:grid-cols-[1fr_7rem] 2xl:grid-cols-[1fr_8.5rem]"
      : "grid-cols-[6rem_1fr] xl:grid-cols-[7rem_1fr] 2xl:grid-cols-[8.5rem_1fr]"
    : isArtRight
      ? "grid-cols-[1fr_7rem] sm:grid-cols-[1fr_8rem]"
      : "grid-cols-[7rem_1fr] sm:grid-cols-[8rem_1fr]";

  return (
    <div className={`group grid w-full min-w-0 items-center gap-3 xl:gap-3.5 ${gridTemplate}`}>
      {!isArtRight ? (
        <div
          className={`relative aspect-square ${thumbWidth} select-none transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105 ${tiltClass}`}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            unoptimized
            priority
            sizes="(max-width: 1280px) 128px, 160px"
            className="object-contain drop-shadow-[0_12px_22px_rgba(34,30,30,0.18)]"
          />
        </div>
      ) : null}

      <div className={`min-w-0 ${isArtRight ? "text-right" : "text-left"}`}>
        <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-primary xl:text-[11px]">
          {item.eyebrow}
        </p>
        <h3 className="mt-0.5 font-heading text-lg font-extrabold leading-[1.08] text-heading xl:text-xl 2xl:text-2xl">
          {item.title}
        </h3>
        {!collapsed ? (
          <p className="mt-1 font-body text-[11px] leading-snug text-text xl:text-xs 2xl:text-[13px]">
            {item.description}
          </p>
        ) : null}
        {onToggle ? (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={!collapsed}
            className="mt-1.5 inline-flex cursor-pointer items-center gap-1 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-75 focus:outline-none"
          >
            <span>{collapsed ? "Read story" : "Collapse"}</span>
            <ChevronDown
              size={12}
              aria-hidden="true"
              className={`transition-transform duration-200 ${collapsed ? "" : "rotate-180"}`}
            />
          </button>
        ) : null}
      </div>

      {isArtRight ? (
        <div
          className={`relative aspect-square ${thumbWidth} select-none transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105 ${tiltClass}`}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            unoptimized
            priority
            sizes="(max-width: 1280px) 128px, 160px"
            className="object-contain drop-shadow-[0_12px_22px_rgba(34,30,30,0.18)]"
          />
        </div>
      ) : null}
    </div>
  );
}

function ScatteredCrestNode({
  nodeRef,
  className,
  collapseValue,
  delta,
  item,
  artSide,
  tiltClass,
}) {
  const x = useTransform(collapseValue, [0, 1], [0, delta?.dx ?? 0]);
  const y = useTransform(collapseValue, [0, 1], [0, delta?.dy ?? 0]);
  const scale = useTransform(collapseValue, [0, 1], [1, 0.28]);
  const opacity = useTransform(collapseValue, [0, 0.72, 1], [1, 0.5, 0]);

  return (
    <motion.div ref={nodeRef} style={{ x, y, scale, opacity }} className={className}>
      <CrestStoryBlock item={item} artSide={artSide} tiltClass={tiltClass} compact />
    </motion.div>
  );
}

/**
 * Generates varied asymmetric connector paths (wide sweeping arcs, double S-bends,
 * tight hops, and off-center curly loop-de-loops) inspired by organic editorial diagrams.
 */
function buildVariedConnectorPath(x1, y1, x2, y2, options = {}) {
  const {
    variant = "offset-loop",
    direction = 1,
    lift = 42,
    bend1 = 38,
    bend2 = -32,
    loopAt = 0.5,
    loopSize = 17,
  } = options;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy * direction;
  const ny = ux * direction;

  if (variant === "wide-arc" || variant === "tight-hop") {
    const arcLift = variant === "tight-hop" ? Math.min(lift, dist * 0.26) : lift;
    const cx1 = x1 + dx * 0.3 + nx * arcLift;
    const cy1 = y1 + dy * 0.3 + ny * arcLift;
    const cx2 = x1 + dx * 0.72 + nx * arcLift * 0.78;
    const cy2 = y1 + dy * 0.72 + ny * arcLift * 0.78;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  if (variant === "s-bend") {
    const cx1 = x1 + dx * 0.32 + nx * bend1;
    const cy1 = y1 + dy * 0.32 + ny * bend1;
    const cx2 = x1 + dx * 0.68 + nx * bend2;
    const cy2 = y1 + dy * 0.68 + ny * bend2;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  // Asymmetric off-center curly loop-de-loop
  const clampedT = Math.min(0.72, Math.max(0.28, loopAt));
  const mx = x1 + dx * clampedT + nx * (loopSize * 0.45);
  const my = y1 + dy * clampedT + ny * (loopSize * 0.45);
  const r = Math.min(loopSize, Math.max(11, dist * 0.16));

  const c1x = x1 + dx * (clampedT * 0.48) - nx * r * 0.35;
  const c1y = y1 + dy * (clampedT * 0.48) - ny * r * 0.35;
  const inMx = mx - ux * r * 0.95 - nx * r * 0.8;
  const inMy = my - uy * r * 0.95 - ny * r * 0.8;

  const loopCtrl1x = mx + ux * r * 1.2 + nx * r * 1.4;
  const loopCtrl1y = my + uy * r * 1.2 + ny * r * 1.4;
  const loopCtrl2x = mx - ux * r * 1.15 + nx * r * 1.35;
  const loopCtrl2y = my - uy * r * 1.15 + ny * r * 1.35;

  const outMx = mx + ux * r * 0.92 - nx * r * 0.65;
  const outMy = my + uy * r * 0.92 - ny * r * 0.65;
  const rem = 1 - clampedT;
  const c2x = x2 - dx * (rem * 0.44) - nx * r * 0.25;
  const c2y = y2 - dy * (rem * 0.44) - ny * r * 0.25;

  return [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${inMx.toFixed(1)} ${inMy.toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`,
    `C ${loopCtrl1x.toFixed(1)} ${loopCtrl1y.toFixed(1)}, ${loopCtrl2x.toFixed(1)} ${loopCtrl2y.toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`,
    `C ${outMx.toFixed(1)} ${outMy.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
  ].join(" ");
}

function getBoxRelative(el, parentRect, scaleX, scaleY) {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return {
    left: (r.left - parentRect.left) * scaleX,
    right: (r.right - parentRect.left) * scaleX,
    top: (r.top - parentRect.top) * scaleY,
    bottom: (r.bottom - parentRect.top) * scaleY,
    cx: (r.left - parentRect.left + r.width / 2) * scaleX,
    cy: (r.top - parentRect.top + r.height / 2) * scaleY,
    width: r.width * scaleX,
    height: r.height * scaleY,
  };
}

export function ClubEcosystemCanvas({ collapseProgress }) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const crestRef = useRef(null);
  const signatureRef = useRef(null);
  const partnerRef = useRef(null);
  const tahrRef = useRef(null);
  const tamilNaduRef = useRef(null);
  const kolamRef = useRef(null);
  const footballRef = useRef(null);
  const sengandhalRef = useRef(null);
  const paddyRef = useRef(null);
  const shieldRef = useRef(null);

  const [svgMetrics, setSvgMetrics] = useState({
    width: 0,
    height: 0,
    paths: [],
    deltas: {},
  });

  const effectiveCollapse = useMotionValue(0);
  const connectorsOpacity = useTransform(effectiveCollapse, [0, 0.45], [1, 0]);
  const crestScale = useTransform(effectiveCollapse, [0, 1], [1, 1.15]);

  useEffect(() => {
    if (!collapseProgress) {
      const controls = animate(effectiveCollapse, 0, {
        duration: prefersReducedMotion ? 0 : 0.4,
      });
      return () => controls.stop();
    }

    effectiveCollapse.set(collapseProgress.get());
    const unsubscribe = collapseProgress.on("change", (latest) => {
      effectiveCollapse.set(latest);
    });
    return () => unsubscribe();
  }, [collapseProgress, effectiveCollapse, prefersReducedMotion]);

  useEffect(() => {
    const computeConnectors = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const layoutW = canvas.offsetWidth || rect.width;
      const layoutH = canvas.offsetHeight || rect.height;
      const scaleX = layoutW / rect.width;
      const scaleY = layoutH / rect.height;

      const crest = getBoxRelative(crestRef.current, rect, scaleX, scaleY);
      const signatureBox = getBoxRelative(signatureRef.current, rect, scaleX, scaleY);
      const partner = getBoxRelative(partnerRef.current, rect, scaleX, scaleY);
      const tahr = getBoxRelative(tahrRef.current, rect, scaleX, scaleY);
      const tamilNadu = getBoxRelative(tamilNaduRef.current, rect, scaleX, scaleY);
      const kolam = getBoxRelative(kolamRef.current, rect, scaleX, scaleY);
      const football = getBoxRelative(footballRef.current, rect, scaleX, scaleY);
      const sengandhal = getBoxRelative(sengandhalRef.current, rect, scaleX, scaleY);
      const paddy = getBoxRelative(paddyRef.current, rect, scaleX, scaleY);
      const shield = getBoxRelative(shieldRef.current, rect, scaleX, scaleY);

      if (
        !crest ||
        !partner ||
        !tahr ||
        !tamilNadu ||
        !kolam ||
        !football ||
        !sengandhal ||
        !paddy ||
        !shield
      ) {
        return;
      }

      const pad = 10;
      const paths = [
        // 1. Short S-bend: ENOMOTIA -> Crest Top
        {
          id: "partner-crest",
          d: buildVariedConnectorPath(
            partner.cx + 14,
            partner.bottom + 8,
            crest.cx - 8,
            crest.top - 8,
            { variant: "s-bend", direction: 1, bend1: 24, bend2: -18 },
          ),
        },
        // 2. Long wide sweeping arc (no loop): 01 Nilgiri Tahr -> Crest upper left
        {
          id: "tahr-crest",
          d: buildVariedConnectorPath(
            tahr.right + pad,
            tahr.top + tahr.height * 0.42,
            crest.left - pad,
            crest.top + crest.height * 0.16,
            { variant: "wide-arc", direction: -1, lift: 56 },
          ),
        },
        // 3. Asymmetric upper-bias loop: 01 Nilgiri Tahr -> 02 Tamil Nadu
        {
          id: "tahr-tamilnadu",
          d: buildVariedConnectorPath(
            tahr.left + tahr.width * 0.34,
            tahr.bottom + 6,
            tamilNadu.left + tamilNadu.width * 0.22,
            tamilNadu.top - 8,
            { variant: "offset-loop", direction: 1, loopAt: 0.38, loopSize: 16 },
          ),
        },
        // 4. Short tight hop: 02 Tamil Nadu -> Crest mid-left
        {
          id: "tamilnadu-crest",
          d: buildVariedConnectorPath(
            tamilNadu.right + pad,
            tamilNadu.cy - 4,
            crest.left - pad,
            crest.cy + 12,
            { variant: "tight-hop", direction: 1, lift: 24 },
          ),
        },
        // 5. Lower-bias wider loop: 02 Tamil Nadu -> 03 Sikku Kolam
        {
          id: "tamilnadu-kolam",
          d: buildVariedConnectorPath(
            tamilNadu.left + tamilNadu.width * 0.45,
            tamilNadu.bottom + 8,
            kolam.left + kolam.width * 0.42,
            kolam.top - 8,
            { variant: "offset-loop", direction: -1, loopAt: 0.62, loopSize: 21 },
          ),
        },
        // 6. Long S-bend diagonal: 05 Sengandhal -> Crest upper right
        {
          id: "sengandhal-crest",
          d: buildVariedConnectorPath(
            sengandhal.left - pad,
            sengandhal.bottom - 14,
            crest.right + pad,
            crest.top + crest.height * 0.24,
            { variant: "s-bend", direction: 1, bend1: 42, bend2: -30 },
          ),
        },
        // 7. Tight early loop: 05 Sengandhal -> 06 Paddy Stalks
        {
          id: "sengandhal-paddy",
          d: buildVariedConnectorPath(
            sengandhal.left + sengandhal.width * 0.4,
            sengandhal.bottom + 8,
            paddy.right - paddy.width * 0.28,
            paddy.top - 8,
            { variant: "offset-loop", direction: 1, loopAt: 0.34, loopSize: 15 },
          ),
        },
        // 8. Short tight hop: 06 Paddy Stalks -> Crest mid-right
        {
          id: "paddy-crest",
          d: buildVariedConnectorPath(paddy.left - pad, paddy.cy, crest.right + pad, crest.cy + 8, {
            variant: "tight-hop",
            direction: -1,
            lift: 22,
          }),
        },
        // 9. Long dramatic sweeping arc (no loop): Crest -> 07 The Shield (corner)
        {
          id: "crest-shield",
          d: buildVariedConnectorPath(
            crest.right + pad,
            crest.top + crest.height * 0.84,
            shield.left - pad,
            shield.top + 28,
            { variant: "wide-arc", direction: 1, lift: 64 },
          ),
        },
        // 10. Playful curly drop: Crest Signature -> 04 Vintage Football
        {
          id: "crest-football",
          d: buildVariedConnectorPath(
            crest.cx - 4,
            (signatureBox?.bottom ?? crest.bottom + 20) + 6,
            football.cx + 12,
            football.top - 8,
            { variant: "offset-loop", direction: -1, loopAt: 0.52, loopSize: 15 },
          ),
        },
        // 11. Long subtle sweep connecting 03 Sikku Kolam -> 04 Vintage Football
        {
          id: "kolam-football",
          d: buildVariedConnectorPath(
            kolam.right + pad,
            kolam.cy + 10,
            football.left - pad,
            football.cy - 6,
            { variant: "wide-arc", direction: 1, lift: 32 },
          ),
        },
      ];

      const makeDelta = (box) => ({
        dx: crest.cx - box.cx,
        dy: crest.cy - box.cy,
      });

      setSvgMetrics({
        width: layoutW,
        height: layoutH,
        paths,
        deltas: {
          tahr: makeDelta(tahr),
          tamilNadu: makeDelta(tamilNadu),
          kolam: makeDelta(kolam),
          football: makeDelta(football),
          sengandhal: makeDelta(sengandhal),
          paddy: makeDelta(paddy),
          shield: makeDelta(shield),
        },
      });
    };

    computeConnectors();

    const observer = new ResizeObserver(() => {
      computeConnectors();
    });
    if (canvasRef.current) {
      observer.observe(canvasRef.current);
    }
    window.addEventListener("resize", computeConnectors);
    document.fonts?.ready?.then(computeConnectors);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeConnectors);
    };
  }, []);

  const {
    crestSrc,
    crestAlt,
    signature,
    partnerNode,
    nilgiriTahr,
    tamilNaduHome,
    sikkuKolam,
    vintageFootball,
    sengandhalFlower,
    paddyStalks,
    warriorShield,
  } = CLUB_ECOSYSTEM_DATA;

  return (
    <div
      ref={canvasRef}
      className="relative z-10 mx-auto h-full w-full max-w-[1420px] px-4 py-3 2xl:max-w-[1660px]"
    >
      {/* Dynamic Varied-Bend SVG Connectors */}
      {svgMetrics.width > 0 && (
        <motion.svg
          aria-hidden="true"
          viewBox={`0 0 ${svgMetrics.width} ${svgMetrics.height}`}
          style={{ opacity: connectorsOpacity }}
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <marker
              id="ecosystem-arrow"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 2 2 L 8 5 L 2 8"
                fill="none"
                stroke="#66142A"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {svgMetrics.paths.map((item) => (
            <path
              key={item.id}
              d={item.d}
              fill="none"
              stroke="#66142A"
              strokeWidth="1.65"
              strokeDasharray="3 4.5"
              strokeLinecap="round"
              strokeOpacity="0.72"
              markerEnd="url(#ecosystem-arrow)"
            />
          ))}
        </motion.svg>
      )}

      {/* Asymmetrical Scattered Constellation (Mixed Near/Far Distances & Sizes) */}
      <div className="relative z-10 h-full w-full">
        {/* Top-Center: ENOMOTIA Official Partner */}
        <div ref={partnerRef} className="absolute left-[48%] top-[3%] -translate-x-1/2">
          <PartnerCenterNode data={partnerNode} />
        </div>

        {/* 01 — Far Top-Left Corner (Long sweeping arc to crest + loop down to 02) */}
        <ScatteredCrestNode
          nodeRef={tahrRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.tahr}
          item={nilgiriTahr}
          artSide="left"
          tiltClass="-rotate-3"
          className="absolute left-[2%] top-[5.5%] w-[20.5rem] xl:w-[22.5rem] 2xl:w-[25.5rem]"
        />

        {/* 02 — Tucked Tight Mid-Left Near Crest (Short hop to crest) */}
        <ScatteredCrestNode
          nodeRef={tamilNaduRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.tamilNadu}
          item={tamilNaduHome}
          artSide="left"
          tiltClass="rotate-3"
          className="absolute left-[14.5%] top-[35%] w-[18.5rem] xl:w-[20rem] 2xl:w-[23rem]"
        />

        {/* 03 — Far Bottom-Left Edge (Lower loop from 02 + wide arc to 04) */}
        <ScatteredCrestNode
          nodeRef={kolamRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.kolam}
          item={sikkuKolam}
          artSide="left"
          tiltClass="-rotate-2"
          className="absolute bottom-[6.5%] left-[1.5%] w-[20rem] xl:w-[21.5rem] 2xl:w-[24.5rem]"
        />

        {/* 04 — Low Center-Left Tucked Under Crest Signature */}
        <ScatteredCrestNode
          nodeRef={footballRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.football}
          item={vintageFootball}
          artSide="left"
          tiltClass="rotate-3"
          className="absolute bottom-[2%] left-[35%] w-[19rem] xl:w-[20.5rem] 2xl:w-[23.5rem]"
        />

        {/* 05 — Far Upper-Right Corner (Long S-bend to crest + early loop to 06) */}
        <ScatteredCrestNode
          nodeRef={sengandhalRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.sengandhal}
          item={sengandhalFlower}
          artSide="right"
          tiltClass="rotate-3"
          className="absolute right-[2.5%] top-[7%] w-[20.5rem] xl:w-[22rem] 2xl:w-[25rem]"
        />

        {/* 06 — Tucked Tight Mid-Right Near Crest (Short inward hop to crest) */}
        <ScatteredCrestNode
          nodeRef={paddyRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.paddy}
          item={paddyStalks}
          artSide="right"
          tiltClass="-rotate-3"
          className="absolute right-[12%] top-[38%] w-[18.5rem] xl:w-[20rem] 2xl:w-[23rem]"
        />

        {/* 07 — Far Bottom-Right Corner (Long wide downward arc from crest) */}
        <ScatteredCrestNode
          nodeRef={shieldRef}
          collapseValue={effectiveCollapse}
          delta={svgMetrics.deltas.shield}
          item={warriorShield}
          artSide="right"
          tiltClass="rotate-2"
          className="absolute bottom-[6%] right-[2.5%] w-[20.5rem] xl:w-[22.5rem] 2xl:w-[25.5rem]"
        />

        {/* Dead Center: Dominant Club Crest & Signature */}
        <div className="absolute left-1/2 top-[47%] z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <motion.div
            ref={crestRef}
            style={{ scale: crestScale }}
            className="relative flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(102,20,42,0.14)_0%,transparent_70%)] p-2"
          >
            <Image
              src={crestSrc}
              alt={crestAlt}
              width={420}
              height={540}
              priority
              className="h-[195px] w-auto select-none object-contain drop-shadow-[0_24px_48px_rgba(34,30,30,0.24)] xl:h-[225px] 2xl:h-[280px]"
            />
          </motion.div>
          <p
            ref={signatureRef}
            className="mt-0.5 font-accent text-3xl leading-none text-primary xl:text-4xl 2xl:text-[2.65rem]"
          >
            {signature}
          </p>
        </div>
      </div>
    </div>
  );
}

const MOBILE_SCATTER_CLASSES = [
  "self-start w-[90%] sm:w-[78%] -rotate-1",
  "self-end w-[90%] sm:w-[78%] rotate-1",
  "self-start w-[88%] sm:w-[76%] -rotate-1",
  "self-end w-[92%] sm:w-[80%] rotate-1",
  "self-start w-[90%] sm:w-[78%] rotate-1",
  "self-end w-[88%] sm:w-[76%] -rotate-1",
  "self-start w-[92%] sm:w-[80%] rotate-1",
];

export function ClubEcosystemMobileFlow() {
  const {
    crestSrc,
    crestAlt,
    signature,
    partnerNode,
    nilgiriTahr,
    tamilNaduHome,
    sikkuKolam,
    vintageFootball,
    sengandhalFlower,
    paddyStalks,
    warriorShield,
  } = CLUB_ECOSYSTEM_DATA;

  const mobileItems = [
    nilgiriTahr,
    tamilNaduHome,
    sikkuKolam,
    vintageFootball,
    sengandhalFlower,
    paddyStalks,
    warriorShield,
  ];

  const [collapsedMap, setCollapsedMap] = useState({});

  const toggleItem = (key) => {
    setCollapsedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col items-center gap-8 px-[var(--section-padding-x)] py-14 lg:hidden">
      <div className="flex flex-col items-center text-center">
        <Image
          src={crestSrc}
          alt={crestAlt}
          width={340}
          height={436}
          className="h-64 w-auto object-contain drop-shadow-[0_22px_40px_rgba(34,30,30,0.22)] sm:h-72"
        />
        <p className="mt-2 font-accent text-3xl text-primary">{signature}</p>
      </div>

      <PartnerCenterNode data={partnerNode} />

      <div className="flex w-full max-w-2xl flex-col gap-7">
        {mobileItems.map((item, idx) => (
          <div
            key={item.eyebrow}
            className={`transition-transform duration-300 ${MOBILE_SCATTER_CLASSES[idx]}`}
          >
            <CrestStoryBlock
              item={item}
              artSide={idx % 2 === 0 ? "left" : "right"}
              collapsed={Boolean(collapsedMap[item.eyebrow])}
              onToggle={() => toggleItem(item.eyebrow)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
