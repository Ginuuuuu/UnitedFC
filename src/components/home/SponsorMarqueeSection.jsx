import { siAdidas, siEmirates, siNike } from "simple-icons";
import { ENOMOTIA_URL } from "@/constants";
import { FOOTBALL_SPONSORS } from "@/data/home";
import styles from "./HomeSections.module.css";

const SIMPLE_ICON_BY_NAME = {
  NIKE: siNike,
  ADIDAS: siAdidas,
  EMIRATES: siEmirates,
};

function SponsorLogoMark({ name }) {
  if (name === "ENOMOTIA") {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="56 96 368 272"
        className="h-7 w-9 shrink-0 sm:h-8 sm:w-10"
        fill="none"
      >
        <path
          d="M151 208H181V134H334L364 104H178.947C171.488 103.888 164.303 106.807 159.035 112.09C153.767 117.372 150.868 124.565 151 132.024V208Z"
          className="fill-heading"
        />
        <path
          d="M151 256H181V330H334L364 360H178.947C171.488 360.112 164.303 357.193 159.035 351.91C153.767 346.628 150.868 339.435 151 331.976V256Z"
          className="fill-heading"
        />
        <circle cx="87" cy="231.8" r="24.5" className="fill-heading" />
        <circle cx="392.1" cy="231.8" r="24.5" className="fill-primary" />
        <path
          d="M129 231.8H351"
          className="stroke-primary"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "ROLEX") {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-7 w-7 shrink-0 text-primary sm:h-8 sm:w-8"
        fill="currentColor"
      >
        <circle cx="4" cy="7.5" r="1.35" />
        <circle cx="8" cy="5.2" r="1.35" />
        <circle cx="12" cy="4.2" r="1.45" />
        <circle cx="16" cy="5.2" r="1.35" />
        <circle cx="20" cy="7.5" r="1.35" />
        <path d="M6.4 17.6 4.1 9.2l3.8 5.2L8.1 6.9l2.7 7.1L12 5.9l1.2 8.1 2.7-7.1.2 7.5 3.8-5.2-2.3 8.4c-1.8.8-3.7 1.2-5.6 1.2s-3.8-.4-5.6-1.2Zm5.6 2.1c2.8 0 5-.6 5-1.4 0-.4-.6-.8-1.5-1.1h-7c-.9.3-1.5.7-1.5 1.1 0 .8 2.2 1.4 5 1.4Z" />
      </svg>
    );
  }

  if (name === "REDTAPE") {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-7 w-7 shrink-0 text-primary sm:h-8 sm:w-8"
        fill="currentColor"
      >
        <path d="M4.5 6.5h15l-2.4 4.2h-15l2.4-4.2Zm-2 6.8h15l-2.4 4.2h-15l2.4-4.2Z" />
      </svg>
    );
  }

  const simpleIcon = SIMPLE_ICON_BY_NAME[name];

  if (simpleIcon) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-7 w-7 shrink-0 text-primary sm:h-8 sm:w-8"
        fill="currentColor"
      >
        <path d={simpleIcon.path} />
      </svg>
    );
  }

  return null;
}

function SponsorTrack({ items }) {
  const half = [...items, ...items];
  const repeated = [...half, ...half];

  return (
    <div className={styles.marqueeTrackWrap}>
      <div className={styles.marqueeTrack}>
        {repeated.map((sponsor, index) => {
          const content = (
            <>
              <SponsorLogoMark name={sponsor.name} />
              <span className="font-heading text-2xl font-extrabold tracking-tight text-heading sm:text-3xl md:text-4xl">
                {sponsor.name}
              </span>
            </>
          );

          if (sponsor.name === "ENOMOTIA") {
            return (
              <a
                key={`${sponsor.name}-${index}`}
                href={ENOMOTIA_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit ENOMOTIA website"
                className={`${styles.sponsorItem} min-h-[44px] rounded-md py-1 transition-opacity hover:opacity-80 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring`}
              >
                {content}
              </a>
            );
          }

          return (
            <div key={`${sponsor.name}-${index}`} className={styles.sponsorItem}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SponsorMarqueeSection({ className = "" }) {
  const allSponsors = [...FOOTBALL_SPONSORS.rowOne, ...FOOTBALL_SPONSORS.rowTwo];

  return (
    <section
      aria-label={FOOTBALL_SPONSORS.title}
      className={`w-full bg-background pt-4 pb-16 sm:pt-6 sm:pb-20 ${className}`.trim()}
    >
      <div className="mx-auto w-[92%] md:w-[68%]">
        <div className="overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <SponsorTrack items={allSponsors} />
        </div>
      </div>
    </section>
  );
}
