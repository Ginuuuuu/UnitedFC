import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SponsorMarqueeSection } from "@/components/home";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { CONTACT_DATA } from "@/data/clubPages";

export const metadata = {
  title: "Contact Us & Volunteers",
  description:
    "Connect with UnitedFC for matchday volunteers, squad trials, friendly fixtures, and partnerships.",
};

export default function ContactPage() {
  const { desks, volunteers } = CONTACT_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="contact"
            description="Trials, matchday volunteers, opposition fixtures, and partnerships — fast human replies from club HQ."
            bullets={[
              "Direct football & fixture desks",
              "Open trials & volunteer program",
              "Chennai grassroots matchday ops",
            ]}
          />
        }
        secondSection={
          <section
            id="contact-channels"
            className="flex min-h-[100svh] items-center bg-section py-20 md:py-28"
          >
            <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-start gap-14 px-[var(--section-padding-x)] lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Corporate Header + Tabular Desk Directory */}
              <div className="lg:col-span-5">
                <RevealBlock>
                  <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
                    {desks.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-5xl">
                    {desks.title}
                  </h2>

                  <div className="mt-10 divide-y divide-divider border-y border-divider">
                    {desks.items.map((item) => (
                      <div
                        key={item.code}
                        className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-[6rem_1fr] sm:items-baseline sm:gap-4"
                      >
                        <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                          {item.code}
                        </span>

                        <div>
                          <h3 className="font-heading text-base font-bold text-heading sm:text-lg">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 font-body text-sm font-semibold text-heading/90">
                            {item.detail}
                          </p>
                          <p className="mt-0.5 font-body text-xs text-text">{item.meta}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </RevealBlock>
              </div>

              {/* Right Column: Flat Corporate Intake Dispatch (Zero Card Framing) */}
              <div className="lg:col-span-6 lg:col-start-7">
                <RevealBlock delay={0.1}>
                  <ContactForm />
                </RevealBlock>
              </div>
            </div>
          </section>
        }
      />

      {/* Corporate 2-Column Ledger for Matchday Volunteers Program */}
      <section id={volunteers.id} className="scroll-mt-24 bg-background py-20 md:py-24">
        <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-start gap-12 px-[var(--section-padding-x)] lg:grid-cols-12 lg:gap-16">
          <RevealBlock className="lg:col-span-5">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {volunteers.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
              {volunteers.title}
            </h2>
            <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-text sm:text-base">
              {volunteers.subtitle}
            </p>

            <div className="mt-8 border-l-2 border-primary pl-4">
              <p className="font-body text-xs leading-relaxed text-text sm:text-sm">
                Matchday briefings lock 48 hours prior to kickoff. Select{" "}
                <span className="text-heading">Matchday Volunteers</span> in the channel form above
                to reserve a crew slot.
              </p>
            </div>

            <a
              href="#contact-channels"
              className="mt-8 inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.18em] text-accent transition-opacity hover:opacity-80"
            >
              <span>Assign via Club Desk</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </RevealBlock>

          <div className="divide-y divide-divider border-y border-divider lg:col-span-6 lg:col-start-7">
            {volunteers.roles.map((role, index) => (
              <RevealBlock key={role.number} delay={index * 0.04}>
                <div className="grid grid-cols-[3.25rem_1fr] items-baseline gap-4 py-7">
                  <span className="font-sports text-3xl tracking-wider text-accent">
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

      <SponsorMarqueeSection
        eyebrow="CLUB ECOSYSTEM & APPAREL PARTNERS"
        className="border-t border-divider"
      />
    </main>
  );
}
