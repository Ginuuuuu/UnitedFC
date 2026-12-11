import { EnomotiaText } from "@/components/ui/EnomotiaText";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { JOIN_MEMBERSHIP_DATA } from "@/data/join";

export function OnboardingTrackSection() {
  const { onboardingSteps } = JOIN_MEMBERSHIP_DATA;

  return (
    <section id="onboarding" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[var(--editorial-container-max)] grid-cols-1 items-start gap-12 px-[var(--editorial-padding-x)] lg:grid-cols-12 lg:gap-14">
        {/* Sticky Editorial Narrative Column */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <RevealBlock>
            <p className="font-subheading text-xs font-bold uppercase tracking-[0.22em] text-primary">
              PRE-LAUNCH ONBOARDING
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-heading sm:text-5xl">
              Four Steps From Tier Interest to Verified Ballot.
            </h2>
            <p className="mt-5 font-body text-sm leading-relaxed text-text sm:text-base">
              Provisional supporter sign-up records your tier preference without charging a single
              rupee early — switching seamlessly to live membership activation once entity banking
              and payment gateway onboarding complete.
            </p>

            <div className="mt-8 rounded-[6px] bg-primary p-6 text-on-primary">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-subheading text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  ONBOARDING CADENCE
                </p>
                <span className="rounded-[6px] bg-secondary px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-on-primary">
                  ₹0 Charged Early
                </span>
              </div>
              <p className="mt-3 font-subheading text-lg font-extrabold leading-snug text-on-primary">
                Intent logged now. Billing switches on only after club banking &amp; gateway audit.
              </p>
              <p className="mt-2 font-body text-xs leading-relaxed text-on-primary/80 sm:text-sm">
                Supporters receive priority dispatch notifications before any membership activation
                charge goes live.
              </p>
            </div>
          </RevealBlock>
        </div>

        {/* Stepped Horizontal Progression Bands */}
        <div className="space-y-4 lg:col-span-7">
          {onboardingSteps.map((step, index) => (
            <RevealBlock key={step.number} delay={index * 0.05}>
              <article className="grid grid-cols-1 gap-5 rounded-[6px] bg-section p-6 sm:grid-cols-[7.5rem_1fr] sm:items-start sm:gap-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-start sm:justify-start sm:gap-2.5">
                  <span className="font-sports text-5xl leading-none tracking-wider text-primary">
                    {step.number}
                  </span>
                  <span className="rounded-[6px] bg-background px-2.5 py-1 font-subheading text-[10px] font-bold uppercase tracking-[0.14em] text-heading">
                    {step.phase}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="font-subheading text-xl font-extrabold leading-snug text-heading sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 font-body text-sm leading-relaxed text-text sm:text-base">
                    {step.description}
                  </p>
                  <p className="mt-4 rounded-[6px] bg-background px-3.5 py-2.5 font-body text-xs leading-relaxed text-heading/85">
                    <EnomotiaText text={step.note} />
                  </p>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
