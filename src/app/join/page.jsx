import { ContactForm } from "@/components/contact/ContactForm";
import { MembershipPricingSection } from "@/components/contact/MembershipPricingTable";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";

export const metadata = {
  title: "Join the Club",
  description:
    "Four provisional membership tiers (Fan, Super Fan, Member, Super Member), pre-launch onboarding steps, membership FAQs, and supporter sign-up ahead of payment gateway activation.",
};

export default function JoinPage() {
  const { onboardingSteps, faqs } = JOIN_MEMBERSHIP_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="wanna join"
            description="Four provisional membership tiers for our 100% fan-owned club — choose your tier and register interest ahead of gateway launch."
            bullets={[
              "Fan (Free) to Super Member (₹50,000/yr)",
              "Provisional draft policy • Not yet finalized",
              "Zero online charging until gateway setup goes live",
            ]}
          />
        }
        secondSection={<MembershipPricingSection />}
      />

      {/* Pre-Launch Onboarding Steps */}
      <section id="onboarding" className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                PRE-LAUNCH ONBOARDING
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                Four Steps From Tier Interest to Verified Ballot.
              </h2>
            </div>

            <p className="font-body text-sm leading-relaxed text-text sm:text-base lg:col-span-5 lg:col-start-8">
              Provisional supporter sign-up records your tier preference without charging a single
              rupee early — switching seamlessly to live membership activation once entity banking
              and payment gateway onboarding complete.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {onboardingSteps.map((step, index) => (
              <RevealBlock key={step.number} delay={index * 0.05} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-[6px] bg-surface p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-sports text-4xl leading-none tracking-wider text-primary">
                        {step.number}
                      </span>
                      <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading/85">
                        {step.phase}
                      </span>
                    </div>

                    <h3 className="mt-5 font-subheading text-xl font-extrabold leading-snug text-heading sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-text">
                      {step.description}
                    </p>
                  </div>

                  <p className="mt-6 rounded-[6px] bg-background px-3.5 py-2.5 font-body text-xs leading-relaxed text-heading/85">
                    <EnomotiaText text={step.note} />
                  </p>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Launch Sign-Up Registration */}
      <section id="join-registration" className="scroll-mt-24 bg-surface py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-14">
          <RevealBlock className="lg:col-span-5">
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              PRE-LAUNCH SIGN-UP UI
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
              Register Tier Interest Without Online Checkout.
            </h2>
            <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
              Real payment collection requires registered entity onboarding, club banking, and a
              verified merchant payment gateway — all in progress directly by the club. Rather than
              shipping a half-built checkout, this step records your selected tier cleanly so
              onboarding can switch on seamlessly once the gateway is active.
            </p>

            <div className="mt-8 rounded-[6px] bg-background p-5 shadow-[0_10px_28px_rgba(34,30,30,0.06)] sm:p-6">
              <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                ZERO PRE-GATEWAY BILLING
              </p>
              <p className="mt-2 font-body text-xs leading-relaxed text-heading/85 sm:text-sm">
                Clicking Register on any tier above pre-fills your Membership dispatch. No card
                details, UPI mandates, or advance fees are collected during pre-launch registration.
              </p>
            </div>
          </RevealBlock>

          <div className="lg:col-span-7">
            <RevealBlock delay={0.08}>
              <div className="rounded-[6px] bg-background p-6 shadow-[0_10px_28px_rgba(34,30,30,0.06)] sm:p-8 md:p-10">
                <ContactForm defaultTrack="Membership" />
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Membership FAQs */}
      <section id="membership-faqs" className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--editorial-container-max)] px-[var(--editorial-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
                MEMBERSHIP GOVERNANCE FAQ
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                Plain Answers on Access, Voting &amp; Billing.
              </h2>
            </div>

            <p className="font-body text-sm leading-relaxed text-text sm:text-base lg:col-span-5 lg:col-start-8">
              Key supporter questions on free Fan access, ₹300 Super Fan ballot rights, Member
              repeat-cycle election rules, and zero pre-gateway charging.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {faqs.map((faq, index) => (
              <RevealBlock key={faq.id} delay={index * 0.05} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-[6px] bg-surface p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-sports text-3xl leading-none tracking-wider text-primary">
                        {faq.number}
                      </span>
                      <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                        {faq.topic}
                      </span>
                    </div>

                    <h3 className="mt-4 font-subheading text-xl font-extrabold leading-snug text-heading sm:text-2xl">
                      {faq.question}
                    </h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-text sm:text-base">
                      <EnomotiaText text={faq.answer} />
                    </p>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
