"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FirstSectionFadeUp } from "@/components/layout/SectionTransition";
import { HERO_DATA } from "@/data/home";
import styles from "./HomeSections.module.css";

export function HeroSection() {
  return (
    <section className={styles.heroSection}>
      {/* Background media slot reserved for full-bleed hero video */}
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
