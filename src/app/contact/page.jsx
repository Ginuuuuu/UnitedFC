import { ContactDeskList } from "@/components/contact/ContactDeskList";
import { ContactForm } from "@/components/contact/ContactForm";
import { GroundOpsCorporateSection } from "@/components/contact/GroundOpsCorporateSection";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import {
  EditorialTenetsSection,
  splitEditorialTitle,
} from "@/components/layout/EditorialTenetsSection";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { CONTACT_DATA } from "@/data/contact";

export const metadata = {
  title: "Contact Us",
  description:
    "Role-based club desks for Sponsorship, Membership, Players, and Volunteers, plus Chennai Grassroots Complex matchday and trial protocols at United Thamizhagam FC.",
};

export default function ContactPage() {
  const { hero, desks, groundOps, volunteers } = CONTACT_DATA;

  const volunteerItems = volunteers.roles.map((role) => ({
    number: role.number,
    tag: role.tag,
    title: role.title,
    detail: role.description,
    noteLabel: role.windowLabel,
    noteText: role.window,
  }));

  return (
    <main className="overflow-x-clip bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word={hero.word}
            description={hero.description}
            bullets={hero.bullets}
          />
        }
        secondSection={
          <section id="contact-channels" className="bg-section py-20 text-heading md:py-28">
            <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Corporate Hairline Role-Based Desk Routing List */}
              <div className="lg:col-span-7">
                <RevealBlock>
                  <ContactDeskList desks={desks} />
                </RevealBlock>
              </div>

              {/* Right Column: Corporate Synced Role-Based Dispatch Form */}
              <div className="lg:sticky lg:top-[calc(var(--navbar-height)+2rem)] lg:col-span-5">
                <RevealBlock delay={0.08}>
                  <ContactForm />
                </RevealBlock>
              </div>
            </div>
          </section>
        }
      />

      {/* Interactive Corporate Ground Protocols & Trial Standards */}
      <GroundOpsCorporateSection groundOps={groundOps} />

      {/* Volunteers Program — Corporate Editorial Split */}
      <EditorialTenetsSection
        id={volunteers.id}
        bgClass="bg-section"
        leftEyebrow="/ Matchday Volunteers"
        titleLines={splitEditorialTitle(volunteers.title)}
        description={volunteers.subtitle}
        stats={[
          { value: "04 Roles", label: "Active matchday crew tracks" },
          { value: "T-60 Min", label: "Pre-kickoff reporting window" },
        ]}
        rightEyebrow="/ Operational Crew Responsibilities"
        items={volunteerItems}
        cta={{ label: "Apply for Crew", href: "#contact-channels" }}
        signature="✓ 20-Min Pitch Walkthrough"
      />
    </main>
  );
}
