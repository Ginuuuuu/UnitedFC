import Image from "next/image";
import { cn } from "@/lib/utils";

const COLLAGE_PRESETS = {
  // Overlapping multi-row pyramid showcase (matching Reference collage aesthetic)
  showcase: [
    {
      src: "/images/footer/player-8.png",
      width: 521,
      height: 1138,
      cls: "relative z-10 -mr-10 h-[185px] min-[360px]:h-[220px] w-auto sm:-mr-14 sm:h-[280px] lg:h-[260px] xl:h-[295px] 2xl:h-[320px]",
    },
    {
      src: "/images/footer/player-1.png",
      width: 497,
      height: 1044,
      cls: "relative z-20 -mr-10 h-[205px] min-[360px]:h-[240px] w-auto sm:-mr-14 sm:h-[310px] lg:h-[285px] xl:h-[325px] 2xl:h-[350px]",
    },
    {
      src: "/images/footer/player-4.png",
      width: 600,
      height: 959,
      cls: "relative z-40 -mx-6 h-[140px] min-[360px]:h-[165px] w-auto sm:-mx-10 sm:h-[205px] lg:h-[185px] xl:h-[210px] 2xl:h-[225px]",
    },
    {
      src: "/images/footer/player-6.png",
      width: 532,
      height: 1034,
      cls: "relative z-20 -ml-10 h-[195px] min-[360px]:h-[230px] w-auto sm:-ml-14 sm:h-[295px] lg:h-[275px] xl:h-[310px] 2xl:h-[335px]",
    },
    {
      src: "/images/footer/player-7.png",
      width: 571,
      height: 985,
      cls: "relative z-10 -ml-10 hidden h-[180px] min-[360px]:h-[215px] w-auto sm:block sm:-ml-14 sm:h-[275px] lg:h-[255px] xl:h-[290px] 2xl:h-[315px]",
    },
  ],
  "showcase-large": [
    {
      src: "/images/footer/player-8.png",
      width: 521,
      height: 1138,
      cls: "relative z-10 -mr-12 h-[210px] min-[360px]:h-[245px] w-auto sm:-mr-16 sm:h-[320px] lg:-mr-20 lg:h-[360px] xl:-mr-24 xl:h-[430px] 2xl:h-[490px]",
    },
    {
      src: "/images/footer/player-1.png",
      width: 497,
      height: 1044,
      cls: "relative z-20 -mr-12 h-[235px] min-[360px]:h-[270px] w-auto sm:-mr-16 sm:h-[355px] lg:-mr-20 lg:h-[395px] xl:-mr-24 xl:h-[470px] 2xl:h-[535px]",
    },
    {
      src: "/images/footer/player-4.png",
      width: 600,
      height: 959,
      cls: "relative z-40 -mx-8 h-[160px] min-[360px]:h-[185px] w-auto sm:-mx-12 sm:h-[235px] lg:-mx-14 lg:h-[260px] xl:-mx-16 xl:h-[310px] 2xl:h-[350px]",
    },
    {
      src: "/images/footer/player-6.png",
      width: 532,
      height: 1034,
      cls: "relative z-20 -ml-12 h-[225px] min-[360px]:h-[260px] w-auto sm:-ml-16 sm:h-[340px] lg:-ml-20 lg:h-[380px] xl:-ml-24 xl:h-[450px] 2xl:h-[515px]",
    },
    {
      src: "/images/footer/player-7.png",
      width: 571,
      height: 985,
      cls: "relative z-10 -ml-12 hidden h-[205px] min-[360px]:h-[240px] w-auto sm:block sm:-ml-16 sm:h-[315px] lg:-ml-20 lg:h-[355px] xl:-ml-24 xl:h-[420px] 2xl:h-[480px]",
    },
  ],
  "card-0": [
    {
      src: "/images/footer/player-9.png",
      width: 711,
      height: 875,
      cls: "relative z-10 -mr-8 h-[165px] w-auto sm:h-[195px] lg:-mr-12 lg:h-[165px] xl:-mr-8 xl:h-[175px] 2xl:h-[195px]",
    },
    {
      src: "/images/footer/player-1.png",
      width: 497,
      height: 1044,
      cls: "relative z-30 -mx-4 h-[195px] w-auto sm:h-[225px] lg:-mx-6 lg:h-[195px] xl:-mx-4 xl:h-[205px] 2xl:h-[225px]",
    },
    {
      src: "/images/footer/player-2.png",
      width: 615,
      height: 978,
      cls: "relative z-20 -ml-8 h-[170px] w-auto sm:h-[200px] lg:-ml-12 lg:h-[170px] xl:-ml-8 xl:h-[180px] 2xl:h-[200px]",
    },
  ],
  "card-1": [
    {
      src: "/images/footer/player-10.png",
      width: 485,
      height: 1155,
      cls: "relative z-10 -mr-8 h-[180px] w-auto sm:h-[210px] lg:h-[190px] xl:h-[210px]",
    },
    {
      src: "/images/footer/player-4.png",
      width: 600,
      height: 959,
      cls: "relative z-30 -mx-4 h-[165px] w-auto sm:h-[195px] lg:h-[175px] xl:h-[195px]",
    },
    {
      src: "/images/footer/player-8.png",
      width: 521,
      height: 1138,
      cls: "relative z-20 -ml-8 h-[185px] w-auto sm:h-[215px] lg:h-[195px] xl:h-[215px]",
    },
  ],
  "card-2": [
    {
      src: "/images/footer/player-3.png",
      width: 667,
      height: 996,
      cls: "relative z-20 -mr-8 h-[170px] w-auto sm:h-[200px] lg:-mr-12 lg:h-[170px] xl:-mr-8 xl:h-[180px] 2xl:h-[200px]",
    },
    {
      src: "/images/footer/player-7.png",
      width: 571,
      height: 985,
      cls: "relative z-30 -mx-4 h-[195px] w-auto sm:h-[225px] lg:-mx-6 lg:h-[195px] xl:-mx-4 xl:h-[205px] 2xl:h-[225px]",
    },
    {
      src: "/images/footer/player-5.png",
      width: 566,
      height: 905,
      cls: "relative z-10 -ml-8 h-[165px] w-auto sm:h-[195px] lg:-ml-12 lg:h-[165px] xl:-ml-8 xl:h-[175px] 2xl:h-[195px]",
    },
  ],
};

/**
 * Unboxed multi-player transparent PNG collage with soft ambient color splashes
 * and minimal drop shadows (no boxed/photographic background).
 */
export function PlayerCutoutCollage({ variant = "showcase", className = "" }) {
  if (variant === "flanks") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-0 overflow-hidden select-none",
          className,
        )}
      >
        {/* Subtle atmospheric maroon & slate mist behind flanks */}
        <div className="absolute -left-16 bottom-6 h-64 w-64 rounded-full bg-maroon/12 blur-3xl" />
        <div className="absolute -right-16 bottom-6 h-64 w-64 rounded-full bg-focus-ring/15 blur-3xl" />

        {/* Left Flank Overlapping Cutouts (Large Scale) */}
        <div className="absolute bottom-0 -left-4 hidden items-end md:flex lg:-left-2">
          <Image
            src="/images/footer/player-8.png"
            alt=""
            width={521}
            height={1138}
            unoptimized
            className="relative z-10 h-[380px] w-auto drop-shadow-[0_14px_22px_rgba(34, 30, 30,0.16)] lg:h-[500px] xl:h-[580px]"
          />
          <Image
            src="/images/footer/player-2.png"
            alt=""
            width={615}
            height={978}
            unoptimized
            className="relative z-20 -ml-20 h-[300px] w-auto drop-shadow-[0_14px_22px_rgba(34, 30, 30,0.16)] lg:h-[395px] xl:h-[460px]"
          />
        </div>

        {/* Right Flank Overlapping Cutouts (Large Scale) */}
        <div className="absolute right-0 bottom-0 hidden items-end md:flex lg:-right-2">
          <Image
            src="/images/footer/player-9.png"
            alt=""
            width={711}
            height={875}
            unoptimized
            className="relative z-20 -mr-20 h-[290px] w-auto drop-shadow-[0_14px_22px_rgba(34, 30, 30,0.16)] lg:h-[385px] xl:h-[450px]"
          />
          <Image
            src="/images/footer/player-7.png"
            alt=""
            width={571}
            height={985}
            unoptimized
            className="relative z-10 h-[380px] w-auto drop-shadow-[0_14px_22px_rgba(34, 30, 30,0.16)] lg:h-[500px] xl:h-[580px]"
          />
        </div>
      </div>
    );
  }

  const players = COLLAGE_PRESETS[variant] ?? COLLAGE_PRESETS.showcase;

  return (
    <div
      className={cn(
        "relative flex w-full items-end justify-center overflow-x-clip pb-5 pt-2 select-none",
        className,
      )}
    >
      {/* Soft painted color cloud accents behind PNG players */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-center gap-4 overflow-hidden pb-4 sm:gap-6"
      >
        <span
          className={cn(
            "rounded-full bg-maroon/15 blur-2xl",
            variant === "showcase-large"
              ? "h-40 w-40 sm:h-56 sm:w-64 lg:h-72 lg:w-80"
              : "h-28 w-28 sm:h-36 sm:w-40",
          )}
        />
        <span
          className={cn(
            "rounded-full bg-focus-ring/18 blur-2xl",
            variant === "showcase-large"
              ? "h-40 w-40 sm:h-56 sm:w-64 lg:h-72 lg:w-80"
              : "h-28 w-28 sm:h-36 sm:w-40",
          )}
        />
      </div>

      <div className="relative z-10 flex max-w-full items-end justify-center">
        {players.map((p) => (
          <Image
            key={p.src}
            src={p.src}
            alt="United Thamizhagam FC squad player cutout"
            width={p.width}
            height={p.height}
            unoptimized
            className={cn(p.cls, "drop-shadow-[0_14px_22px_rgba(34, 30, 30,0.16)]")}
          />
        ))}
      </div>
    </div>
  );
}
