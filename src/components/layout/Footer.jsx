"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { FlipText } from "@/components/ui/FlipText";
import { footerColumns } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import styles from "./Footer.module.css";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <nav aria-label="Footer navigation" className={styles.columnsGrid}>
          {footerColumns.map((column) => (
            <div key={column.heading}>
              <p className="font-body text-xs font-bold uppercase tracking-[0.16em] text-text sm:text-sm">
                {column.heading}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={`${column.heading}-${link.label}`}>
                    <Link
                      href={link.href}
                      className={`group inline-flex font-heading text-base font-bold uppercase tracking-[0.06em] text-heading focus:outline-none sm:text-lg ${styles.footerLinkUnderline}`}
                    >
                      <FlipText text={link.label} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className={styles.wordmarkWrap} aria-hidden="true">
          <p className={styles.wordmark}>{siteConfig.name}</p>
        </div>

        <div className={styles.bottomBar}>
          <p className="font-body text-xs font-medium uppercase tracking-[0.12em] text-text sm:text-sm">
            &copy; {new Date().getFullYear()} {siteConfig.name} &middot; All Rights Reserved
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className={`group inline-flex cursor-pointer items-center gap-2 font-heading text-sm font-bold uppercase tracking-[0.12em] text-heading focus:outline-none sm:text-base ${styles.footerLinkUnderline}`}
          >
            <FlipText text="Back to Top" />
            <ArrowUp size={15} className="text-accent" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
