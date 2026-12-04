export function DivupSectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-3xl">
      <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-text sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function DivupLedgerNote({ label, text, inverted = false }) {
  return (
    <div className={`border-t pt-6 ${inverted ? "border-on-primary/25" : "border-divider"}`}>
      <p
        className={`font-body text-xs font-bold uppercase tracking-[0.2em] ${
          inverted ? "text-accent" : "text-primary"
        }`}
      >
        {label}
      </p>
      <p
        className={`mt-2 max-w-3xl font-body text-sm leading-relaxed sm:text-base ${
          inverted ? "text-on-primary/90" : "text-heading/85"
        }`}
      >
        {text}
      </p>
    </div>
  );
}
