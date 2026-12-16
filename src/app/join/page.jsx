import { ContactForm } from "@/components/contact/ContactForm";
import { MembershipPricingSection } from "@/components/contact/MembershipPricingTable";
import { JoinOnboardingStepper } from "@/components/join/JoinOnboardingStepper";
import { MembershipFaqSection } from "@/components/join/MembershipFaqSection";
import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";

export const metadata = {
  title: "Join the Club",
  description:
    "Four provisional membership tiers (Fan, Super Fan, Member, Super Member), pre-launch onboarding steps, membership FAQs, and supporter sign-up ahead of payment gateway activation.",
};

export default function JoinPage() {
  const { onboardingSteps } = JOIN_MEMBERSHIP_DATA;

  return (
    <main className="overflow-x-clip bg-background">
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

      {/* Interactive Pre-Launch Corporate Onboarding Stepper */}
      <JoinOnboardingStepper steps={onboardingSteps} />

      {/* Corporate Pre-Launch Sign-Up Registration */}
      <section
        id="join-registration"
        className="scroll-mt-24 bg-section py-14 text-heading lg:py-28"
      >
        <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-6 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-16">
          {/* Compact Mobile Header & 3-Up Compliance Summary Strip (< lg) */}
          <div className="lg:hidden">
            <p className="font-accent text-lg italic tracking-tight text-focus-ring">
              / Pre-Launch Sign-Up
            </p>
            <h2 className="mt-1.5 font-heading text-[1.75rem] font-extrabold leading-[1.08] tracking-tight">
              <span className="block text-heading">Register Tier Interest Without</span>
              <span className="block text-focus-ring">Online Checkout.</span>
            </h2>
            <p className="mt-2.5 font-body text-xs leading-relaxed text-text">
              Entity banking and gateway onboarding are underway. Record your selected tier now so
              activation turns on seamlessly once live billing opens.
            </p>

            {/* 3-Up Fade-Up Compliance Summary Strip */}
            <dl className="mt-4 grid grid-cols-3 divide-x divide-divider/60 rounded-2xl border border-background/80 bg-gradient-to-b from-background via-background/95 to-background/80 p-3 shadow-[0_14px_38px_rgba(34, 30, 30,0.06)]">
              <div className="pr-2">
                <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.08em] text-focus-ring">
                  Billing Mode
                </dt>
                <dd className="mt-1 font-body text-[11px] font-semibold leading-tight text-heading">
                  ₹0 Pre-Gateway
                </dd>
              </div>
              <div className="px-2">
                <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.08em] text-focus-ring">
                  Tier Sync
                </dt>
                <dd className="mt-1 font-body text-[11px] font-semibold leading-tight text-heading">
                  Auto-Fills Above
                </dd>
              </div>
              <div className="pl-2">
                <dt className="font-subheading text-[9px] font-bold uppercase tracking-[0.08em] text-focus-ring">
                  Response
                </dt>
                <dd className="mt-1 font-body text-[11px] font-semibold leading-tight text-heading">
                  24–48 HRS • Mon–Sat
                </dd>
              </div>
            </dl>
          </div>

          {/* Desktop Sticky Header & Specification Strip (lg+) — Unchanged */}
          <div className="hidden lg:sticky lg:top-[calc(var(--navbar-height)+2rem)] lg:col-span-5 lg:block">
            <p className="font-accent text-2xl italic tracking-tight text-focus-ring sm:text-[1.75rem]">
              / Pre-Launch Sign-Up
            </p>
            <h2 className="mt-2 font-heading text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              <span className="block text-heading">Register Tier Interest Without</span>
              <span className="block text-focus-ring">Online Checkout.</span>
            </h2>
            <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
              Real payment collection requires registered entity onboarding, club banking, and a
              verified merchant payment gateway — all in progress directly by the club. Rather than
              shipping a half-built checkout, this step records your selected tier cleanly so
              onboarding can switch on seamlessly once the gateway is active.
            </p>

            {/* Hairline Compliance Specification Strip */}
            <dl className="mt-8 divide-y divide-divider border-t border-b border-divider text-xs sm:text-sm">
              <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="font-subheading font-bold uppercase tracking-[0.14em] text-text">
                  Billing Mode
                </dt>
                <dd className="font-body font-semibold text-heading sm:text-right">
                  Zero Pre-Gateway Charging
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="font-subheading font-bold uppercase tracking-[0.14em] text-text">
                  Registration Flow
                </dt>
                <dd className="font-body font-semibold text-heading sm:text-right">
                  Auto-Syncs Selected Tier Above
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="font-subheading font-bold uppercase tracking-[0.14em] text-text">
                  Response Window
                </dt>
                <dd className="font-body font-semibold text-heading sm:text-right">
                  24–48 HRS • Mon–Sat
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <ContactForm defaultTrack="Membership" />
          </div>
        </div>
      </section>

      {/* Corporate Membership FAQs */}
      <MembershipFaqSection />
    </main>
  );
}
