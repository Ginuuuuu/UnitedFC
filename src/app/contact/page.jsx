import { ArrowUpRight } from "lucide-react";
import { ContactDeskList } from "@/components/contact/ContactDeskList";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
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
          <section id="contact-channels" className="bg-section py-20 md:py-28">
            <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Interactive 2×2 Role-Based Desk Selector */}
              <div className="lg:col-span-6">
                <RevealBlock>
                  <ContactDeskList desks={desks} />
                </RevealBlock>
              </div>

              {/* Right Column: Synced Role-Based Dispatch Form */}
              <div className="lg:col-span-5 lg:col-start-8">
                <RevealBlock delay={0.08}>
                  <ContactForm />
                </RevealBlock>
              </div>
            </div>
          </section>
        }
      />

      {/* Volunteers Program — Balanced 4/7 Asymmetric Split with 2×2 Open Grid */}
      <section id={volunteers.id} className="scroll-mt-24 bg-surface py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-16">
          <RevealBlock className="lg:col-span-4">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {volunteers.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
              {volunteers.title}
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-text sm:text-base">
              {volunteers.subtitle}
            </p>

            <a
              href="#contact-channels"
              className="mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-on-primary transition-opacity hover:opacity-90"
            >
              <span>Apply</span>
              <ArrowUpRight size={15} className="text-accent" aria-hidden="true" />
            </a>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {volunteers.roles.map((role, index) => (
              <RevealBlock key={role.number} delay={index * 0.04}>
                <div>
                  <span className="font-sports text-3xl leading-none tracking-wider text-primary">
                    {role.number}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-bold text-heading sm:text-2xl">
                    {role.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-text">
                    {role.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
