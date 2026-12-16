"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import styles from "./StoryRoadmapSection.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STEPPED_MILESTONES = [
  // 1. Horizontal Phase along Y = 420
  {
    id: "m-2001",
    year: "Day 01",
    month: "The Spark",
    title: "Reaction to 'No Football Culture'",
    slangQuote:
      "“Who said there is no football culture here? Watch us build a real club from zero.”",
    content:
      "United Thamizhagam FC began as a direct answer to the comment that our region has no football culture — turning doubt into daily action.",
    x: 420,
    y: 420,
    stemDirection: "up",
    textPlacement: "above",
    isInitialVisible: true,
  },
  {
    id: "m-2006",
    year: "Day 07",
    month: "The Mission",
    title: "Fan-Owned From Day One",
    slangQuote:
      "“Built in the open, accountable to supporters, and driven by pure football merit.”",
    content:
      "Set out the club mission clearly for every newcomer: build a transparent, 100% supporter-owned club with zero gatekeeping.",
    x: 800,
    y: 420,
    stemDirection: "down",
    textPlacement: "below",
    isInitialVisible: true,
  },
  {
    id: "m-2012",
    year: "Day 14",
    month: "Crest Reveal",
    title: "Rooted in Tamil Heritage",
    slangQuote: "“Nilgiri Tahr, Sengandhal, Sikku Kolam, Paddy & Shield — our land in one badge.”",
    content:
      "Revealed the official United Thamizhagam FC crest uniting seven Tamil cultural emblems with India's 1956 Olympic football spirit.",
    x: 1200,
    y: 420,
    stemDirection: "up",
    textPlacement: "above",
  },

  // 2. Straight Downward Vertical Phase along X = 1200
  {
    id: "m-2018",
    year: "Day 28",
    month: "Trials Open",
    title: "Merit Selection Launched",
    slangQuote: "“No politics, no shortcuts — just boots on grass and honest 11v11 trials.”",
    content:
      "Opened open-to-all football trials across Chennai, welcoming players from every background to earn their place on the pitch.",
    x: 1200,
    y: 620,
    stemDirection: "right",
    textPlacement: "right",
  },
  {
    id: "m-2022",
    year: "Day 42",
    month: "150 / 150",
    title: "Open Trials Closed",
    slangQuote: "“150/150 trial slots filled and completed — the hunger was always here.”",
    content:
      "Closed our landmark 150/150 open trial intake, proving first-hand how much discipline and football energy exists across Tamil Nadu.",
    x: 1200,
    y: 800,
    stemDirection: "left",
    textPlacement: "left",
  },

  // 3. Straight Sideward Horizontal Phase along Y = 920
  {
    id: "m-2026",
    year: "Now",
    month: "DIVUP5",
    title: "Ready for Matchday 01",
    slangQuote: "“Trials closed, zero matches played yet — our first ten-match climb starts next.”",
    content:
      "With trials freshly concluded and official match logs ready, United Thamizhagam FC prepares to kick off its provisional DIVUP campaign.",
    x: 1700,
    y: 920,
    stemDirection: "up",
    textPlacement: "above",
  },
  {
    id: "m-2047",
    year: "2047",
    month: "Horizon",
    title: "Project 2047 Vision",
    slangQuote: "“United Forever — grassroots ambition growing into a lasting CFA club.”",
    content:
      "Our long-horizon promise to turn a Day 01 spark into a permanent, fan-owned football institution built step by step.",
    x: 2120,
    y: 920,
    stemDirection: "down",
    textPlacement: "below",
  },
];

const SVG_STRAIGHT_PATH = "M 60,420 L 1200,420 L 1200,920 L 2580,920";

export function StoryRoadmapSection({
  introTitle = "Not just\n90 minutes.",
  imageUrl = "/images/journey-stadium.jpg",
  imageAlt = "United Thamizhagam FC packed stadium floodlights on match night",
}) {
  const sectionRef = useRef(null);
  const stickyStageRef = useRef(null);
  const introOverlayRef = useRef(null);
  const viewportStageRef = useRef(null);
  const steppedWorldRef = useRef(null);
  const pathActiveRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stickyStage = stickyStageRef.current;
    const intro = introOverlayRef.current;
    const viewport = viewportStageRef.current;
    const world = steppedWorldRef.current;
    const pathActive = pathActiveRef.current;

    if (!section || !stickyStage || !intro || !viewport || !world || !pathActive) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767.98px)",
      },
      (context) => {
        const { isMobile } = context.conditions;

        const ctx = gsap.context(() => {
          const pathLength = pathActive.getTotalLength();
          gsap.set(pathActive, {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
          });

          gsap.set(intro, { autoAlpha: 1, y: 0, scale: 1 });
          gsap.set(viewport, { autoAlpha: 0, scale: 0.98 });

          STEPPED_MILESTONES.forEach((m) => {
            if (m.isInitialVisible) {
              gsap.set(`.text-${m.id}`, { autoAlpha: 1, y: 0 });
              gsap.set(`.dot-${m.id}`, { scale: 1 });
              gsap.set(`.stem-${m.id}`, { scaleX: 1, scaleY: 1 });
            } else {
              gsap.set(`.text-${m.id}`, {
                autoAlpha: 0,
                y: m.stemDirection === "up" ? -16 : 16,
              });
              gsap.set(`.dot-${m.id}`, { scale: 0 });
              if (m.stemDirection === "up" || m.stemDirection === "down") {
                gsap.set(`.stem-${m.id}`, { scaleY: 0 });
              } else {
                gsap.set(`.stem-${m.id}`, { scaleX: 0 });
              }
            }
          });

          const masterTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              pin: stickyStage,
              anticipatePin: 1,
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
            defaults: { ease: "none" },
          });

          if (!isMobile) {
            gsap.set(world, { x: 0, y: 0, scale: 1, transformOrigin: "0 0" });

            masterTl
              .to(intro, {
                autoAlpha: 0,
                y: -30,
                duration: 1.2,
                ease: "power1.inOut",
              })
              .to(
                viewport,
                {
                  autoAlpha: 1,
                  scale: 1,
                  duration: 1.2,
                  ease: "power1.out",
                },
                "<0.1",
              )
              .to(
                pathActive,
                {
                  strokeDashoffset: pathLength * 0.74,
                  duration: 1.2,
                },
                "<",
              )
              .to(world, { x: -650, y: 0, duration: 3.5 })
              .to(pathActive, { strokeDashoffset: pathLength * 0.54, duration: 3.5 }, "<")
              .to(".dot-m-2012", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<2.2")
              .to(".stem-m-2012", { scaleY: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2012",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to(world, { x: -650, y: -420, duration: 3.5 })
              .to(pathActive, { strokeDashoffset: pathLength * 0.34, duration: 3.5 }, "<")
              .to(".dot-m-2018", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.0")
              .to(".stem-m-2018", { scaleX: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2018",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to(".dot-m-2022", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.4")
              .to(".stem-m-2022", { scaleX: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2022",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to(world, { x: -1580, y: -480, duration: 4.5 })
              .to(pathActive, { strokeDashoffset: 0, duration: 4.5 }, "<")
              .to(".dot-m-2026", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.4")
              .to(".stem-m-2026", { scaleY: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2026",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to(".dot-m-2047", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.6")
              .to(".stem-m-2047", { scaleY: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2047",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to({}, { duration: 2.2 });
          } else {
            const vw = viewport.clientWidth || window.innerWidth || 360;
            const vh = viewport.clientHeight || window.innerHeight || 760;
            const s = Math.min(0.75, Math.max(0.47, vw / 700));
            const pan = (vx, vy, centerFactor = 0.5) => ({
              x: vw * centerFactor - vx * s,
              y: vh * 0.53 - vy * s,
            });

            const pLead = pan(220, 420);
            const pSpark = pan(560, 420);
            const pCrest = pan(1220, 420);
            const pTrials = pan(1210, 620);
            const pClosed = pan(1195, 760);
            const pDivup = pan(1840, 880);
            const pHorizon = pan(2260, 880);

            gsap.set(world, { ...pLead, scale: s, transformOrigin: "0 0" });

            masterTl
              .to(intro, {
                autoAlpha: 0,
                y: -24,
                duration: 1.0,
                ease: "power1.inOut",
              })
              .to(
                viewport,
                {
                  autoAlpha: 1,
                  scale: 1,
                  duration: 1.0,
                  ease: "power1.out",
                },
                "<0.1",
              )
              .to(
                pathActive,
                {
                  strokeDashoffset: pathLength * 0.78,
                  duration: 1.0,
                },
                "<",
              )
              .to(world, { ...pSpark, duration: 1.8 })
              .to(pathActive, { strokeDashoffset: pathLength * 0.66, duration: 1.8 }, "<")
              .to(world, { ...pCrest, duration: 2.4 })
              .to(pathActive, { strokeDashoffset: pathLength * 0.54, duration: 2.4 }, "<")
              .to(".dot-m-2012", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.2")
              .to(".stem-m-2012", { scaleY: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2012",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to(world, { ...pTrials, duration: 2.2 })
              .to(pathActive, { strokeDashoffset: pathLength * 0.42, duration: 2.2 }, "<")
              .to(".dot-m-2018", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<0.9")
              .to(".stem-m-2018", { scaleX: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2018",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to(world, { ...pClosed, duration: 2.0 })
              .to(pathActive, { strokeDashoffset: pathLength * 0.34, duration: 2.0 }, "<")
              .to(".dot-m-2022", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<0.9")
              .to(".stem-m-2022", { scaleX: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2022",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to(world, { ...pDivup, duration: 2.6 })
              .to(pathActive, { strokeDashoffset: pathLength * 0.16, duration: 2.6 }, "<")
              .to(".dot-m-2026", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.1")
              .to(".stem-m-2026", { scaleY: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2026",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to(world, { ...pHorizon, duration: 2.4 })
              .to(pathActive, { strokeDashoffset: 0, duration: 2.4 }, "<")
              .to(".dot-m-2047", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.0")
              .to(".stem-m-2047", { scaleY: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
              .to(
                ".text-m-2047",
                { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
                "<0.1",
              )
              .to({}, { duration: 1.8 });
          }
        }, section);

        const handleResize = () => {
          ScrollTrigger.refresh();
        };

        window.addEventListener("resize", handleResize);

        return () => {
          window.removeEventListener("resize", handleResize);
          ctx.revert();
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story-timeline"
      data-section="journey"
      className={styles.journeySection}
      aria-label="United Thamizhagam FC Multidirectional Journey Roadmap"
    >
      <div ref={stickyStageRef} className={styles.stickyStage}>
        {/* 1. Intro Screen: ONLY "Not just 90 minutes." */}
        <div ref={introOverlayRef} className={styles.introOverlay} aria-label="Journey Overview">
          <div className={styles.introContent}>
            <h2 className={styles.introTitle}>{introTitle}</h2>
            <div className={styles.introArrow} aria-hidden="true">
              ↓
            </div>
          </div>
        </div>

        {/* 2. Pinned Stepped World Stage */}
        <div ref={viewportStageRef} className={styles.viewportStage}>
          <div ref={steppedWorldRef} className={styles.steppedWorld}>
            <svg className={styles.svgLayer} aria-hidden="true">
              <path d={SVG_STRAIGHT_PATH} className={styles.pathBase} />
              <path ref={pathActiveRef} d={SVG_STRAIGHT_PATH} className={styles.pathActive} />
            </svg>

            <div className={styles.leadCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt={imageAlt} draggable={false} className={styles.leadImg} />
              <div className={styles.leadOverlay}>
                <span className={styles.leadPill}>DAY 01 ONWARD • UNITED THAMIZHAGAM FC</span>
                <div>
                  <div className={styles.leadKicker}>THE MISSION</div>
                  <div className={styles.leadHeadline}>
                    Built in Answer to &ldquo;No Football Culture&rdquo;
                  </div>
                </div>
              </div>
            </div>

            {STEPPED_MILESTONES.map((m) => {
              const stemClass =
                m.stemDirection === "up"
                  ? styles.stemVerticalUp
                  : m.stemDirection === "down"
                    ? styles.stemVerticalDown
                    : m.stemDirection === "right"
                      ? styles.stemHorizontalRight
                      : styles.stemHorizontalLeft;

              const dotClass =
                m.stemDirection === "up"
                  ? styles.dotTop
                  : m.stemDirection === "down"
                    ? styles.dotBottom
                    : m.stemDirection === "right"
                      ? styles.dotRight
                      : styles.dotLeft;

              const textClass =
                m.textPlacement === "above"
                  ? styles.textAbove
                  : m.textPlacement === "below"
                    ? styles.textBelow
                    : m.textPlacement === "right"
                      ? styles.textRight
                      : styles.textLeft;

              return (
                <div
                  key={m.id}
                  className={styles.milestoneAnchor}
                  style={{ left: `${m.x}px`, top: `${m.y}px` }}
                >
                  <div className={cn(styles.stemLine, stemClass, `stem-${m.id}`)} />
                  <div className={cn(styles.markerDot, dotClass, `dot-${m.id}`)} />

                  <div className={cn(styles.textGroup, textClass, `text-${m.id}`)}>
                    <h3 className={styles.itemTitle}>
                      {m.year} {m.month}
                    </h3>
                    <div className={styles.itemQuote}>{m.slangQuote}</div>
                    <p className={styles.itemDescription}>{m.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
