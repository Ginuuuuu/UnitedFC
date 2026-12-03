"use client";

import Image from "next/image";
import { ImagePlayer } from "@/components/ui/image-player";
import { CLUB_REEL_IMAGES } from "@/data/home";

export function StatsSection() {
  return (
    <section
      aria-label="Club gallery reel"
      className="flex min-h-[100svh] w-full items-center justify-center bg-background px-[var(--section-padding-x)] py-16"
    >
      <div className="relative aspect-square w-[min(82vw,66svh)] overflow-hidden rounded-[2px]">
        <ImagePlayer
          images={CLUB_REEL_IMAGES}
          interval={650}
          alt="UnitedFC club moments reel"
          renderImage={(src, index) => (
            <Image
              key={`${src}-${index}`}
              src={src}
              alt="UnitedFC matchday and training moment"
              fill
              sizes="(max-width: 768px) 82vw, 66vh"
              className="object-cover"
            />
          )}
        />
      </div>
    </section>
  );
}
