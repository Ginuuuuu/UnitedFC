import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HERO_DATA } from "@/data/home";
import styles from "./HomeSections.module.css";

export function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <Image
        src={HERO_DATA.image}
        alt={HERO_DATA.imageAlt}
        fill
        priority
        sizes="100vw"
        className={styles.heroBackgroundImage}
      />

      <div className={styles.heroMaroonOverlay} aria-hidden="true" />

      <div className={`relative z-10 ${styles.container} ${styles.sectionSpace}`}>
        <div className="max-w-2xl">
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
          <p className={`mt-5 font-body text-text ${styles.bodyText}`}>{HERO_DATA.subtitle}</p>
          <div className="mt-8">
            <Link
              href={HERO_DATA.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-body text-sm font-semibold text-heading transition-colors hover:bg-primary-hover focus:outline-none"
            >
              <span>{HERO_DATA.ctaLabel}</span>
              <ArrowRight size={16} className="text-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
