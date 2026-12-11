"use client";

import { ArrowRight, ArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FlipText } from "@/components/ui/FlipText";
import { ENOMOTIA_URL, ROUTES } from "@/constants";
import styles from "./Footer.module.css";

const LEFT_LINKS = [
  { label: "Home", href: ROUTES.HOME },
  { label: "Story & Journey", href: ROUTES.STORY },
  { label: "Founding Team", href: ROUTES.FOUNDING_TEAM },
  { label: "Squad", href: ROUTES.SQUAD },
  { label: "Matches", href: ROUTES.MATCHES },
  { label: "DIVUP", href: ROUTES.DIVUP },
  { label: "News", href: ROUTES.NEWS },
  { label: "Contact Us", href: ROUTES.CONTACT },
];

const RIGHT_LINKS = [
  { label: "100% Fan-Owned", href: ROUTES.FAN_OWNED },
  { label: "Transparency Report", href: `${ROUTES.FAN_OWNED}#transparency-report` },
  { label: "Join the Club", href: ROUTES.JOIN },
  { label: "Community Voting", href: ROUTES.COMMUNITY },
  { label: "Volunteers", href: `${ROUTES.CONTACT}#volunteers` },
  { label: "Cookies Policy", href: ROUTES.COOKIES },
  { label: "Privacy Policy", href: ROUTES.PRIVACY },
  { label: "Terms of Service", href: ROUTES.TERMS },
];

const SOCIALS = [
  { label: "X", href: "https://x.com" },
  { label: "LI", href: "https://linkedin.com" },
  { label: "IG", href: "https://instagram.com" },
  { label: "FB", href: "https://facebook.com" },
  { label: "WA", href: ROUTES.CONTACT },
];

const HALFTONE_RINGS = [
  { r: 30, count: 24, dot: 1.5, opacity: 0.35 },
  { r: 23, count: 18, dot: 1.4, opacity: 0.5 },
  { r: 16, count: 12, dot: 1.25, opacity: 0.65 },
  { r: 9, count: 8, dot: 1.1, opacity: 0.8 },
];

function HalftoneRadialBurst() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 68 68"
      className="h-14 w-14 shrink-0 text-primary sm:h-16 sm:w-16"
      fill="currentColor"
    >
      {HALFTONE_RINGS.map((ring) =>
        Array.from({ length: ring.count }, (_, idx) => {
          const angle = (idx / ring.count) * Math.PI * 2;
          const cx = (34 + Math.cos(angle) * ring.r).toFixed(2);
          const cy = (34 + Math.sin(angle) * ring.r).toFixed(2);
          return (
            <circle
              key={`${ring.r}-${idx}`}
              cx={cx}
              cy={cy}
              r={ring.dot}
              fillOpacity={ring.opacity}
            />
          );
        }),
      )}
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");

  if (pathname?.startsWith(`${ROUTES.SQUAD}/`)) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className={styles.footer}>
      {/* Upper Band: Newsletter + Two Link Columns & Socials */}
      <div className={styles.upperBand}>
        <div className={`${styles.container} grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10`}>
          {/* Left: Newsletter */}
          <div className="lg:col-span-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-heading text-3xl font-extrabold leading-[1.02] tracking-tight text-heading sm:text-4xl">
                  Keep you in
                  <br />
                  the loop.
                </h2>
                <p className="mt-3 max-w-xs font-body text-xs leading-relaxed text-text sm:text-sm">
                  Get the latest match logs &amp; club dispatches directly in your inbox.{" "}
                  <span className="text-primary">*</span>
                </p>
              </div>
              <HalftoneRadialBurst />
            </div>

            {subscribed ? (
              <p className="mt-6 font-body text-sm font-semibold text-primary">
                Locked in. Matchday updates are heading your way.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-6">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Enter your email
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  className="w-full rounded-md bg-background/75 px-3.5 py-3 font-body text-sm text-heading placeholder:text-text/70 transition-colors focus:bg-background focus:outline-none"
                />
                {emailError ? (
                  <p className="mt-2 font-body text-xs text-primary">{emailError}</p>
                ) : null}
                <button
                  type="submit"
                  className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-subheading text-xs font-bold uppercase tracking-[0.16em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none"
                >
                  <span>Join Our Newsletter</span>
                  <ArrowRight size={14} className="text-accent" aria-hidden="true" />
                </button>
              </form>
            )}

            <div className="mt-3 space-y-1 font-body text-[11px] text-text/80">
              <p>
                By submitting, you agree to our{" "}
                <Link href={ROUTES.TERMS} className="text-primary hover:underline">
                  Terms
                </Link>{" "}
                &amp;{" "}
                <Link href={ROUTES.PRIVACY} className="text-primary hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <p>
                <span className="text-primary">*</span> No spam, just real football updates.
              </p>
            </div>
          </div>

          {/* Right: 2 Navigation Columns + Social Bar aligned identically with Lower Band */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:col-start-8">
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-8 sm:gap-12">
              <ul className="flex flex-col gap-3">
                {LEFT_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`group inline-flex font-subheading text-xs font-semibold uppercase tracking-[0.12em] text-heading focus:outline-none ${styles.footerLinkUnderline}`}
                    >
                      <FlipText text={item.label} />
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="flex flex-col gap-3">
                {RIGHT_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={`group inline-flex font-subheading text-xs font-semibold uppercase tracking-[0.12em] text-heading focus:outline-none ${styles.footerLinkUnderline}`}
                    >
                      <FlipText text={item.label} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-body text-xs font-medium text-text sm:text-sm">
                Follow us on socials
              </span>

              <div className="flex items-center gap-4">
                {SOCIALS.map((social) =>
                  social.href.startsWith("http") ? (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex font-subheading text-xs font-bold uppercase tracking-[0.1em] text-primary focus:outline-none sm:text-sm ${styles.footerLinkUnderline}`}
                    >
                      <FlipText text={social.label} accentOnHover={false} />
                    </a>
                  ) : (
                    <Link
                      key={social.label}
                      href={social.href}
                      className={`group inline-flex font-subheading text-xs font-bold uppercase tracking-[0.1em] text-primary focus:outline-none sm:text-sm ${styles.footerLinkUnderline}`}
                    >
                      <FlipText text={social.label} accentOnHover={false} />
                    </Link>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Band: Brand Wordmark Split + Ground/Online/Contact Details + Scroll Top */}
      <div className={styles.lowerBand}>
        <div className={`${styles.container} grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10`}>
          {/* Left: Brand Lockup & Copyright */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="w-full max-w-xs pt-1">
                <p className="font-body text-xs font-medium leading-snug text-heading sm:text-sm">
                  Grassroots ambition that connects,
                  <br />
                  competes and endures.
                </p>
              </div>

              <p className="mt-5 font-heading text-4xl font-extrabold leading-none tracking-[-0.04em] sm:text-5xl">
                <span className="text-primary">Thamizhagam</span>
                <span className="text-heading">FC</span>
              </p>

              <div className="mt-5 flex items-center gap-3.5">
                <div className="relative h-9 w-20 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src="/images/news-pitch.jpg"
                    alt="United Thamizhagam FC grassroots pitch"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <p className="max-w-[15rem] font-body text-[11px] leading-snug text-text">
                  A structured football club built for talent, discipline, and Project 2047
                  heritage.
                </p>
              </div>
            </div>

            <p className="mt-8 font-body text-[11px] font-medium text-text/80">
              &copy; {new Date().getFullYear()}{" "}
              <a
                href={ENOMOTIA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline decoration-primary/45 underline-offset-4 transition-opacity hover:opacity-80 focus:outline-none"
              >
                ENOMOTIA
              </a>{" "}
              &mdash; All rights reserved.
            </p>
          </div>

          {/* Right: Ground / Online / Hotline / Up Arrow aligned straight under nav columns */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:col-start-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="pt-1">
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-text/75">
                  Ground
                </p>
                <div className="mt-3 space-y-0.5 font-body text-xs leading-relaxed text-heading/90 sm:text-sm">
                  <p>United Thamizhagam FC.</p>
                  <p>Chennai Grassroots Complex</p>
                  <p>Tamil Nadu 600001</p>
                </div>
              </div>

              <div className="pt-1">
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-text/75">
                  Online
                </p>
                <p className="mt-3">
                  <a
                    href="mailto:hello@unitedfc.club"
                    className="font-body text-xs font-semibold text-primary transition-opacity hover:opacity-80 focus:outline-none sm:text-sm"
                  >
                    hello@unitedfc.club
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-end justify-between gap-6">
              <div className="w-full max-w-xs pt-1">
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.18em] text-text/75">
                  Club Desk
                </p>
                <p className="mt-3 font-subheading text-2xl font-bold tracking-tight text-text sm:text-3xl">
                  +91 (44) 2047-011
                </p>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to Top"
                className="inline-flex cursor-pointer items-center justify-center p-2 text-primary transition-transform duration-200 hover:-translate-y-1 focus:outline-none"
              >
                <ArrowUp size={26} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
