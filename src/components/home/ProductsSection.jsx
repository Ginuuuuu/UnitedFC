"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { CLUB_PRODUCTS } from "@/data/home";

export function ProductsSection() {
  const { items } = CLUB_PRODUCTS;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      aria-label="Official club kits and jerseys"
      className="relative z-20 flex min-h-[100svh] w-full flex-col items-center justify-between bg-section px-[var(--section-padding-x)] py-16 md:py-20"
    >
      <div className="flex flex-1 w-full max-w-4xl items-center justify-between gap-4 sm:gap-10">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous jersey"
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-heading transition-colors hover:text-primary focus:outline-none"
        >
          <ChevronLeft size={34} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div className="relative h-[54svh] w-full max-w-[30rem] sm:h-[62svh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                unoptimized
                priority
                sizes="(max-width: 768px) 80vw, 480px"
                className="object-contain drop-shadow-[0_28px_52px_rgba(34,30,30,0.18)]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next jersey"
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-heading transition-colors hover:text-primary focus:outline-none"
        >
          <ChevronRight size={34} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Center: Only Jersey Name */}
      <h2 className="mt-4 text-center font-heading text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
        {current.name}
      </h2>
    </section>
  );
}
