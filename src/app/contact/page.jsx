import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { ROUTES } from "@/constants";
import { CONTACT_DATA } from "@/data/clubPages";

export const metadata = {
  title: "Contact Us",
  description:
    "Role-based club desks for Sponsorship, Membership, Players, and Volunteers at United Thamizhagam FC.",
};

export default function ContactPage() {
  const { desks, volunteers } = CONTACT_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="contact"
            description="Role-based routing across Sponsorship, Membership, Players, and Volunteers — written clearly before you send a note."
            bullets={[
              "Sponsorship, Membership, Players & Volunteers",
              "Role-based routing without named gatekeepers",
              "Direct explanations before reaching each desk",
            ]}
          />
        }
        secondSection={
          <section
            id="contact-channels"
            className="flex min-h-[100svh] items-center bg-section py-20 md:py-28"
          >
            <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-start gap-14 px-[var(--section-padding-x)] lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Four Explained Role-Based Categories */}
              <div className="lg:col-span-6">
                <RevealBlock>
                  <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    {desks.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-5xl">
                    {desks.title}
                  </h2>

                  <div className="mt-10 space-y-8">
                    {desks.items.map((item) => (
                      <div
                        key={item.code}
                        className="grid grid-cols-1 gap-2 sm:grid-cols-[5.5rem_1fr] sm:items-baseline sm:gap-5"
                      >
                        <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                          {item.code}
                        </span>

                        <div>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                              {item.title}
                            </h3>
                            <a
                              href={`mailto:${item.email}`}
                              className="font-body text-xs font-semibold text-primary transition-opacity hover:opacity-80"
                            >
                              {item.email}
                            </a>
                          </div>
                          <p className="mt-2 font-body text-sm leading-relaxed text-text">
                            {item.explanation}
                          </p>
                          <p className="mt-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-heading/70">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10">
                    <Link
                      href={ROUTES.JOIN}
                      className="inline-flex items-center gap-2 font-body text-xs font-bold uppercase tracking-[0.16em] text-primary transition-opacity hover:opacity-80"
                    >
                      <span>Compare Join the Club Membership Tiers</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </RevealBlock>
              </div>

              {/* Right Column: Role-Based Dispatch Form */}
              <div className="lg:col-span-5 lg:col-start-8">
                <RevealBlock delay={0.1}>
                  <ContactForm />
                </RevealBlock>
              </div>
            </div>
          </section>
        }
      />

      {/* Volunteers Program */}
      <section id={volunteers.id} className="scroll-mt-24 bg-surface py-20 md:py-24">
        <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-start gap-12 px-[var(--section-padding-x)] lg:grid-cols-12 lg:gap-16">
          <RevealBlock className="lg:col-span-5">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {volunteers.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
              {volunteers.title}
            </h2>
            <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-text sm:text-base">
              {volunteers.subtitle}
            </p>

            <a
              href="#contact-channels"
              className="mt-8 inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.18em] text-primary transition-opacity hover:opacity-80"
            >
              <span>Select Volunteers in the Form Above</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </RevealBlock>

          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            {volunteers.roles.map((role, index) => (
              <RevealBlock key={role.number} delay={index * 0.04}>
                <div className="grid grid-cols-[3.25rem_1fr] items-baseline gap-4">
                  <span className="font-sports text-3xl tracking-wider text-primary">
                    {role.number}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-heading sm:text-2xl">
                      {role.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                      {role.description}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
