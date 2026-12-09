"use client";

import { useEffect } from "react";
import { ImagePlayer } from "@/components/ui/image-player";
import { CLUB_REEL_IMAGES } from "@/data/home";

export function StatsSection() {
  useEffect(() => {
    CLUB_REEL_IMAGES.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  return (
    <section
      aria-label="Club gallery reel"
      className="flex min-h-[100svh] w-full items-center justify-center bg-background px-[var(--section-padding-x)] py-16"
    >
      <div className="relative aspect-video w-[min(88vw,64rem)] max-h-[70svh] overflow-hidden rounded-[2px]">
        <ImagePlayer
          images={CLUB_REEL_IMAGES}
          interval={500}
          alt="United Thamizhagam FC matchday field action moment"
          renderImage={(src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt="United Thamizhagam FC matchday field action moment"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          )}
        />
      </div>
    </section>
  );
}
