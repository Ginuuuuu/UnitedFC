import { ArrowUpRight } from "lucide-react";
import { ContactDeskList } from "@/components/contact/ContactDeskList";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { EDITORIAL_THEMES, getEditorialTheme } from "@/constants/editorialPalette";
import { CONTACT_DATA } from "@/data/contact";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Contact Us",
  description:
    "Role-based club desks for Sponsorship, Membership, Players, and Volunteers, plus Chennai Grassroots Complex matchday and trial protocols at United Thamizhagam FC.",
};

export default function ContactPage() {
  const { hero, desks, groundOps, volunteers } = CONTACT_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <section id="contact-channels" className="bg-[#DED9D3] py-20 md:py-28">
            <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-12 xl:gap-16">
              {/* Left Column: Interactive 2×2 Role-Based Desk Cards */}
              <div className="lg:col-span-7">
                <RevealBlock>
                  <ContactDeskList desks={desks} />
                </RevealBlock>
              </div>

              {/* Right Column: Synced Role-Based Dispatch Form Card */}
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <RevealBlock delay={0.08}>
                  <ContactForm />
                </RevealBlock>
              </div>
            </div>
          </section>
        }
      />

      {/* Matchday & Trial Desk Info — Chennai Ground Guidelines & Turnaround Standards */}
      <section id={groundOps.id} className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#350008]">
                {groundOps.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
                {groundOps.title}
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A1725]">
                {groundOps.venueBadge}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                {groundOps.subtitle}
              </p>
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {groundOps.items.map((item, index) => {
              const theme = getEditorialTheme(index);
              return (
                <RevealBlock key={item.code} delay={index * 0.05} className="h-full">
                  <article
                    className={cn(
                      "flex h-full flex-col justify-between rounded-[6px] p-6 sm:p-8",
                      theme.softBg,
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            "font-sports text-2xl leading-none tracking-wider",
                            theme.accentText,
                          )}
                        >
                          {item.code}
                        </span>
                        <span
                          className={cn(
                            "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                            theme.softBadge,
                          )}
                        >
                          {item.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 font-subheading text-xl font-extrabold leading-snug text-heading sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 font-body text-sm leading-relaxed text-text">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 rounded-[6px] bg-background p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span
                          className={cn(
                            "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                            theme.accentText,
                          )}
                        >
                          {item.detailLabel}
                        </span>
                        <span className="font-subheading text-[11px] font-semibold uppercase tracking-[0.12em] text-heading">
                          {item.cadence}
                        </span>
                      </div>
                      <p className="mt-1.5 font-body text-xs leading-relaxed text-heading/85 sm:text-sm">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>

          <RevealBlock delay={0.12} className="mt-6 rounded-[6px] bg-[#E8D6C5] p-5 sm:p-6">
            <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A1725]">
              {groundOps.footerNote.label}
            </p>
            <p className="mt-1.5 max-w-4xl font-body text-sm leading-relaxed text-heading/90">
              {groundOps.footerNote.text}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Volunteers Program — Asymmetric Split with Muted Heritage Role Cards */}
      <section id={volunteers.id} className="scroll-mt-24 bg-[#E8D6C5]/45 py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-16">
          <RevealBlock className="lg:col-span-4">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-[#A64B50]">
              {volunteers.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
              {volunteers.title}
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {volunteers.subtitle}
            </p>

            {volunteers.onboardingSummary ? (
              <div className="mt-6 rounded-[6px] bg-background p-4">
                <p className="font-subheading text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A1725]">
                  Matchday Reporting
                </p>
                <p className="mt-1 font-body text-xs leading-relaxed text-heading/90 sm:text-sm">
                  {volunteers.onboardingSummary}
                </p>
              </div>
            ) : null}

            <a
              href="#contact-channels"
              className={cn(
                "mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 font-subheading text-xs font-semibold uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                EDITORIAL_THEMES.darkBurgundy.solidBg,
                EDITORIAL_THEMES.darkBurgundy.solidBgHover,
              )}
            >
              <span>Apply</span>
              <ArrowUpRight size={15} className="text-[#D6B58C]" aria-hidden="true" />
            </a>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {volunteers.roles.map((role, index) => {
              const roleTheme = getEditorialTheme(index);
              return (
                <RevealBlock key={role.number} delay={index * 0.04} className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-[6px] bg-background p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            "font-sports text-3xl leading-none tracking-wider",
                            roleTheme.accentText,
                          )}
                        >
                          {role.number}
                        </span>
                        <span
                          className={cn(
                            "rounded-[6px] px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                            roleTheme.softBadge,
                          )}
                        >
                          {role.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 font-subheading text-xl font-bold leading-snug text-heading sm:text-2xl">
                        {role.title}
                      </h3>
                      <p className="mt-2.5 font-body text-sm leading-relaxed text-text">
                        {role.description}
                      </p>
                    </div>

                    <div className={cn("mt-5 rounded-[6px] px-3.5 py-2.5", roleTheme.softBg)}>
                      <p
                        className={cn(
                          "font-subheading text-[10px] font-bold uppercase tracking-[0.16em]",
                          roleTheme.deepText,
                        )}
                      >
                        {role.windowLabel}
                      </p>
                      <p className="mt-0.5 font-body text-xs font-semibold text-heading">
                        {role.window}
                      </p>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
