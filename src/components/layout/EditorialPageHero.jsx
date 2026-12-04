/**
 * Full-screen minimalist editorial hero for all non-Home pages.
 * Remains stationary while subsequent sections glide cleanly over it.
 */
export function EditorialPageHero({ word, description, bullets = [] }) {
  const factor = word.length <= 5 ? word.length * 0.62 : word.length * 0.54;
  const displayWidthStyle = {
    fontSize: `clamp(3.5rem, calc(92vw / ${factor.toFixed(2)}), 22rem)`,
  };

  return (
    <section className="flex h-[100svh] w-full flex-col overflow-hidden bg-background pt-[var(--navbar-height)]">
      <div className="mx-auto flex h-full w-full max-w-[var(--container-max)] flex-col justify-between px-[var(--section-padding-x)] pb-8 pt-6 sm:pb-10">
        <div className="flex flex-1 items-center justify-center overflow-hidden">
          <h1
            className="w-full select-none whitespace-nowrap text-center font-heading font-semibold lowercase leading-[0.88] tracking-[-0.02em] text-text/80"
            style={displayWidthStyle}
          >
            {word}
          </h1>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <p className="max-w-md font-body text-base font-medium leading-snug text-heading sm:text-lg">
            {description}
          </p>

          {bullets.length > 0 ? (
            <ul className="space-y-1.5 font-body text-xs font-medium text-text sm:text-sm">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2.5">
                  <span className="font-bold text-primary" aria-hidden="true">
                    +
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
