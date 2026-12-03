import {
  siAdidas,
  siEmirates,
  siEtihadairways,
  siJeep,
  siNewbalance,
  siNike,
  siPuma,
  siQatarairways,
  siRakuten,
  siSpotify,
} from "simple-icons";
import { FOOTBALL_SPONSORS } from "@/data/home";
import styles from "./HomeSections.module.css";

const SIMPLE_ICON_BY_NAME = {
  ADIDAS: siAdidas,
  NIKE: siNike,
  PUMA: siPuma,
  EMIRATES: siEmirates,
  "QATAR AIRWAYS": siQatarairways,
  "ETIHAD AIRWAYS": siEtihadairways,
  SPOTIFY: siSpotify,
  RAKUTEN: siRakuten,
  "NEW BALANCE": siNewbalance,
  JEEP: siJeep,
};

function SponsorLogoMark({ name }) {
  const simpleIcon = SIMPLE_ICON_BY_NAME[name];

  if (simpleIcon) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6"
        fill="currentColor"
      >
        <path d={simpleIcon.path} />
      </svg>
    );
  }

  if (name === "UMBRO") {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M12 4.5 23 12 12 19.5 1 12 12 4.5Zm0 2.5L4.7 12 12 17l7.3-5L12 7Zm0 2.2L16.1 12 12 14.8 7.9 12 12 9.2Zm0 1.6L10.3 12 12 13.2 13.7 12 12 10.8Z"
        />
      </svg>
    );
  }

  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    >
      <path d="M14.5 4.5C11 2.8 7.5 5 8 8.3c.5 3.1 7.5 4.2 8 7.4.5 3.3-3 5.5-6.5 3.8" />
      <path d="M9.5 4.5C13 2.8 16.5 5 16 8.3c-.5 3.1-7.5 4.2-8 7.4-.5 3.3 3 5.5 6.5 3.8" />
    </svg>
  );
}

function SponsorTrack({ items, reverse = false }) {
  const repeated = [...items, ...items];

  return (
    <div className={styles.marqueeTrackWrap}>
      <div className={reverse ? styles.marqueeTrackReverse : styles.marqueeTrack}>
        {repeated.map((sponsor, index) => (
          <div key={`${sponsor.name}-${index}`} className={styles.sponsorItem}>
            <SponsorLogoMark name={sponsor.name} />
            <span className="font-heading text-lg font-extrabold tracking-tight text-heading sm:text-xl md:text-2xl">
              {sponsor.name}
            </span>
            <span className="font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-text sm:text-xs">
              {sponsor.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SponsorMarqueeSection({ eyebrow = "", className = "" }) {
  return (
    <section
      aria-label={FOOTBALL_SPONSORS.title}
      className={`w-full bg-background py-6 sm:py-8 ${className}`.trim()}
    >
      <div className="mx-auto w-[92%] md:w-[75%]">
        {eyebrow ? (
          <p className="mb-3 text-center font-body text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
            {eyebrow}
          </p>
        ) : null}
        <div className="space-y-4 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:space-y-5">
          <SponsorTrack items={FOOTBALL_SPONSORS.rowOne} />
          <SponsorTrack items={FOOTBALL_SPONSORS.rowTwo} reverse />
        </div>
      </div>
    </section>
  );
}
