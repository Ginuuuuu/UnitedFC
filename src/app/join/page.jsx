import { ContactForm } from "@/components/contact/ContactForm";
import { MembershipPricingSection } from "@/components/contact/MembershipPricingTable";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";

export const metadata = {
  title: "Join the Club",
  description:
    "Four provisional membership tiers (Fan, Super Fan, Member, Super Member) and supporter sign-up UI ahead of payment gateway activation.",
};

export default function JoinPage() {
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

      <section id="join-registration" className="scroll-mt-24 bg-section py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-16">
          <RevealBlock className="lg:col-span-5">
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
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
          </RevealBlock>

          <div className="lg:col-span-6 lg:col-start-7">
            <RevealBlock delay={0.08}>
              <ContactForm defaultTrack="Membership" />
            </RevealBlock>
          </div>
        </div>
      </section>
    </main>
  );
}
