import { Trophy } from "lucide-react";
import { FOOTBALL_SPONSORS } from "@/data/home";
import styles from "./HomeSections.module.css";

function SponsorTrack({ items, reverse = false }) {
  const repeated = [...items, ...items];

  return (
    <div className={styles.marqueeTrackWrap}>
      <div className={reverse ? styles.marqueeTrackReverse : styles.marqueeTrack}>
        {repeated.map((sponsor, index) => (
          <div key={`${sponsor.name}-${index}`} className={styles.sponsorItem}>
            <Trophy size={26} className="shrink-0 text-accent" aria-hidden="true" />
            <span className="font-heading text-3xl font-extrabold tracking-tight text-heading sm:text-5xl md:text-6xl">
              {sponsor.name}
            </span>
            <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-text sm:text-sm">
              {sponsor.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SponsorMarqueeSection() {
  return (
    <section
      aria-label={FOOTBALL_SPONSORS.title}
      className="flex min-h-[80svh] w-full flex-col justify-center bg-background py-16"
    >
      <div className="mx-auto w-[92%] md:w-[60%]">
        <div className="space-y-14 overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <SponsorTrack items={FOOTBALL_SPONSORS.rowOne} />
          <SponsorTrack items={FOOTBALL_SPONSORS.rowTwo} reverse />
        </div>
      </div>
    </section>
  );
}
