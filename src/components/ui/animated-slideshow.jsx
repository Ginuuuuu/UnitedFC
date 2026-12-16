"use client";

import * as React from "react";
import { MotionConfig, motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function buildWordGroups(text) {
  let charOffset = 0;
  return text.split(" ").map((word, wordIndex, arr) => {
    const chars = word.split("").map((char) => {
      const index = charOffset;
      charOffset += 1;
      return { char, index };
    });
    const hasTrailingSpace = wordIndex < arr.length - 1;
    const spaceIndex = hasTrailingSpace ? charOffset++ : null;
    return { word, chars, hasTrailingSpace, spaceIndex };
  });
}

const HoverSliderContext = React.createContext(undefined);

export function useHoverSliderContext() {
  const context = React.useContext(HoverSliderContext);
  if (context === undefined) {
    throw new Error("useHoverSliderContext must be used within a HoverSlider");
  }
  return context;
}

export const HoverSlider = React.forwardRef(
  ({ children, className, slideCount = 0, autoplayMs = 0, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion();
    const [activeSlide, setActiveSlide] = React.useState(0);
    const [prevSlide, setPrevSlide] = React.useState(0);
    const [paused, setPaused] = React.useState(false);

    const changeSlide = React.useCallback((index) => {
      setActiveSlide((current) => {
        if (current === index) {
          return current;
        }
        setPrevSlide(current);
        return index;
      });
    }, []);

    React.useEffect(() => {
      if (!autoplayMs || slideCount <= 1 || paused || prefersReducedMotion) {
        return undefined;
      }

      const timer = window.setInterval(() => {
        setActiveSlide((current) => {
          setPrevSlide(current);
          return (current + 1) % slideCount;
        });
      }, autoplayMs);

      return () => window.clearInterval(timer);
    }, [autoplayMs, slideCount, paused, prefersReducedMotion]);

    return (
      <HoverSliderContext.Provider value={{ activeSlide, prevSlide, changeSlide }}>
        <div
          ref={ref}
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") setPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== "touch") setPaused(false);
          }}
          className={className}
          {...props}
        >
          {children}
        </div>
      </HoverSliderContext.Provider>
    );
  },
);
HoverSlider.displayName = "HoverSlider";

export const TextStaggerHover = React.forwardRef(
  ({ text, index, className, onClick, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion();
    const { activeSlide, changeSlide } = useHoverSliderContext();
    const wordGroups = buildWordGroups(text);
    const isActive = activeSlide === index;

    const handleActivate = () => changeSlide(index);

    return (
      <button
        type="button"
        aria-pressed={isActive}
        className={cn(
          "relative inline-flex min-h-[44px] origin-bottom cursor-pointer flex-wrap items-center overflow-hidden bg-transparent p-0 text-left focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
          className,
        )}
        {...props}
        ref={ref}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") handleActivate();
        }}
        onClick={(e) => {
          handleActivate();
          onClick?.(e);
        }}
      >
        {wordGroups.map((group, groupIndex) => (
          <span key={`${group.word}-${groupIndex}`} className="inline-flex whitespace-nowrap">
            {group.chars.map(({ char, index: charIndex }) => (
              <span key={`${char}-${charIndex}`} className="relative inline-block overflow-hidden">
                <MotionConfig
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          delay: charIndex * 0.025,
                          duration: 0.3,
                          ease: [0.25, 0.46, 0.45, 0.94],
                        }
                  }
                >
                  <motion.span
                    className="inline-block opacity-35"
                    initial={{ y: "0%" }}
                    animate={isActive ? { y: "-110%" } : { y: "0%" }}
                  >
                    {char}
                  </motion.span>

                  <motion.span
                    className="absolute left-0 top-0 inline-block text-primary opacity-100"
                    initial={{ y: "110%" }}
                    animate={isActive ? { y: "0%" } : { y: "110%" }}
                  >
                    {char}
                  </motion.span>
                </MotionConfig>
              </span>
            ))}
            {group.hasTrailingSpace ? (
              <span
                key={`space-${group.spaceIndex}`}
                className="relative inline-block overflow-hidden"
              >
                <span className="inline-block opacity-35">&nbsp;</span>
              </span>
            ) : null}
          </span>
        ))}
      </button>
    );
  },
);
TextStaggerHover.displayName = "TextStaggerHover";

export const clipPathVariants = {
  visible: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  },
  hidden: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)",
  },
};

export const HoverSliderImageWrap = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "grid overflow-hidden [&>*]:col-start-1 [&>*]:col-end-1 [&>*]:row-start-1 [&>*]:row-end-1 [&>*]:size-full",
        className,
      )}
      {...props}
    />
  );
});
HoverSliderImageWrap.displayName = "HoverSliderImageWrap";

export const HoverSliderImage = React.forwardRef(
  ({ index, imageUrl, className, alt = "", ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion();
    const { activeSlide, prevSlide } = useHoverSliderContext();
    const isActive = activeSlide === index;
    const isPrev = prevSlide === index && prevSlide !== activeSlide;

    return (
      <motion.img
        src={imageUrl}
        alt={alt}
        className={cn("inline-block size-full object-cover align-middle", className)}
        style={{ zIndex: isActive ? 20 : isPrev ? 10 : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { ease: [0.33, 1, 0.68, 1], duration: isActive ? 0.8 : 0 }
        }
        variants={clipPathVariants}
        initial={index === 0 ? "visible" : "hidden"}
        animate={isActive || isPrev ? "visible" : "hidden"}
        ref={ref}
        {...props}
      />
    );
  },
);
HoverSliderImage.displayName = "HoverSliderImage";
