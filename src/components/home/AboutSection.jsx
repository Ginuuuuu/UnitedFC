import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ABOUT_DATA } from "@/data/home";
import styles from "./HomeSections.module.css";

export function AboutSection() {
  return (
    <section className="bg-transparent">
      <div
        className={`${styles.container} ${styles.sectionSpace} grid grid-cols-1 items-center gap-10 lg:grid-cols-12`}
      >
        <div className="lg:col-span-5">
          <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-accent">
            {ABOUT_DATA.eyebrow}
          </p>

          <h2 className={`mt-4 font-heading font-bold text-heading ${styles.sectionTitle}`}>
            {ABOUT_DATA.titleLines[0]}
            <br />
            {ABOUT_DATA.titleLines[1]}
          </h2>

          <p className={`mt-4 font-body text-text ${styles.bodyText}`}>{ABOUT_DATA.description}</p>

          <div className="mt-6">
            <Link
              href={ABOUT_DATA.ctaHref}
              className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-accent transition-opacity hover:opacity-80 focus:outline-none"
            >
              <span>{ABOUT_DATA.ctaLabel}</span>
              <ArrowRight size={15} className="text-accent" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className={`${styles.angledFrame} aspect-video w-full`}>
            <Image src={ABOUT_DATA.image} alt={ABOUT_DATA.imageAlt} fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
