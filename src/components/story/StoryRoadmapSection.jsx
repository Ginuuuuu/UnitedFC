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
  // 1. Horizontal Phase (2001 - 2012) along Y = 420
  {
    id: "m-2001",
    year: "2001",
    month: "May",
    title: "Chennai Clay Roots",
    slangQuote: "“Modhal Kick — Oru stitched ball, pathinoru jodi boots, ellam red-clay pitch-la!”",
    content:
      "First kickabout on red-clay grounds in Chennai. Seven founding players unite behind one badge and pre-sunrise sessions.",
    x: 420,
    y: 420,
    stemDirection: "up",
    textPlacement: "above",
    isInitialVisible: true,
  },
  {
    id: "m-2006",
    year: "2006",
    month: "December",
    title: "District Senior Shield",
    slangQuote: "“Floodlight Roar — Aaru knockout matches unbeaten, full supporter terrace!”",
    content:
      "Lifted the District Senior Shield unbeaten under floodlights and established our permanent Saturday matchday ground.",
    x: 800,
    y: 420,
    stemDirection: "down",
    textPlacement: "below",
    isInitialVisible: true,
  },
  {
    id: "m-2012",
    year: "2012",
    month: "March",
    title: "Youth Pathway Opened",
    slangQuote: "“Thalaimurai Pathway — U-13, U-15, U-18 ellam oru UnitedFC identity keezha!”",
    content:
      "Opened the UnitedFC Youth Pathway across Chennai neighbourhoods, developing homegrown talent into first-team starters.",
    x: 1200,
    y: 420,
    stemDirection: "up",
    textPlacement: "above",
  },

  // 2. Straight Downward Vertical Phase along X = 1200
  {
    id: "m-2018",
    year: "2018",
    month: "October",
    title: "State Amateur Semi-Finals",
    slangQuote: "“Ninety Minutes Full Press — Shortcuts illama semi-finals varaikkum poraattam!”",
    content:
      "Reached the State Amateur Cup semi-finals powered by a core squad forged inside our own high-tempo conditioning blocks.",
    x: 1200,
    y: 620,
    stemDirection: "right",
    textPlacement: "right",
  },
  {
    id: "m-2022",
    year: "2022",
    month: "August",
    title: "DIVUP Five-Tier Blueprint",
    slangQuote: "“Merit Over Hype — Match logs-um verified minutes-um dhaan selection!”",
    content:
      "Drafted the five-division DIVUP progression framework with transparent player logs and structured ten-match blocks.",
    x: 1200,
    y: 800,
    stemDirection: "left",
    textPlacement: "left",
  },

  // 3. Straight Sideward Horizontal Phase along Y = 920
  {
    id: "m-2026",
    year: "2026",
    month: "Season 1",
    title: "Inaugural DIVUP5 Kickoff",
    slangQuote: "“DIVUP5 Ready — United Thamizhagam FC official league charge thodangudhu!”",
    content:
      "Inaugural ten-match DIVUP5 campaign backed by front-office governance, volunteer crews, and ENOMOTIA squad analytics.",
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
    slangQuote: "“United Forever — Grassroots clay-la irundhu permanent CFA football institution!”",
    content:
      "Long-horizon roadmap turning Chennai football passion into a permanent, league-ready club institution.",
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

    mm.add("(min-width: 769px)", () => {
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
          .to(".text-m-2012", { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, "<0.1")
          .to(world, { x: -650, y: -420, duration: 3.5 })
          .to(pathActive, { strokeDashoffset: pathLength * 0.34, duration: 3.5 }, "<")
          .to(".dot-m-2018", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.0")
          .to(".stem-m-2018", { scaleX: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
          .to(".text-m-2018", { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, "<0.1")
          .to(".dot-m-2022", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.4")
          .to(".stem-m-2022", { scaleX: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
          .to(".text-m-2022", { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, "<0.1")
          .to(world, { x: -1580, y: -480, duration: 4.5 })
          .to(pathActive, { strokeDashoffset: 0, duration: 4.5 }, "<")
          .to(".dot-m-2026", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.4")
          .to(".stem-m-2026", { scaleY: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
          .to(".text-m-2026", { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, "<0.1")
          .to(".dot-m-2047", { scale: 1, duration: 0.35, ease: "back.out(2)" }, "<1.6")
          .to(".stem-m-2047", { scaleY: 1, duration: 0.35, ease: "power1.out" }, "<0.05")
          .to(".text-m-2047", { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, "<0.1")
          .to({}, { duration: 2.2 });
      }, section);

      return () => ctx.revert();
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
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
              <div className={styles.leadOverlay} aria-hidden="true">
                <span className={styles.leadPill}>EST. 2001 • UNITEDFC</span>
                <div>
                  <div className={styles.leadKicker}>THE JOURNEY</div>
                  <div className={styles.leadHeadline}>
                    From Chennai Clay to CFA League Ambition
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

      {/* Mobile Vertical Timeline Stage */}
      <div className={styles.mobileTimelineStage}>
        <div className={styles.mobileIntro}>
          <h2 className={styles.mobileTitle}>{introTitle}</h2>
          <div className={styles.mobileArrow} aria-hidden="true">
            ↓
          </div>
        </div>

        <div className={styles.mobileLeadCard}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl} alt={imageAlt} draggable={false} className={styles.mobileLeadImg} />
          <div className={styles.mobileLeadOverlay}>
            <span className={styles.mobileLeadPill}>EST. 2001 • UNITEDFC</span>
            <div>
              <div className={styles.mobileLeadKicker}>THE JOURNEY</div>
              <div className={styles.mobileLeadHeadline}>
                From Chennai Clay to CFA League Ambition
              </div>
            </div>
          </div>
        </div>

        <div className={styles.mobileTimelineList}>
          <div className={styles.mobileVerticalLine} aria-hidden="true" />
          {STEPPED_MILESTONES.map((m) => (
            <div key={m.id} className={styles.mobileMilestoneItem}>
              <div className={styles.mobileMarkerDot} aria-hidden="true" />
              <div className={styles.mobileCardContent}>
                <div className={styles.mobileCardMeta}>
                  <span className={styles.mobileYear}>{m.year}</span>
                  <span className={styles.mobileMonth}>{m.month}</span>
                </div>
                <h3 className={styles.mobileMilestoneTitle}>{m.title}</h3>
                <div className={styles.mobileSlangQuote}>{m.slangQuote}</div>
                <p className={styles.mobileMilestoneDesc}>{m.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
