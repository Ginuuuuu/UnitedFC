"use client";

import ApertureCarousel from "@/components/ui/aperture-carousel";
import { ROUTES } from "@/constants";
import { ABOUT_SLIDES } from "@/data/home";

const APERTURE_NEWS_SLIDES = ABOUT_SLIDES.map((slide) => ({
  image: slide.src,
  title: slide.title,
  caption: slide.description,
  alt: slide.imageAlt,
}));

export function NewsApertureSection() {
  return (
    <section
      aria-label="Latest United Thamizhagam FC news showcase"
      className="relative z-20 min-h-[100svh] w-full bg-section"
    >
      <ApertureCarousel
        slides={APERTURE_NEWS_SLIDES}
        height="100svh"
        autoplay={6000}
        duration={1100}
        ink="#fbf7f6"
        actionHref={ROUTES.NEWS}
        actionLabel="Explore Club News →"
        ariaLabel="United Thamizhagam FC club news carousel"
      />
    </section>
  );
}
