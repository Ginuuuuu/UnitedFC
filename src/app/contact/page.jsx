import { ContactForm } from "@/components/contact/ContactForm";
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
          <section className="flex min-h-[100svh] items-center bg-surface py-20 md:py-28">
            <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 gap-14 px-[var(--section-padding-x)] lg:grid-cols-12">
              <div className="lg:col-span-5">
                <RevealBlock>
                  <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
                    {desks.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-4xl">
                    {desks.title}
                  </h2>

                  <div className="mt-10 divide-y divide-divider">
                    {desks.items.map((item) => (
                      <div key={item.code} className="py-5 first:pt-0">
                        <p className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                          {item.code}
                        </p>
                        <h3 className="mt-1 font-heading text-lg font-bold text-heading">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-body text-sm font-semibold text-heading/90">
                          {item.detail}
                        </p>
                        <p className="mt-1 font-body text-xs text-text">{item.meta}</p>
                      </div>
                    ))}
                  </div>
                </RevealBlock>
              </div>

              <div className="lg:col-span-7">
                <RevealBlock delay={0.1}>
                  <ContactForm />
                </RevealBlock>
              </div>
            </div>
          </section>
        }
      />

      <section id={volunteers.id} className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock>
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {volunteers.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-heading sm:text-5xl">
              {volunteers.title}
            </h2>
            <p className="mt-4 max-w-3xl font-body text-base leading-relaxed text-text sm:text-lg">
              {volunteers.subtitle}
            </p>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {volunteers.roles.map((role) => (
              <RevealBlock key={role.number} className="border-t border-divider pt-6">
                <span className="font-sports text-3xl tracking-wider text-accent">
                  {role.number}
                </span>
                <h3 className="mt-2 font-heading text-2xl font-bold text-heading">{role.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                  {role.description}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
