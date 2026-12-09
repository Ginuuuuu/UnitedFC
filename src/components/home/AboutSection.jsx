"use client";

import { LayeredText } from "@/components/ui/layered-text";

const LAYERED_CLUB_LINES = [
  { top: "\u00A0", bottom: "THAMIZHAGAM" },
  { top: "THAMIZHAGAM", bottom: "GRASSROOTS" },
  { top: "GRASSROOTS", bottom: "DIVUP" },
  { top: "DIVUP", bottom: "ENOMOTIA" },
  { top: "ENOMOTIA", bottom: "TAMIL NADU" },
  { top: "TAMIL NADU", bottom: "FOREVER" },
  { top: "FOREVER", bottom: "\u00A0" },
];

export function AboutSection() {
  return (
    <section
      aria-label="United Thamizhagam FC identity showcase"
      className="relative z-20 flex min-h-[90svh] w-full items-center justify-center bg-section px-[var(--section-padding-x)] py-20"
    >
      <div className="mx-auto flex w-full max-w-[var(--container-max)] items-center justify-center">
        <LayeredText
          lines={LAYERED_CLUB_LINES}
          fontSize={64}
          fontSizeMd={34}
          lineHeight={60}
          lineHeightMd={34}
        />
      </div>
    </section>
  );
}
