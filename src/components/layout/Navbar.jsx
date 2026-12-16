"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FlipText } from "@/components/ui/FlipText";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./Navbar.module.css";

function isRouteActive(pathname, href) {
  if (href === ROUTES.HOME) {
    return pathname === ROUTES.HOME;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar({ items = mainNavigation }) {
  const pathname = usePathname();
  const [openForPathname, setOpenForPathname] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const navRef = useRef(null);

  const mobileMenuOpen = openForPathname === pathname;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && mobileMenuOpen) {
        setOpenForPathname(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleClickOutside = (event) => {
      if (
        navRef.current &&
        event.target instanceof Node &&
        !navRef.current.contains(event.target)
      ) {
        setOpenForPathname(null);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setOpenForPathname((previous) => (previous === pathname ? null : pathname));
  };

  const closeMobileMenu = () => {
    setOpenForPathname(null);
  };

  const navAnimation = prefersReducedMotion
    ? { initial: false, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
      };

  return (
    <header
      className={`${styles.navbarWrapper} ${mobileMenuOpen ? styles.navbarWrapperOpen : ""} hero-original-typography`}
      ref={navRef}
    >
      <motion.nav
        className={styles.island}
        data-site-nav-inner=""
        aria-label="Main navigation"
        {...navAnimation}
      >
        <Link
          href={ROUTES.HOME}
          onClick={closeMobileMenu}
          data-site-nav-logo=""
          className={styles.brandLogo}
          aria-label={`${siteConfig.name} Home`}
        >
          <span className={styles.brandName}>{siteConfig.name}</span>
        </Link>

        <div className={styles.rightGroup}>
          <ul className={`${styles.navList} ${styles.desktopNav}`}>
            {items.map((item) => {
              const active = isRouteActive(pathname, item.href);

              return (
                <li key={item.href} className={styles.navItem}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group ${styles.navLink} ${active ? styles.navLinkActive : ""}`.trim()}
                  >
                    <FlipText text={item.label} />
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className={styles.mobileMenuButton}
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-dropdown"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.div
              id="mobile-nav-dropdown"
              className={`${styles.mobileDropdown} ${styles.mobileDropdownOpen}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              {items.map((item) => {
                const active = isRouteActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    aria-current={active ? "page" : undefined}
                    className={`group ${styles.mobileNavLink} ${active ? styles.mobileNavLinkActive : ""}`.trim()}
                  >
                    <FlipText text={item.label} />
                  </Link>
                );
              })}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
