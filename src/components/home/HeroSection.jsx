"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FirstSectionFadeUp } from "@/components/layout/SectionTransition";
import { HERO_DATA } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./HomeSections.module.css";

const TRAIL_RADIUS = 155;
const TRAIL_STEP_PX = 14;
const TRAIL_DECAY_ALPHA = 0.05;
const IDLE_STOP_FRAMES = 85;

function computeCoverRect(imgWidth, imgHeight, targetWidth, targetHeight) {
  const scale = Math.max(targetWidth / imgWidth, targetHeight / imgHeight);
  const drawWidth = imgWidth * scale;
  const drawHeight = imgHeight * scale;
  const offsetX = (targetWidth - drawWidth) / 2;
  const offsetY = (targetHeight - drawHeight) / 2;
  return { offsetX, offsetY, drawWidth, drawHeight };
}

function stampSoftBrush(ctx, x, y, radius) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, "rgba(0, 0, 0, 1)");
  gradient.addColorStop(0.45, "rgba(0, 0, 0, 0.85)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const stampFnRef = useRef(null);
  const resetFnRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined;
    }

    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) {
      return undefined;
    }

    const displayCtx = canvas.getContext("2d");
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!displayCtx || !maskCtx) {
      return undefined;
    }

    const revealImg = new window.Image();
    revealImg.src = HERO_DATA.revealImage;
    let imageReady = false;
    revealImg.onload = () => {
      imageReady = true;
    };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastPointer = null;
    let idleFrames = IDLE_STOP_FRAMES + 1;
    let rafId = null;

    const updateSize = () => {
      width = section.clientWidth;
      height = section.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      maskCanvas.width = Math.max(1, width);
      maskCanvas.height = Math.max(1, height);
    };

    const tick = () => {
      if (!imageReady) {
        rafId = null;
        return;
      }

      maskCtx.save();
      maskCtx.globalCompositeOperation = "destination-out";
      maskCtx.fillStyle = `rgba(0, 0, 0, ${TRAIL_DECAY_ALPHA})`;
      maskCtx.fillRect(0, 0, width, height);
      maskCtx.restore();

      displayCtx.save();
      displayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      displayCtx.clearRect(0, 0, width, height);
      displayCtx.globalCompositeOperation = "source-over";
      displayCtx.drawImage(maskCanvas, 0, 0, width, height);
      displayCtx.globalCompositeOperation = "source-in";

      const { offsetX, offsetY, drawWidth, drawHeight } = computeCoverRect(
        revealImg.naturalWidth || width,
        revealImg.naturalHeight || height,
        width,
        height,
      );
      displayCtx.drawImage(revealImg, offsetX, offsetY, drawWidth, drawHeight);
      displayCtx.restore();

      idleFrames += 1;
      if (idleFrames <= IDLE_STOP_FRAMES) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        displayCtx.save();
        displayCtx.setTransform(1, 0, 0, 1, 0, 0);
        displayCtx.clearRect(0, 0, canvas.width, canvas.height);
        displayCtx.restore();
        maskCtx.clearRect(0, 0, width, height);
        rafId = null;
      }
    };

    stampFnRef.current = (x, y) => {
      maskCtx.save();
      maskCtx.globalCompositeOperation = "source-over";

      if (lastPointer) {
        const dx = x - lastPointer.x;
        const dy = y - lastPointer.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.ceil(dist / TRAIL_STEP_PX));
        for (let step = 1; step <= steps; step += 1) {
          const t = step / steps;
          stampSoftBrush(maskCtx, lastPointer.x + dx * t, lastPointer.y + dy * t, TRAIL_RADIUS);
        }
      } else {
        stampSoftBrush(maskCtx, x, y, TRAIL_RADIUS);
      }

      maskCtx.restore();
      lastPointer = { x, y };
      idleFrames = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resetFnRef.current = () => {
      lastPointer = null;
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(section);

    return () => {
      resizeObserver.disconnect();
      stampFnRef.current = null;
      resetFnRef.current = null;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === "touch") {
      return;
    }

    const section = sectionRef.current;
    if (!section || !stampFnRef.current) {
      return;
    }

    const rect = section.getBoundingClientRect();
    stampFnRef.current(event.clientX - rect.left, event.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    resetFnRef.current?.();
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={styles.heroSection}
    >
      {/* Primary atmospheric stadium backdrop */}
      <Image
        src={HERO_DATA.image}
        alt={HERO_DATA.imageAlt}
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover opacity-50 grayscale-[25%]"
      />

      {/* Interactive cursor radius trail revealing secondary stadium photograph */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      />

      {/* Directional obsidian scrim keeping headline contrast razor sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-background/95 via-background/55 to-background/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-background/85 via-transparent to-background/45"
      />

      <div className={`relative z-10 ${styles.container} ${styles.sectionSpace}`}>
        <FirstSectionFadeUp className="max-w-2xl">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            {HERO_DATA.eyebrow}
          </p>
          <h1
            className={`mt-4 font-heading font-extrabold uppercase tracking-tight text-heading ${styles.heroTitle}`}
          >
            {HERO_DATA.titleLines[0]}
            <br />
            {HERO_DATA.titleLines[1]}
          </h1>
          <p className={`mt-5 font-body text-heading/85 ${styles.bodyText}`}>
            {HERO_DATA.subtitle}
          </p>
          <div className="mt-8">
            <Link
              href={HERO_DATA.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-body text-sm font-semibold text-heading transition-opacity hover:opacity-90 focus:outline-none"
            >
              <span>{HERO_DATA.ctaLabel}</span>
              <ArrowRight size={16} className="text-accent" aria-hidden="true" />
            </Link>
          </div>
        </FirstSectionFadeUp>
      </div>
    </section>
  );
}
