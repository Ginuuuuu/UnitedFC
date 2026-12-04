"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ENOMOTIA_URL } from "@/constants";
import { CLUB_ECOSYSTEM_DATA } from "@/data/home";

function EnomotiaPartnerMark() {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="56 96 368 272"
      className="h-11 w-14 shrink-0 xl:h-13 xl:w-[4.25rem] 2xl:h-16 2xl:w-20"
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
        className="group mt-1 inline-flex items-center gap-3.5 transition-opacity hover:opacity-80 focus:outline-none"
      >
        <EnomotiaPartnerMark />
        <span className="font-heading text-3xl font-extrabold tracking-tight text-heading transition-colors group-hover:text-primary xl:text-4xl 2xl:text-[2.65rem]">
          {data.name}
        </span>
      </a>
      <p className="mt-1 max-w-[24rem] font-body text-xs leading-snug text-text xl:text-[13px] 2xl:text-sm">
        {data.description}
      </p>
    </div>
  );
}

function ImageContentBlock({
  eyebrow,
  title,
  meta,
  stats,
  description,
  image,
  imageAlt,
  imageSide = "left",
  portrait = false,
  compact = false,
}) {
  const isImageRight = imageSide === "right";
  const thumbWidth = compact ? "w-28 xl:w-32 2xl:w-40" : "w-36 xl:w-44 2xl:w-48";
  const gridTemplate = compact
    ? isImageRight
      ? "grid-cols-[1fr_7rem] xl:grid-cols-[1fr_8rem] 2xl:grid-cols-[1fr_10rem]"
      : "grid-cols-[7rem_1fr] xl:grid-cols-[8rem_1fr] 2xl:grid-cols-[10rem_1fr]"
    : isImageRight
      ? "grid-cols-[1fr_9rem] xl:grid-cols-[1fr_11rem] 2xl:grid-cols-[1fr_12rem]"
      : "grid-cols-[9rem_1fr] xl:grid-cols-[11rem_1fr] 2xl:grid-cols-[12rem_1fr]";

  return (
    <div className={`grid w-full min-w-0 items-center gap-3.5 xl:gap-4 ${gridTemplate}`}>
      {!isImageRight ? (
        <div
          className={`relative ${thumbWidth} overflow-hidden rounded-2xl shadow-[0_16px_34px_rgba(34,30,30,0.14)] ${
            portrait ? "aspect-[4/5]" : "aspect-[4/3]"
          }`}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1280px) 160px, 190px"
            className={`object-cover ${portrait ? "object-top" : "object-center"}`}
          />
        </div>
      ) : null}

      <div className={`min-w-0 ${isImageRight ? "text-right" : "text-left"}`}>
        <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </p>
        <h3 className="mt-0.5 font-heading text-xl font-extrabold leading-[1.08] text-heading xl:text-2xl 2xl:text-[1.65rem]">
          {title}
        </h3>
        {meta ? (
          <p className="mt-1 font-body text-[11px] font-bold uppercase tracking-[0.12em] text-heading/85">
            {meta}
          </p>
        ) : null}
        {stats ? <p className="mt-0.5 font-body text-xs font-bold text-primary">{stats}</p> : null}
        <p className="mt-1.5 font-body text-xs leading-snug text-text xl:text-[13px] 2xl:text-sm">
          {description}
        </p>
      </div>

      {isImageRight ? (
        <div
          className={`relative ${thumbWidth} overflow-hidden rounded-2xl shadow-[0_16px_34px_rgba(34,30,30,0.14)] ${
            portrait ? "aspect-[4/5]" : "aspect-[4/3]"
          }`}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1280px) 160px, 190px"
            className={`object-cover ${portrait ? "object-top" : "object-center"}`}
          />
        </div>
      ) : null}
    </div>
  );
}

/**
 * Generates an organic curved dashed path with a genuine self-crossing curly loop knot.
 */
function buildOrganicLoopPath(x1, y1, x2, y2, loopDirection = 1, includeLoop = true) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy * loopDirection;
  const ny = ux * loopDirection;

  if (!includeLoop || dist < 58) {
    const curveLift = Math.min(20, dist * 0.22);
    const cx1 = x1 + dx * 0.35 + nx * curveLift;
    const cy1 = y1 + dy * 0.35 + ny * curveLift;
    const cx2 = x1 + dx * 0.65 + nx * curveLift * 0.6;
    const cy2 = y1 + dy * 0.65 + ny * curveLift * 0.6;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  const mx = (x1 + x2) / 2 + nx * 6;
  const my = (y1 + y2) / 2 + ny * 6;
  const r = Math.min(18, Math.max(12, dist * 0.14));

  const c1x = x1 + dx * 0.24 - nx * r * 0.3;
  const c1y = y1 + dy * 0.24 - ny * r * 0.3;
  const inMx = mx - ux * r * 0.9 - nx * r * 0.85;
  const inMy = my - uy * r * 0.9 - ny * r * 0.85;

  const loopCtrl1x = mx + ux * r * 1.15 + nx * r * 1.35;
  const loopCtrl1y = my + uy * r * 1.15 + ny * r * 1.35;
  const loopCtrl2x = mx - ux * r * 1.15 + nx * r * 1.35;
  const loopCtrl2y = my - uy * r * 1.15 + ny * r * 1.35;

  const outMx = mx + ux * r * 0.9 - nx * r * 0.7;
  const outMy = my + uy * r * 0.9 - ny * r * 0.7;
  const c2x = x2 - dx * 0.22 - nx * r * 0.2;
  const c2y = y2 - dy * 0.22 - ny * r * 0.2;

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

export function ClubEcosystemCanvas() {
  const canvasRef = useRef(null);
  const crestRef = useRef(null);
  const signatureRef = useRef(null);
  const partnerRef = useRef(null);
  const divupRef = useRef(null);
  const attackRef = useRef(null);
  const tempoRef = useRef(null);
  const defenseRef = useRef(null);
  const playerRef = useRef(null);
  const keeperRef = useRef(null);
  const fanClubRef = useRef(null);

  const [svgMetrics, setSvgMetrics] = useState({ width: 0, height: 0, paths: [] });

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
      const divup = getBoxRelative(divupRef.current, rect, scaleX, scaleY);
      const attack = getBoxRelative(attackRef.current, rect, scaleX, scaleY);
      const tempo = getBoxRelative(tempoRef.current, rect, scaleX, scaleY);
      const defense = getBoxRelative(defenseRef.current, rect, scaleX, scaleY);
      const player = getBoxRelative(playerRef.current, rect, scaleX, scaleY);
      const keeper = getBoxRelative(keeperRef.current, rect, scaleX, scaleY);
      const fanClub = getBoxRelative(fanClubRef.current, rect, scaleX, scaleY);

      if (
        !crest ||
        !partner ||
        !divup ||
        !attack ||
        !tempo ||
        !defense ||
        !player ||
        !keeper ||
        !fanClub
      ) {
        return;
      }

      const pad = 10;
      const paths = [
        // ENOMOTIA -> Crest Top
        {
          id: "partner-crest",
          d: buildOrganicLoopPath(
            partner.cx + 12,
            partner.bottom + 8,
            crest.cx - 18,
            crest.top - 8,
            1,
            false,
          ),
        },
        // Attack Strategy -> Matchday Tempo (perimeter vertical scatter)
        {
          id: "attack-tempo",
          d: buildOrganicLoopPath(
            attack.left + attack.width * 0.34,
            attack.bottom + 8,
            tempo.left + tempo.width * 0.25,
            tempo.top - 8,
            1,
            true,
          ),
        },
        // Attack -> Crest (start lower along Attack right edge to clear ENOMOTIA subtitle cleanly)
        {
          id: "attack-crest",
          d: buildOrganicLoopPath(
            attack.right + pad,
            attack.bottom - 14,
            crest.left - pad,
            crest.top + crest.height * 0.22,
            1,
            true,
          ),
        },
        // Matchday Tempo -> Crest
        {
          id: "tempo-crest",
          d: buildOrganicLoopPath(
            tempo.right + pad,
            tempo.cy,
            crest.left - pad,
            crest.cy + 8,
            -1,
            true,
          ),
        },
        // Matchday Tempo -> Defense Strategy
        {
          id: "tempo-defense",
          d: buildOrganicLoopPath(
            tempo.left + tempo.width * 0.24,
            tempo.bottom + 8,
            defense.left + defense.width * 0.4,
            defense.top - 8,
            -1,
            true,
          ),
        },
        // Crest -> Defense Strategy
        {
          id: "crest-defense",
          d: buildOrganicLoopPath(
            crest.left - pad,
            crest.top + crest.height * 0.82,
            defense.right + pad,
            defense.top + 24,
            1,
            true,
          ),
        },
        // Best Player -> Crest
        {
          id: "player-crest",
          d: buildOrganicLoopPath(
            player.left - pad,
            player.bottom - 24,
            crest.right + pad,
            crest.top + crest.height * 0.22,
            -1,
            true,
          ),
        },
        // Best Player -> Keeper
        {
          id: "player-keeper",
          d: buildOrganicLoopPath(
            player.right - player.width * 0.22,
            player.bottom + 8,
            keeper.right - keeper.width * 0.35,
            keeper.top - 8,
            -1,
            true,
          ),
        },
        // Keeper -> Crest
        {
          id: "keeper-crest",
          d: buildOrganicLoopPath(
            keeper.left - pad,
            keeper.cy - 6,
            crest.right + pad,
            crest.cy + 10,
            1,
            true,
          ),
        },
        // Keeper -> Fan Club
        {
          id: "keeper-fanclub",
          d: buildOrganicLoopPath(
            keeper.right - keeper.width * 0.3,
            keeper.bottom + 8,
            fanClub.right - fanClub.width * 0.28,
            fanClub.top - 8,
            1,
            true,
          ),
        },
        // Crest Signature -> DIVUP
        {
          id: "crest-divup",
          d: buildOrganicLoopPath(
            crest.cx - 8,
            (signatureBox?.bottom ?? crest.bottom + 34) + 6,
            divup.cx + 12,
            divup.top - 6,
            -1,
            false,
          ),
        },
        // Crest -> Fan Club
        {
          id: "crest-fanclub",
          d: buildOrganicLoopPath(
            crest.right + pad,
            crest.top + crest.height * 0.82,
            fanClub.left - pad,
            fanClub.top + 24,
            -1,
            true,
          ),
        },
      ];

      setSvgMetrics({ width: layoutW, height: layoutH, paths });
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
    divupNode,
    attackStrategy,
    tempoPressing,
    defenseStrategy,
    bestPlayer,
    keeperCommand,
    fanClub,
  } = CLUB_ECOSYSTEM_DATA;

  return (
    <div
      ref={canvasRef}
      className="relative z-10 mx-auto h-full w-full max-w-[1340px] px-4 py-3 2xl:max-w-[1580px]"
    >
      {/* Dynamic Pixel-Exact SVG Connectors */}
      {svgMetrics.width > 0 && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${svgMetrics.width} ${svgMetrics.height}`}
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
              strokeDasharray="3.5 4.5"
              strokeLinecap="round"
              strokeOpacity="0.72"
              markerEnd="url(#ecosystem-arrow)"
            />
          ))}
        </svg>
      )}

      {/* Asymmetric Scattered Collage Arrangement Centered Around Crest */}
      <div className="relative z-10 h-full w-full">
        {/* Top-Left: Attack Strategy */}
        <div
          ref={attackRef}
          className="absolute left-[2.5%] top-[5%] w-[22.5rem] xl:w-[24rem] 2xl:w-[27.5rem]"
        >
          <ImageContentBlock
            eyebrow={attackStrategy.eyebrow}
            title={attackStrategy.title}
            description={attackStrategy.description}
            image={attackStrategy.image}
            imageAlt={attackStrategy.imageAlt}
            imageSide="left"
            compact
          />
        </div>

        {/* Top-Mid-Left: ENOMOTIA Official Partner */}
        <div
          ref={partnerRef}
          className="absolute left-[34%] top-[2.5%] w-[21rem] xl:left-[34.5%] xl:w-[23rem] 2xl:w-[25.5rem]"
        >
          <PartnerCenterNode data={partnerNode} />
        </div>

        {/* Top-Right: Best Player of the Week */}
        <div
          ref={playerRef}
          className="absolute right-[6.5%] top-[3.5%] w-[23rem] xl:w-[25rem] 2xl:w-[28.5rem]"
        >
          <ImageContentBlock
            eyebrow={bestPlayer.eyebrow}
            title={bestPlayer.name}
            meta={bestPlayer.meta}
            stats={bestPlayer.stats}
            description={bestPlayer.description}
            image={bestPlayer.image}
            imageAlt={bestPlayer.imageAlt}
            imageSide="right"
            portrait
            compact
          />
        </div>

        {/* Mid-Left (Staggered Inward): Matchday Tempo */}
        <div
          ref={tempoRef}
          className="absolute left-[8.5%] top-[40%] w-[22rem] xl:left-[9.5%] xl:w-[23.5rem] 2xl:w-[27rem]"
        >
          <ImageContentBlock
            eyebrow={tempoPressing.eyebrow}
            title={tempoPressing.title}
            description={tempoPressing.description}
            image={tempoPressing.image}
            imageAlt={tempoPressing.imageAlt}
            imageSide="left"
            compact
          />
        </div>

        {/* Dead Center: Dominant Club Crest & Signature */}
        <div className="absolute left-1/2 top-[48%] z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div
            ref={crestRef}
            className="relative flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(102,20,42,0.12)_0%,transparent_70%)] p-2"
          >
            <Image
              src={crestSrc}
              alt={crestAlt}
              width={420}
              height={540}
              priority
              className="h-[205px] w-auto select-none object-contain drop-shadow-[0_24px_48px_rgba(34,30,30,0.24)] xl:h-[235px] 2xl:h-[295px]"
            />
          </div>
          <p
            ref={signatureRef}
            className="mt-0.5 font-accent text-3xl leading-none text-primary xl:text-4xl 2xl:text-[2.65rem]"
          >
            {signature}
          </p>
        </div>

        {/* Mid-Right (Staggered Outward): Goalkeeping & Set Pieces */}
        <div
          ref={keeperRef}
          className="absolute right-[1.5%] top-[40%] w-[22rem] xl:right-[2%] xl:w-[24rem] 2xl:w-[27.5rem]"
        >
          <ImageContentBlock
            eyebrow={keeperCommand.eyebrow}
            title={keeperCommand.title}
            description={keeperCommand.description}
            image={keeperCommand.image}
            imageAlt={keeperCommand.imageAlt}
            imageSide="right"
            compact
          />
        </div>

        {/* Bottom-Left: Defense Strategy */}
        <div
          ref={defenseRef}
          className="absolute bottom-[5.5%] left-[1.5%] w-[22.5rem] xl:w-[24rem] 2xl:w-[27.5rem]"
        >
          <ImageContentBlock
            eyebrow={defenseStrategy.eyebrow}
            title={defenseStrategy.title}
            description={defenseStrategy.description}
            image={defenseStrategy.image}
            imageAlt={defenseStrategy.imageAlt}
            imageSide="left"
            compact
          />
        </div>

        {/* Bottom-Center (Slightly Left-Staggered): DIVUP Pathway */}
        <div
          ref={divupRef}
          className="absolute bottom-[4%] left-[32%] w-[22.5rem] xl:left-[33%] xl:w-[24rem] 2xl:w-[27.5rem]"
        >
          <ImageContentBlock
            eyebrow={divupNode.eyebrow}
            title={divupNode.title}
            description={divupNode.description}
            image={divupNode.image}
            imageAlt={divupNode.imageAlt}
            imageSide="left"
            compact
          />
        </div>

        {/* Bottom-Right (Staggered): Fan Club */}
        <div
          ref={fanClubRef}
          className="absolute bottom-[6.5%] right-[6.5%] w-[22.5rem] xl:w-[24.5rem] 2xl:w-[28rem]"
        >
          <ImageContentBlock
            eyebrow={fanClub.eyebrow}
            title={fanClub.title}
            description={fanClub.description}
            image={fanClub.image}
            imageAlt={fanClub.imageAlt}
            imageSide="right"
            compact
          />
        </div>
      </div>
    </div>
  );
}

export function ClubEcosystemMobileFlow() {
  const {
    crestSrc,
    crestAlt,
    signature,
    partnerNode,
    divupNode,
    attackStrategy,
    tempoPressing,
    defenseStrategy,
    bestPlayer,
    keeperCommand,
    fanClub,
  } = CLUB_ECOSYSTEM_DATA;

  return (
    <div className="flex flex-col items-center gap-10 px-[var(--section-padding-x)] py-14 lg:hidden">
      <div className="flex flex-col items-center text-center">
        <Image
          src={crestSrc}
          alt={crestAlt}
          width={340}
          height={436}
          className="h-64 w-auto object-contain drop-shadow-[0_22px_40px_rgba(34,30,30,0.22)] sm:h-72"
        />
      </div>

      <PartnerCenterNode data={partnerNode} />

      <div className="grid w-full max-w-3xl grid-cols-1 gap-8 md:grid-cols-2">
        <ImageContentBlock
          eyebrow={attackStrategy.eyebrow}
          title={attackStrategy.title}
          description={attackStrategy.description}
          image={attackStrategy.image}
          imageAlt={attackStrategy.imageAlt}
          imageSide="left"
        />
        <ImageContentBlock
          eyebrow={tempoPressing.eyebrow}
          title={tempoPressing.title}
          description={tempoPressing.description}
          image={tempoPressing.image}
          imageAlt={tempoPressing.imageAlt}
          imageSide="left"
        />
        <ImageContentBlock
          eyebrow={defenseStrategy.eyebrow}
          title={defenseStrategy.title}
          description={defenseStrategy.description}
          image={defenseStrategy.image}
          imageAlt={defenseStrategy.imageAlt}
          imageSide="left"
        />
        <ImageContentBlock
          eyebrow={divupNode.eyebrow}
          title={divupNode.title}
          description={divupNode.description}
          image={divupNode.image}
          imageAlt={divupNode.imageAlt}
          imageSide="left"
        />
        <ImageContentBlock
          eyebrow={bestPlayer.eyebrow}
          title={bestPlayer.name}
          meta={bestPlayer.meta}
          stats={bestPlayer.stats}
          description={bestPlayer.description}
          image={bestPlayer.image}
          imageAlt={bestPlayer.imageAlt}
          imageSide="left"
          portrait
        />
        <ImageContentBlock
          eyebrow={keeperCommand.eyebrow}
          title={keeperCommand.title}
          description={keeperCommand.description}
          image={keeperCommand.image}
          imageAlt={keeperCommand.imageAlt}
          imageSide="left"
        />
        <ImageContentBlock
          eyebrow={fanClub.eyebrow}
          title={fanClub.title}
          description={fanClub.description}
          image={fanClub.image}
          imageAlt={fanClub.imageAlt}
          imageSide="left"
        />
      </div>

      <p className="font-accent text-3xl text-primary">{signature}</p>
    </div>
  );
}
