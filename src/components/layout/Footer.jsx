import Link from "next/link";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-navbar">
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-4 px-[var(--section-padding-x)] py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-base font-bold text-heading">{siteConfig.name}</p>
          <p className="font-body text-sm text-text">{siteConfig.description}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-body text-sm font-medium text-text transition-colors hover:text-accent focus:outline-none"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
