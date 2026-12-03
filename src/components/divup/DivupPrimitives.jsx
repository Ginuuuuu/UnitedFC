export function DivupSectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-3xl">
      <p className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-[var(--section-title-size)] font-bold leading-tight text-heading">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 font-body text-[var(--body-size)] leading-relaxed text-text">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function DivupNumberedList({ items, columns = 1 }) {
  const gridClass =
    columns === 2
      ? "mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2"
      : "mt-10 divide-y divide-divider/35";

  return (
    <div className={gridClass}>
      {items.map((item) => (
        <div
          key={item.number}
          className={
            columns === 2
              ? "border-b border-divider/35 pb-7"
              : "grid grid-cols-1 gap-3 py-6 first:pt-0 sm:grid-cols-[3.5rem_1fr] sm:gap-6"
          }
        >
          <span className="font-sports text-2xl tracking-wider text-accent">{item.number}</span>
          <div>
            <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">{item.title}</h3>
            <p className="mt-2 max-w-3xl font-body text-[var(--body-size)] leading-relaxed text-text">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DivupCallout({ label, text, accent = false }) {
  return (
    <div
      className={
        accent
          ? "mt-10 bg-primary px-6 py-5 sm:px-8 sm:py-6"
          : "mt-10 border-l-2 border-primary bg-navbar/80 px-6 py-5 sm:px-8 sm:py-6"
      }
    >
      <p
        className={`font-body text-xs font-bold uppercase tracking-[0.2em] ${
          accent ? "text-heading/90" : "text-accent"
        }`}
      >
        {label}
      </p>
      <p className="mt-2 font-body text-[var(--body-size)] leading-relaxed text-heading/90">
        {text}
      </p>
    </div>
  );
}
