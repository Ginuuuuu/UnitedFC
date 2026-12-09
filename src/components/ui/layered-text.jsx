"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";

const DEFAULT_LINES = [
  { top: "\u00A0", bottom: "THAMIZHAGAM" },
  { top: "THAMIZHAGAM", bottom: "PASSION" },
  { top: "PASSION", bottom: "TACTICS" },
  { top: "TACTICS", bottom: "DIVUP5" },
  { top: "DIVUP5", bottom: "CHENNAI" },
  { top: "CHENNAI", bottom: "FOREVER" },
  { top: "FOREVER", bottom: "\u00A0" },
];

export function LayeredText({
  lines = DEFAULT_LINES,
  fontSize = 48,
  fontSizeMd = 30,
  lineHeight = 52,
  lineHeightMd = 32,
  onLineHover,
  className = "",
}) {
  const containerRef = useRef(null);
  const timelineRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const syncViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  const activeHeight = isDesktop ? lineHeight : lineHeightMd;
  const activeFontSize = isDesktop ? fontSize : fontSizeMd;

  const calculateTranslateX = (index) => {
    const baseOffset = isDesktop ? 32 : 16;
    const centerIndex = Math.floor(lines.length / 2);
    return (index - centerIndex) * baseOffset;
  };

  useEffect(() => {
    if (!containerRef.current) {
      return undefined;
    }

    const container = containerRef.current;
    const paragraphs = container.querySelectorAll("p");

    timelineRef.current = gsap.timeline({ paused: true });
    timelineRef.current.to(paragraphs, {
      y: -activeHeight,
      duration: 0.75,
      ease: "power2.out",
      stagger: 0.07,
    });

    const handleMouseEnter = () => {
      timelineRef.current?.play();
    };

    const handleMouseLeave = () => {
      timelineRef.current?.reverse();
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      timelineRef.current?.kill();
    };
  }, [lines, activeHeight]);

  return (
    <div
      ref={containerRef}
      className={`mx-auto cursor-pointer select-none py-6 font-heading font-extrabold uppercase tracking-[-2px] text-heading antialiased ${className}`}
      style={{ fontSize: `${activeFontSize}px` }}
    >
      <ul className="m-0 flex list-none flex-col items-center p-0">
        {lines.map((line, index) => {
          const translateX = calculateTranslateX(index);
          const isEven = index % 2 === 0;
          return (
            <li
              key={`${line.top}-${line.bottom}-${index}`}
              onMouseEnter={() => onLineHover?.(index)}
              className="relative overflow-hidden transition-colors hover:text-primary"
              style={{
                height: `${activeHeight}px`,
                transform: `translateX(${translateX}px) skew(${isEven ? "60deg, -30deg" : "0deg, -30deg"}) scaleY(${isEven ? "0.66667" : "1.33333"})`,
              }}
            >
              <p
                className="m-0 whitespace-nowrap px-[14px] align-top"
                style={{
                  height: `${activeHeight}px`,
                  lineHeight: `${activeHeight}px`,
                }}
              >
                {line.top}
              </p>
              <p
                className="m-0 whitespace-nowrap px-[14px] align-top text-primary"
                style={{
                  height: `${activeHeight}px`,
                  lineHeight: `${activeHeight}px`,
                }}
              >
                {line.bottom}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
