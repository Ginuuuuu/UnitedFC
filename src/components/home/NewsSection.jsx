import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NEWS_DATA } from "@/data/home";
import styles from "./HomeSections.module.css";

export function NewsSection() {
  return (
    <section className="bg-background">
      <div className={`${styles.container} ${styles.sectionSpace}`}>
        <div className="flex items-center justify-between gap-4 pb-6">
          <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-heading sm:text-2xl">
            {NEWS_DATA.heading}
          </h2>
          <Link
            href={NEWS_DATA.ctaHref}
            className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-accent transition-opacity hover:opacity-80 focus:outline-none"
          >
            <span>{NEWS_DATA.ctaLabel}</span>
            <ArrowRight size={15} className="text-accent" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-8 md:grid-cols-3">
          {NEWS_DATA.items.map((item) => (
            <article key={item.title} className="bg-transparent">
              <div className={`${styles.editorialMedia} aspect-video w-full`}>
                <Image src={item.image} alt={item.alt} fill className="object-cover" />
              </div>
              <p className="mt-4 font-body text-xs font-medium text-accent">{item.date}</p>
              <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-heading">
                {item.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
