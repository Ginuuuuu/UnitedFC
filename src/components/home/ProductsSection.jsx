"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
  const pointerStartRef = useRef(null);
  const didSwipeRef = useRef(false);

  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handlePointerDown = (e) => {
    didSwipeRef.current = false;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didSwipeRef.current = true;
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const handlePointerCancel = () => {
    pointerStartRef.current = null;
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
      <div className="flex w-full max-w-4xl flex-1 items-center justify-between gap-1 sm:gap-10">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous jersey"
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-heading transition-colors hover:text-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <ChevronLeft size={34} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          className="relative h-[54svh] w-full max-w-[30rem] touch-pan-y sm:h-[62svh]"
        >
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
              onClick={() => {
                if (didSwipeRef.current) {
                  didSwipeRef.current = false;
                  return;
                }
                setModalOpen(true);
              }}
              aria-label={`Open ${current.name} details`}
              className="relative block h-full w-full cursor-pointer rounded-2xl bg-transparent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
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
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-heading transition-colors hover:text-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <ChevronRight size={34} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Center: Only Jersey Name (also opens product card) */}
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-transparent px-3 py-2 text-center font-subheading text-2xl font-extrabold tracking-tight text-heading transition-colors hover:text-maroon focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:text-3xl"
      >
        {current.name}
      </button>

      {/* Product Orbit Detail Overlay */}
      <AnimatePresence>
        {modalOpen ? (
          <ProductDetailModal
            key="product-detail-modal"
            current={current}
            items={items}
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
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
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function ProductDetailModal({
  current,
  items,
  activeIndex,
  onChangeIndex,
  onClose,
  onPlay,
  onOrder,
}) {
  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${current.name} product card`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[400] flex items-center justify-center bg-text/55 p-3 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[1040px] overflow-hidden rounded-[28px] bg-background shadow-[0_32px_90px_rgba(34, 30, 30,0.35)]"
      >
        <DishOrbitCarousel
          dishes={items}
          initialIndex={activeIndex}
          height="min(88svh, 640px)"
          enableScroll={false}
          onChange={onChangeIndex}
          onClose={onClose}
          onPlay={onPlay}
          onOrder={onOrder}
        />
      </motion.div>
    </motion.div>,
    document.body,
  );
}
