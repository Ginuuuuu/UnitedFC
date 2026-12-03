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
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-text/75">
                {column.heading}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={`${column.heading}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="group inline-flex font-body text-xs font-medium uppercase tracking-[0.08em] text-heading focus:outline-none"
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

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-body text-[11px] font-medium uppercase tracking-[0.12em] text-text">
            &copy; {new Date().getFullYear()} {siteConfig.name} &middot; All Rights Reserved
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-heading focus:outline-none"
          >
            <FlipText text="Back to Top" />
            <ArrowUp size={13} className="text-accent" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
