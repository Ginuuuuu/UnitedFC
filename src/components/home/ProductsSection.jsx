"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import DishOrbitCarousel from "@/components/ui/dish-orbit-carousel";
import { ROUTES } from "@/constants";
import { CLUB_PRODUCTS } from "@/data/home";

const slideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? 180 : -180,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction >= 0 ? -180 : 180,
    opacity: 0,
  }),
};

export function ProductsSection() {
  const router = useRouter();
  const { items } = CLUB_PRODUCTS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  useEffect(() => {
    if (!modalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  return (
    <section
      aria-label="Official club kits and jerseys"
      className="relative z-20 flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-section px-[var(--section-padding-x)] py-16 md:py-20"
    >
      <div className="flex w-full max-w-4xl flex-1 items-center justify-between gap-4 sm:gap-10">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous jersey"
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-heading transition-colors hover:text-primary focus:outline-none"
        >
          <ChevronLeft size={34} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div className="relative h-[54svh] w-full max-w-[30rem] sm:h-[62svh]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.button
              key={current.id}
              type="button"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setModalOpen(true)}
              aria-label={`Open ${current.name} details`}
              className="relative block h-full w-full cursor-pointer bg-transparent focus:outline-none"
            >
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                unoptimized
                priority
                sizes="(max-width: 768px) 80vw, 480px"
                className="object-contain transition-transform duration-300 hover:scale-[1.03]"
              />
            </motion.button>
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

      {/* Bottom Center: Only Jersey Name (also opens product card) */}
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="mt-4 cursor-pointer bg-transparent text-center font-subheading text-2xl font-extrabold tracking-tight text-heading transition-colors hover:text-primary focus:outline-none sm:text-3xl"
      >
        {current.name}
      </button>

      {/* Product Orbit Detail Overlay */}
      <AnimatePresence>
        {modalOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${current.name} product card`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-text/55 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[1040px] overflow-hidden rounded-[28px] bg-background shadow-[0_32px_90px_rgba(34,30,30,0.35)]"
            >
              <DishOrbitCarousel
                dishes={items}
                initialIndex={activeIndex}
                height="min(88svh, 640px)"
                enableScroll={false}
                onChange={(idx) => setActiveIndex(idx)}
                onClose={() => setModalOpen(false)}
                onPlay={() => {
                  setModalOpen(false);
                  router.push(ROUTES.STORY);
                }}
                onOrder={() => {
                  setModalOpen(false);
                  router.push(ROUTES.CONTACT);
                }}
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
