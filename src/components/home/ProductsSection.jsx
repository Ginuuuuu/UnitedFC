import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CLUB_PRODUCTS } from "@/data/home";

export function ProductsSection() {
  const { eyebrow, title, subtitle, items } = CLUB_PRODUCTS;

  return (
    <section
      aria-label="Official club kits and jerseys"
      className="relative z-20 bg-background py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-divider pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
              {title}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-body text-base leading-relaxed text-text sm:text-lg">{subtitle}</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {items.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-section">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-divider pt-5">
                <div>
                  <p className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                    {product.badge}
                  </p>
                  <h3 className="mt-1 font-heading text-2xl font-extrabold text-heading sm:text-3xl">
                    {product.name}
                  </h3>
                </div>
                <span className="shrink-0 font-sports text-4xl leading-none tracking-wide text-primary sm:text-5xl">
                  {product.price}
                </span>
              </div>

              <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                {product.description}
              </p>
              <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading/75">
                {product.specs}
              </p>

              <div className="mt-6">
                <Link
                  href={product.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-body text-xs font-bold uppercase tracking-[0.16em] text-on-primary transition-opacity hover:opacity-90 focus:outline-none sm:text-sm"
                >
                  <span>{product.ctaLabel}</span>
                  <ArrowRight size={15} className="text-accent" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
