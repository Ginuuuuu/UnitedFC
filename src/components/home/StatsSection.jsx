import Image from "next/image";
import { CLUB_STATS } from "@/data/home";
import styles from "./HomeSections.module.css";

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 opacity-15 md:block"
        aria-hidden="true"
      >
        <Image src="/images/crest-watermark.svg" alt="" width={220} height={220} />
      </div>

      <div className={`relative ${styles.container} py-12`}>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {CLUB_STATS.map((stat) => (
            <div key={stat.label} className="py-4 text-center sm:px-8 sm:py-2">
              <p className={`font-sports tracking-wide text-accent ${styles.statValue}`}>
                {stat.value}
              </p>
              <p className="mt-2 font-body text-sm font-medium text-text">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
