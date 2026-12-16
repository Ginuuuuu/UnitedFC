import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

/**
 * Splits a single-string headline cleanly across lines when explicit titleLines aren't provided,
 * highlighting the final clause in accent primary (`text-focus-ring`).
 */
export function splitEditorialTitle(title) {
  const words = String(title ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length <= 2) {
    return words.length === 2 ? [words[0], words[1]] : words;
  }
  const splitAt = Math.max(1, Math.ceil(words.length * 0.65));
  return [words.slice(0, splitAt).join(" "), words.slice(splitAt).join(" ")];
}

function ActionButton({ cta }) {
  if (!cta) return null;

  const className =
    "inline-flex min-h-[44px] max-w-full cursor-pointer items-center gap-2.5 whitespace-normal rounded-full bg-focus-ring px-6 py-3 font-subheading text-[11px] font-bold uppercase tracking-[0.16em] text-on-primary shadow-[0_12px_28px_rgba(34,30,30,0.12)] transition-colors hover:bg-primary-hover active:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:whitespace-nowrap sm:px-7 sm:py-3.5";

  const content = (
    <>
      <span>{cta.label}</span>
      <ArrowRight size={13} className="shrink-0" aria-hidden="true" />
    </>
  );

  if (cta.href?.startsWith("#")) {
    return (
      <a href={cta.href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={cta.href} className={className}>
      {content}
    </Link>
  );
}

/**
 * Asymmetric 2-column unboxed editorial section matching the approved tenets template:
 * - Left: italic eyebrow, stacked headline with highlighted last phrase, subtitle, and 2 large metrics.
 * - Right: italic subhead, numbered hairline-divided rows, and bottom pill CTA + signature note.
 */
export function EditorialTenetsSection({
  id,
  bgClass = "bg-section",
  leftEyebrow,
  titleLines = [],
  description,
  stats = [],
  rightEyebrow,
  items = [],
  cta,
  secondaryCta,
  signature,
  stickyLeft = false,
  afterItems,
}) {
  const lastTitleIdx = titleLines.length - 1;

  return (
    <section
      id={id}
      className={cn("w-full scroll-mt-24 overflow-x-clip py-20 text-heading md:py-28", bgClass)}
    >
      <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-16">
        {/* Left Editorial Column */}
        <div
          className={cn(
            "min-w-0 lg:col-span-5 xl:col-span-5",
            stickyLeft && "lg:sticky lg:top-[calc(var(--navbar-height)+2rem)]",
          )}
        >
          <RevealBlock>
            {leftEyebrow ? (
              <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
                {leftEyebrow}
              </p>
            ) : null}

            <h2 className="mt-3 break-words font-heading text-[clamp(1.875rem,9vw,2.25rem)] font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-[3.25rem]">
              {titleLines.map((line, idx) => (
                <span
                  key={`${line}-${idx}`}
                  className={cn("block", idx === lastTitleIdx ? "text-focus-ring" : "text-heading")}
                >
                  {line}
                </span>
              ))}
            </h2>

            {description ? (
              <p className="mt-5 max-w-xl font-body text-sm leading-relaxed text-text sm:text-base">
                <EnomotiaText text={description} />
              </p>
            ) : null}

            {stats.length > 0 ? (
              <dl className="mt-10 grid grid-cols-2 gap-4 sm:gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <dt className="break-words font-heading text-2xl font-extrabold tracking-tight text-focus-ring tabular-nums min-[380px]:text-3xl sm:text-4xl xl:text-[2.65rem]">
                      {stat.value}
                    </dt>
                    <dd className="mt-1.5 font-body text-xs leading-snug text-text sm:text-[13px]">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </RevealBlock>
        </div>

        {/* Right Hairline-Divided Numbered List */}
        <div className="min-w-0 lg:col-span-7 xl:col-span-6 xl:col-start-7">
          <RevealBlock delay={0.05}>
            {rightEyebrow ? (
              <p className="font-accent text-2xl italic tracking-tight text-heading sm:text-[1.65rem]">
                {rightEyebrow}
              </p>
            ) : null}

            {items.length > 0 ? (
              <div className="mt-6 divide-y divide-divider border-t border-b border-divider">
                {items.map((item, idx) => (
                  <article
                    key={item.number ?? item.title ?? idx}
                    className="grid grid-cols-[2.25rem_1fr] items-baseline gap-4 py-5 sm:grid-cols-[2.75rem_1fr] sm:py-6"
                  >
                    <span className="font-subheading text-xs font-bold tabular-nums text-focus-ring">
                      {item.number ?? String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-heading text-base font-extrabold leading-snug text-heading sm:text-lg">
                          <EnomotiaText text={item.title} />
                        </h3>
                        {item.tag ? (
                          <span className="font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                            {item.tag}
                          </span>
                        ) : null}
                      </div>

                      {item.detail ? (
                        <p className="mt-1.5 font-body text-xs leading-relaxed text-text sm:text-sm">
                          <EnomotiaText text={item.detail} />
                        </p>
                      ) : null}

                      {item.noteText ? (
                        <p className="mt-2 font-body text-xs font-semibold leading-relaxed text-heading/85">
                          {item.noteLabel ? (
                            <span className="mr-1.5 font-subheading text-[10px] uppercase tracking-[0.14em] text-focus-ring">
                              {item.noteLabel}:
                            </span>
                          ) : null}
                          <EnomotiaText text={item.noteText} />
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            ) : null}

            {afterItems ? <div className="mt-8">{afterItems}</div> : null}

            {cta || secondaryCta || signature ? (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                <div className="flex flex-wrap items-center gap-5">
                  <ActionButton cta={cta} />
                  {secondaryCta ? (
                    <Link
                      href={secondaryCta.href}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-normal font-subheading text-xs font-bold uppercase tracking-[0.14em] text-heading transition-colors hover:text-maroon active:text-maroon sm:whitespace-nowrap"
                    >
                      <span>{secondaryCta.label}</span>
                      <ArrowRight size={13} className="shrink-0" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>

                {signature ? (
                  <p className="font-accent text-sm italic text-focus-ring sm:text-base">
                    {signature}
                  </p>
                ) : null}
              </div>
            ) : null}
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
