"use client";

import { ChevronDown } from "lucide-react";
import { animate, motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ENOMOTIA_URL } from "@/constants";
import { CLUB_ECOSYSTEM_DATA } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function EnomotiaPartnerMark({ compact = false }) {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="56 96 368 272"
      className={
        compact ? "h-5 w-7 shrink-0" : "h-10 w-13 shrink-0 xl:h-12 xl:w-16 2xl:h-14 2xl:w-[4.5rem]"
      }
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
        className="group mt-1 inline-flex min-h-[44px] items-center gap-3 rounded-lg px-2 py-1 transition-opacity hover:opacity-80 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        <EnomotiaPartnerMark />
        <span className="font-heading text-2xl font-extrabold tracking-tight text-heading transition-colors group-hover:text-maroon xl:text-3xl 2xl:text-4xl">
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
  const thumbWidth = compact ? "w-24 xl:w-28 2xl:w-34" : "w-[5.25rem] sm:w-32";
  const gridTemplate = compact
    ? isArtRight
      ? "grid-cols-[1fr_6rem] xl:grid-cols-[1fr_7rem] 2xl:grid-cols-[1fr_8.5rem]"
      : "grid-cols-[6rem_1fr] xl:grid-cols-[7rem_1fr] 2xl:grid-cols-[8.5rem_1fr]"
    : isArtRight
      ? "grid-cols-[1fr_5.25rem] sm:grid-cols-[1fr_8rem]"
      : "grid-cols-[5.25rem_1fr] sm:grid-cols-[8rem_1fr]";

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
            className="object-contain drop-shadow-[0_12px_22px_rgba(34, 30, 30,0.18)]"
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
            className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center gap-1 py-2 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-75 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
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
            className="object-contain drop-shadow-[0_12px_22px_rgba(34, 30, 30,0.18)]"
          />
        </div>
      ) : null}
    </div>
  );
}

function ScatteredCrestNode({ nodeRef, className, item, artSide, tiltClass }) {
  return (
    <div ref={nodeRef} className={className}>
      <CrestStoryBlock item={item} artSide={artSide} tiltClass={tiltClass} compact />
    </div>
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

function MobileProgressiveConnector({ item, markerId, maskId, isVisible, prefersReducedMotion }) {
  const maskPathRef = useRef(null);
  const strokePathRef = useRef(null);

  useEffect(() => {
    const maskPath = maskPathRef.current;
    const strokePath = strokePathRef.current;
    if (!maskPath || !strokePath) return undefined;

    if (prefersReducedMotion) {
      strokePath.style.opacity = "0.72";
      return undefined;
    }

    const totalLen = Math.max(1, maskPath.getTotalLength() + 24);
    maskPath.style.strokeDasharray = `${totalLen} ${totalLen}`;

    if (!isVisible) {
      maskPath.style.strokeDashoffset = `${totalLen}`;
      strokePath.style.opacity = "0";
      return undefined;
    }

    maskPath.style.strokeDashoffset = `${totalLen}`;
    strokePath.style.opacity = "0";

    const controls = animate(totalLen, 0, {
      delay: item.delay,
      duration: item.duration,
      ease: "easeInOut",
      onUpdate: (latest) => {
        if (latest < totalLen * 0.995) {
          strokePath.style.opacity = "0.72";
        }
        maskPath.style.strokeDashoffset = `${latest}`;
      },
      onComplete: () => {
        strokePath.style.opacity = "0.72";
        maskPath.style.strokeDashoffset = "0";
      },
    });

    return () => controls.stop();
  }, [item.d, item.delay, item.duration, isVisible, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <path
        d={item.d}
        fill="none"
        stroke="#221E1E"
        strokeWidth="1.55"
        strokeDasharray="3 4.5"
        strokeLinecap="round"
        strokeOpacity="0.72"
        markerEnd={`url(#${markerId})`}
      />
    );
  }

  return (
    <>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <path
            ref={maskPathRef}
            d={item.d}
            fill="none"
            stroke="white"
            strokeWidth="20"
            strokeLinecap="round"
            style={{ strokeDasharray: "2000 2000", strokeDashoffset: "2000" }}
          />
        </mask>
      </defs>
      <path
        ref={strokePathRef}
        d={item.d}
        fill="none"
        stroke="#221E1E"
        strokeWidth="1.55"
        strokeDasharray="3 4.5"
        strokeLinecap="round"
        style={{ opacity: isVisible ? undefined : 0 }}
        markerEnd={`url(#${markerId})`}
        mask={`url(#${maskId})`}
      />
    </>
  );
}

function EcosystemConnectorSvg({
  svgMetrics,
  markerId,
  maskPrefix,
  isVisible,
  prefersReducedMotion,
  disableMask = false,
}) {
  if (svgMetrics.width <= 0) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${svgMetrics.width} ${svgMetrics.height}`}
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    >
      <defs>
        <marker
          id={markerId}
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
            stroke="#221E1E"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>

        {!prefersReducedMotion &&
          !disableMask &&
          svgMetrics.paths.map((item) => (
            <mask
              key={`${maskPrefix}-mask-${item.id}`}
              id={`${maskPrefix}-mask-${item.id}`}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={svgMetrics.width}
              height={svgMetrics.height}
            >
              <motion.path
                d={item.d}
                fill="none"
                stroke="white"
                strokeWidth="16"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isVisible ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{
                  pathLength: {
                    delay: isVisible ? item.delay : 0,
                    duration: isVisible ? item.duration : 0,
                    ease: "easeInOut",
                  },
                  opacity: {
                    delay: isVisible ? item.delay : 0,
                    duration: isVisible ? 0.05 : 0,
                  },
                }}
              />
            </mask>
          ))}
      </defs>

      {svgMetrics.paths.map((item) =>
        disableMask ? (
          <MobileProgressiveConnector
            key={item.id}
            item={item}
            markerId={markerId}
            maskId={`${maskPrefix}-prog-${item.id}`}
            isVisible={isVisible}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : (
          <path
            key={item.id}
            d={item.d}
            fill="none"
            stroke="#221E1E"
            strokeWidth="1.65"
            strokeDasharray="3 4.5"
            strokeLinecap="round"
            strokeOpacity="0.72"
            markerEnd={`url(#${markerId})`}
            mask={prefersReducedMotion ? undefined : `url(#${maskPrefix}-mask-${item.id})`}
          />
        ),
      )}
    </svg>
  );
}

const LOGO_REVEAL_DELAY = 2.48;

export function ClubEcosystemCanvas({ isVisible = true }) {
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
  });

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
          delay: 0.55,
          duration: 1.25,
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
          delay: 0.45,
          duration: 1.45,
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
          delay: 0.25,
          duration: 0.85,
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
          delay: 0.9,
          duration: 1.1,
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
          delay: 0.85,
          duration: 0.8,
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
          delay: 0.45,
          duration: 1.45,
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
          delay: 0.25,
          duration: 0.85,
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
          delay: 0.9,
          duration: 1.1,
          d: buildVariedConnectorPath(paddy.left - pad, paddy.cy, crest.right + pad, crest.cy + 8, {
            variant: "tight-hop",
            direction: -1,
            lift: 22,
          }),
        },
        // 9. Long dramatic sweeping arc (no loop): 07 The Shield -> Crest
        {
          id: "shield-crest",
          delay: 0.7,
          duration: 1.45,
          d: buildVariedConnectorPath(
            shield.left - pad,
            shield.top + 28,
            crest.right + pad,
            crest.top + crest.height * 0.84,
            { variant: "wide-arc", direction: -1, lift: 64 },
          ),
        },
        // 10. Playful curly rise: 04 Vintage Football -> Crest Signature
        {
          id: "football-crest",
          delay: 1.75,
          duration: 0.65,
          d: buildVariedConnectorPath(
            football.cx + 12,
            football.top - 8,
            crest.cx - 4,
            (signatureBox?.bottom ?? crest.bottom + 20) + 6,
            { variant: "offset-loop", direction: 1, loopAt: 0.48, loopSize: 15 },
          ),
        },
        // 11. Long subtle sweep connecting 03 Sikku Kolam -> 04 Vintage Football
        {
          id: "kolam-football",
          delay: 1.35,
          duration: 0.7,
          d: buildVariedConnectorPath(
            kolam.right + pad,
            kolam.cy + 10,
            football.left - pad,
            football.cy - 6,
            { variant: "wide-arc", direction: 1, lift: 32 },
          ),
        },
      ];

      setSvgMetrics({
        width: layoutW,
        height: layoutH,
        paths,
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
      <EcosystemConnectorSvg
        svgMetrics={svgMetrics}
        markerId="ecosystem-arrow"
        maskPrefix="ecosystem"
        isVisible={isVisible}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Asymmetrical Scattered Constellation (Mixed Near/Far Distances & Sizes) */}
      <div className="relative z-10 h-full w-full">
        {/* Top-Center: ENOMOTIA Official Partner */}
        <div ref={partnerRef} className="absolute left-[48%] top-[3%] -translate-x-1/2">
          <PartnerCenterNode data={partnerNode} />
        </div>

        {/* 01 — Far Top-Left Corner (Long sweeping arc to crest + loop down to 02) */}
        <ScatteredCrestNode
          nodeRef={tahrRef}
          item={nilgiriTahr}
          artSide="left"
          tiltClass="-rotate-3"
          className="absolute left-[2%] top-[5.5%] w-[20.5rem] xl:w-[22.5rem] 2xl:w-[25.5rem]"
        />

        {/* 02 — Tucked Tight Mid-Left Near Crest (Short hop to crest) */}
        <ScatteredCrestNode
          nodeRef={tamilNaduRef}
          item={tamilNaduHome}
          artSide="left"
          tiltClass="rotate-3"
          className="absolute left-[14.5%] top-[35%] w-[18.5rem] xl:w-[20rem] 2xl:w-[23rem]"
        />

        {/* 03 — Far Bottom-Left Edge (Lower loop from 02 + wide arc to 04) */}
        <ScatteredCrestNode
          nodeRef={kolamRef}
          item={sikkuKolam}
          artSide="left"
          tiltClass="-rotate-2"
          className="absolute bottom-[6.5%] left-[1.5%] w-[20rem] xl:w-[21.5rem] 2xl:w-[24.5rem]"
        />

        {/* 04 — Low Center-Left Tucked Under Crest Signature */}
        <ScatteredCrestNode
          nodeRef={footballRef}
          item={vintageFootball}
          artSide="left"
          tiltClass="rotate-3"
          className="absolute bottom-[2%] left-[35%] w-[19rem] xl:w-[20.5rem] 2xl:w-[23.5rem]"
        />

        {/* 05 — Far Upper-Right Corner (Long S-bend to crest + early loop to 06) */}
        <ScatteredCrestNode
          nodeRef={sengandhalRef}
          item={sengandhalFlower}
          artSide="right"
          tiltClass="rotate-3"
          className="absolute right-[2.5%] top-[7%] w-[20.5rem] xl:w-[22rem] 2xl:w-[25rem]"
        />

        {/* 06 — Tucked Tight Mid-Right Near Crest (Short inward hop to crest) */}
        <ScatteredCrestNode
          nodeRef={paddyRef}
          item={paddyStalks}
          artSide="right"
          tiltClass="-rotate-3"
          className="absolute right-[12%] top-[38%] w-[18.5rem] xl:w-[20rem] 2xl:w-[23rem]"
        />

        {/* 07 — Far Bottom-Right Corner (Long wide sweeping arc to crest) */}
        <ScatteredCrestNode
          nodeRef={shieldRef}
          item={warriorShield}
          artSide="right"
          tiltClass="rotate-2"
          className="absolute bottom-[6%] right-[2.5%] w-[20.5rem] xl:w-[22.5rem] 2xl:w-[25.5rem]"
        />

        {/* Dead Center: Dominant Club Crest & Signature (Reveals after all lines finish) */}
        <div className="absolute left-1/2 top-[47%] z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div
            ref={crestRef}
            className="relative flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(34, 30, 30,0.10)_0%,transparent_70%)] p-2"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={
                prefersReducedMotion || isVisible
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.9 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      delay: isVisible ? LOGO_REVEAL_DELAY : 0,
                      duration: isVisible ? 0.85 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <Image
                src={crestSrc}
                alt={crestAlt}
                width={420}
                height={540}
                priority
                className="h-[195px] w-auto select-none object-contain drop-shadow-[0_24px_48px_rgba(34, 30, 30,0.24)] xl:h-[225px] 2xl:h-[280px]"
              />
            </motion.div>
          </div>
          <motion.p
            ref={signatureRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={
              prefersReducedMotion || isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    delay: isVisible ? LOGO_REVEAL_DELAY + 0.15 : 0,
                    duration: isVisible ? 0.7 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="mt-0.5 font-accent text-3xl leading-none text-primary xl:text-4xl 2xl:text-[2.65rem]"
          >
            {signature}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

const MOBILE_LOGO_REVEAL_DELAY = 1.65;

const MOBILE_SCATTER_NODES = [
  {
    key: "nilgiriTahr",
    variant: "card",
    artSide: "left",
    shortDesc: "Sure-footed climb forward, step by step.",
    posClass: "left-2 top-[12.5%] w-[168px] sm:w-[220px] -rotate-2",
  },
  {
    key: "sengandhalFlower",
    variant: "bare",
    artSide: "right",
    posClass: "right-1 top-[14.5%] w-[134px] sm:w-[168px] rotate-2",
  },
  {
    key: "tamilNaduHome",
    variant: "bare",
    artSide: "left",
    stack: true,
    posClass: "left-2 top-[35.5%] w-[106px] sm:w-[136px] rotate-2",
  },
  {
    key: "paddyStalks",
    variant: "bare",
    artSide: "right",
    stack: true,
    posClass: "right-2 top-[37.5%] w-[108px] sm:w-[138px] -rotate-2",
  },
  {
    key: "sikkuKolam",
    variant: "card",
    artSide: "left",
    shortDesc: "Continuous lines woven into something greater.",
    posClass: "right-2 top-[56.5%] w-[198px] sm:w-[244px] rotate-1",
  },
  {
    key: "vintageFootball",
    variant: "bare",
    artSide: "left",
    stack: true,
    posClass: "left-2.5 top-[58%] w-[122px] sm:w-[155px] -rotate-2",
  },
  {
    key: "warriorShield",
    variant: "card",
    artSide: "left",
    shortDesc: "United discipline behind every matchday badge.",
    posClass: "left-2.5 bottom-[7.5%] w-[204px] sm:w-[250px] -rotate-1",
  },
];

export function ClubEcosystemMobileFlow() {
  const prefersReducedMotion = useReducedMotion();
  const flowRef = useRef(null);
  const partnerRef = useRef(null);
  const crestRef = useRef(null);
  const signatureRef = useRef(null);
  const badgeRef = useRef(null);
  const itemRefs = useRef([]);

  const isInView = useInView(flowRef, { once: true, amount: 0.1 });
  const isVisible = prefersReducedMotion || isInView;

  const [svgMetrics, setSvgMetrics] = useState({
    width: 0,
    height: 0,
    paths: [],
  });

  const { crestSrc, crestAlt, signature, partnerNode } = CLUB_ECOSYSTEM_DATA;
  const scatterItems = MOBILE_SCATTER_NODES.map((cfg) => ({
    ...cfg,
    data: CLUB_ECOSYSTEM_DATA[cfg.key],
  }));

  useEffect(() => {
    const computeMobileConnectors = () => {
      const container = flowRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const layoutW = container.offsetWidth || rect.width;
      const layoutH = container.offsetHeight || rect.height;
      const scaleX = layoutW / rect.width;
      const scaleY = layoutH / rect.height;

      const partner = getBoxRelative(partnerRef.current, rect, scaleX, scaleY);
      const crest = getBoxRelative(crestRef.current, rect, scaleX, scaleY);
      const signatureBox = getBoxRelative(signatureRef.current, rect, scaleX, scaleY);
      const badgeBox = getBoxRelative(badgeRef.current, rect, scaleX, scaleY);
      const boxes = itemRefs.current.map((el) => getBoxRelative(el, rect, scaleX, scaleY));

      const [tahr, sengandhal, tamilNadu, paddy, kolam, football, shield] = boxes;

      if (
        !partner ||
        !crest ||
        !tahr ||
        !sengandhal ||
        !tamilNadu ||
        !paddy ||
        !kolam ||
        !football ||
        !shield
      ) {
        return;
      }

      const pad = 5;
      const sigBottom = (signatureBox?.bottom ?? crest.bottom + 18) + 6;

      const paths = [
        // 1. Partner ENOMOTIA -> Crest top (gentle sweep right of card 01)
        {
          id: "m-partner-crest",
          delay: 0.15,
          duration: 0.85,
          d: buildVariedConnectorPath(
            partner.cx + 10,
            partner.bottom + 4,
            crest.cx + 4,
            crest.top - pad,
            {
              variant: "s-bend",
              direction: 1,
              bend1: 26,
              bend2: -10,
            },
          ),
        },
        // 2. Top-Left Card (Tahr) -> Crest upper left
        {
          id: "m-tahr-crest",
          delay: 0.25,
          duration: 0.9,
          d: buildVariedConnectorPath(
            tahr.cx + 22,
            tahr.bottom + 4,
            crest.left + 8,
            crest.top + 16,
            { variant: "offset-loop", direction: 1, loopAt: 0.45, loopSize: 10 },
          ),
        },
        // 3. Tahr -> Tamil Nadu mid-left
        {
          id: "m-tahr-tn",
          delay: 0.38,
          duration: 0.72,
          d: buildVariedConnectorPath(
            tahr.left + 28,
            tahr.bottom + 4,
            tamilNadu.cx - 8,
            tamilNadu.top - 4,
            { variant: "offset-loop", direction: -1, loopAt: 0.48, loopSize: 9 },
          ),
        },
        // 4. Tamil Nadu -> Crest mid-left
        {
          id: "m-tn-crest",
          delay: 0.55,
          duration: 0.75,
          d: buildVariedConnectorPath(
            tamilNadu.right + 4,
            tamilNadu.cy - 4,
            crest.left - pad,
            crest.cy - 2,
            {
              variant: "tight-hop",
              direction: -1,
              lift: 12,
            },
          ),
        },
        // 5. Sengandhal -> Crest upper right
        {
          id: "m-sengandhal-crest",
          delay: 0.3,
          duration: 0.9,
          d: buildVariedConnectorPath(
            sengandhal.left + 8,
            sengandhal.bottom + 2,
            crest.right - 4,
            crest.top + 22,
            { variant: "offset-loop", direction: -1, loopAt: 0.48, loopSize: 10 },
          ),
        },
        // 6. Sengandhal -> Paddy mid-right
        {
          id: "m-sengandhal-paddy",
          delay: 0.46,
          duration: 0.72,
          d: buildVariedConnectorPath(
            sengandhal.cx + 10,
            sengandhal.bottom + 4,
            paddy.cx + 12,
            paddy.top - 4,
            { variant: "wide-arc", direction: 1, lift: 18 },
          ),
        },
        // 7. Paddy -> Crest mid-right
        {
          id: "m-paddy-crest",
          delay: 0.65,
          duration: 0.75,
          d: buildVariedConnectorPath(
            paddy.left - 4,
            paddy.cy - 2,
            crest.right + pad,
            crest.cy + 4,
            {
              variant: "tight-hop",
              direction: 1,
              lift: 12,
            },
          ),
        },
        // 8. Heritage 1956 Ball -> Signature / Crest bottom
        {
          id: "m-ball-crest",
          delay: 0.78,
          duration: 0.85,
          d: buildVariedConnectorPath(
            football.cx + 14,
            football.top - 4,
            crest.left + 12,
            sigBottom,
            {
              variant: "offset-loop",
              direction: -1,
              loopAt: 0.5,
              loopSize: 11,
            },
          ),
        },
        // 9. Sikku Kolam Card -> Crest Signature right
        {
          id: "m-kolam-crest",
          delay: 0.74,
          duration: 0.9,
          d: buildVariedConnectorPath(kolam.left + 32, kolam.top - 4, crest.right - 6, sigBottom, {
            variant: "s-bend",
            direction: 1,
            bend1: 16,
            bend2: -12,
          }),
        },
        // 10. Warrior Shield Card -> Sikku Kolam loop
        {
          id: "m-shield-kolam",
          delay: 0.92,
          duration: 0.85,
          d: buildVariedConnectorPath(
            shield.cx + 30,
            shield.top - 4,
            kolam.cx + 12,
            kolam.bottom + 4,
            {
              variant: "offset-loop",
              direction: 1,
              loopAt: 0.5,
              loopSize: 10,
            },
          ),
        },
        // 11. Bottom-right stamp -> Kolam
        ...(badgeBox
          ? [
              {
                id: "m-badge-kolam",
                delay: 1.0,
                duration: 0.75,
                d: buildVariedConnectorPath(
                  badgeBox.cx - 8,
                  badgeBox.top - 4,
                  kolam.right - 22,
                  kolam.bottom + 4,
                  {
                    variant: "wide-arc",
                    direction: 1,
                    lift: 14,
                  },
                ),
              },
            ]
          : []),
      ];

      setSvgMetrics({
        width: layoutW,
        height: layoutH,
        paths,
      });
    };

    computeMobileConnectors();

    const observer = new ResizeObserver(computeMobileConnectors);
    if (flowRef.current) {
      observer.observe(flowRef.current);
    }
    window.addEventListener("resize", computeMobileConnectors);
    document.fonts?.ready?.then(computeMobileConnectors);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeMobileConnectors);
    };
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center overflow-hidden sm:max-w-xl lg:hidden">
      {/* Opsmonsters-Style Mobile Organic Collage Stage: Mixed Floating Cards, Bare Art, Loop Arrows & Bottom Fade-Up Gradient */}
      <div ref={flowRef} className="relative h-[740px] w-full overflow-hidden sm:h-[780px]">
        <EcosystemConnectorSvg
          svgMetrics={svgMetrics}
          markerId="ecosystem-arrow-mobile"
          maskPrefix="ecosystem-mobile"
          isVisible={isVisible}
          prefersReducedMotion={prefersReducedMotion}
          disableMask
        />

        {/* Top Center Anchor: OFFICIAL PARTNER / ENOMOTIA */}
        <div ref={partnerRef} className="absolute left-1/2 top-2 z-10 -translate-x-1/2 text-center">
          <a
            href={ENOMOTIA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit ENOMOTIA website (opens in a new tab)"
            className="inline-flex min-h-[44px] flex-col items-center justify-center rounded-lg px-2 py-1 transition-opacity hover:opacity-80 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span className="font-body text-[9px] font-bold uppercase tracking-[0.2em] text-primary">
              {partnerNode.eyebrow}
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 font-heading text-lg font-extrabold tracking-tight text-heading">
              <EnomotiaPartnerMark compact />
              <span>{partnerNode.name}</span>
            </span>
          </a>
        </div>

        {/* Center Focal Crest & Signature (Reveals smoothly once connectors draw inward) */}
        <div className="pointer-events-none absolute left-1/2 top-[39%] z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
          <div
            ref={crestRef}
            className="relative flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(34, 30, 30,0.09)_0%,transparent_72%)] p-1.5"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      delay: isVisible ? MOBILE_LOGO_REVEAL_DELAY : 0,
                      duration: isVisible ? 0.75 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              <Image
                src={crestSrc}
                alt={crestAlt}
                width={340}
                height={436}
                priority
                className="h-26 w-auto object-contain drop-shadow-[0_18px_32px_rgba(34, 30, 30,0.22)] sm:h-32"
              />
            </motion.div>
          </div>
          <motion.p
            ref={signatureRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    delay: isVisible ? MOBILE_LOGO_REVEAL_DELAY + 0.14 : 0,
                    duration: isVisible ? 0.6 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="mt-0.5 font-accent text-xl leading-none text-primary sm:text-2xl"
          >
            {signature}
          </motion.p>
        </div>

        {/* Scattered Mix of Floating UI Rectangular Micro-Cards & Bare Asymmetric Emblems */}
        {scatterItems.map((node, idx) => {
          const isArtRight = node.artSide === "right";
          const isCard = node.variant === "card";
          const isStack = Boolean(node.stack);

          const artEl = (
            <div className="relative h-10 w-10 shrink-0 select-none sm:h-12 sm:w-12">
              <Image
                src={node.data.image}
                alt={node.data.imageAlt}
                fill
                unoptimized
                priority
                sizes="56px"
                className="object-contain drop-shadow-[0_8px_16px_rgba(34, 30, 30,0.16)]"
              />
            </div>
          );

          const copyEl = (
            <div className={`min-w-0 ${isArtRight ? "text-right" : "text-left"}`}>
              <p className="font-body text-[7.5px] font-bold uppercase leading-tight tracking-[0.13em] text-primary sm:text-[9px]">
                {node.data.eyebrow}
              </p>
              <h3 className="mt-0.5 font-heading text-[11px] font-extrabold leading-[1.15] text-heading sm:text-xs">
                {node.data.title}
              </h3>
              {node.shortDesc ? (
                <p className="mt-0.5 font-body text-[9.5px] leading-snug text-text sm:text-[11px]">
                  {node.shortDesc}
                </p>
              ) : null}
            </div>
          );

          return (
            <div
              key={node.key}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`absolute z-10 ${node.posClass} ${
                isCard
                  ? "rounded-xl border border-divider/55 bg-background/95 p-2.5 shadow-[0_14px_34px_rgba(34, 30, 30,0.08)] backdrop-blur-xs"
                  : ""
              }`}
            >
              {isStack ? (
                <div
                  className={`flex flex-col gap-1 ${
                    isArtRight ? "items-end text-right" : "items-start text-left"
                  }`}
                >
                  {artEl}
                  {copyEl}
                </div>
              ) : (
                <div
                  className={`grid items-center gap-2 ${
                    isArtRight
                      ? "grid-cols-[minmax(0,1fr)_2.5rem] sm:grid-cols-[minmax(0,1fr)_3rem]"
                      : "grid-cols-[2.5rem_minmax(0,1fr)] sm:grid-cols-[3rem_minmax(0,1fr)]"
                  }`}
                >
                  {!isArtRight ? artEl : null}
                  {copyEl}
                  {isArtRight ? artEl : null}
                </div>
              )}
            </div>
          );
        })}

        {/* Peeking Bottom-Right Architectural Card (Dissolving Under Fade-Up Gradient Like Reference) */}
        <div
          ref={badgeRef}
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 bottom-[5%] z-10 w-[132px] rotate-2 rounded-xl border border-divider/60 bg-section/90 px-3 py-2.5 shadow-[0_12px_28px_rgba(34, 30, 30,0.07)]"
        >
          <p className="font-subheading text-[8px] font-bold uppercase tracking-[0.16em] text-primary">
            EST. 2026
          </p>
          <p className="mt-0.5 font-heading text-xs font-extrabold text-heading">Chennai Club</p>
          <p className="mt-0.5 font-body text-[9px] leading-tight text-text">
            100% Fan-Owned Architecture
          </p>
        </div>

        {/* Soft White Fade-Up Bottom Gradient Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-24"
          style={{
            background:
              "linear-gradient(180deg, rgba(251, 247, 246,0) 0%, rgba(251, 247, 246,0.72) 55%, rgba(251, 247, 246,1) 100%)",
          }}
        />
      </div>
    </div>
  );
}
