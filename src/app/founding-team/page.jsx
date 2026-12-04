import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { SectionTransitionPair } from "@/components/layout/SectionTransition";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { FOUNDING_TEAM_DATA } from "@/data/clubPages";

export const metadata = {
  title: "Founding Team",
  description:
    "Leadership, operations board, and front-office standards behind United Thamizhagam FC.",
};

export default function FoundingTeamPage() {
  const { thesis, leaders, principles } = FOUNDING_TEAM_DATA;

  return (
    <main className="bg-background">
      <SectionTransitionPair
        firstSection={
          <EditorialPageHero
            word="founders"
            description="Seven day-ones building United Thamizhagam FC like a modern front office — zero gatekeeping, zero ego."
            bullets={[
              "Project 2047 club architecture",
              "Merit-first scouting & operations",
              "Community & matchday governance",
            ]}
          />
        }
        secondSection={
          <section className="w-full bg-surface py-24 md:py-32">
            <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
              <RevealBlock>
                <div className="grid grid-cols-1 items-end gap-8 border-b border-divider pb-12 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-7">
                    <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                      {thesis.eyebrow}
                    </p>
                    <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                      {thesis.title}
                    </h2>
                  </div>

                  <p className="font-body text-base leading-relaxed text-text sm:text-lg lg:col-span-5">
                    {thesis.description}
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-12 lg:gap-12">
                  {thesis.metrics.map((metric) => (
                    <div key={metric.label} className="lg:col-span-3">
                      <p className="font-sports text-5xl leading-none tracking-wide text-primary sm:text-6xl">
                        {metric.value}
                      </p>
                      <p className="mt-3 font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading sm:text-sm">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </RevealBlock>
            </div>
          </section>
        }
      />

      <section className="w-full bg-background py-24 md:py-32">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 border-b border-divider pb-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {leaders.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                {leaders.title}
              </h2>
            </div>

            <p className="font-body text-base leading-relaxed text-text sm:text-lg lg:col-span-5">
              {leaders.subtitle}
            </p>
          </RevealBlock>

          <div className="divide-y divide-divider border-b border-divider">
            {leaders.members.map((member, index) => (
              <RevealBlock key={member.index} delay={Math.min(index * 0.04, 0.2)}>
                <div className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-12">
                  <span className="font-sports text-3xl leading-none tracking-wider text-primary lg:col-span-1">
                    {member.index}
                  </span>

                  <div className="lg:col-span-4">
                    <h3 className="font-heading text-2xl font-bold text-heading">{member.name}</h3>
                    <p className="mt-1.5 font-body text-xs font-bold uppercase tracking-[0.16em] text-primary">
                      {member.role}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading/80">
                      {member.focus}
                    </p>
                    <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-section py-24 md:py-32">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock className="grid grid-cols-1 items-end gap-8 border-b border-divider pb-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-primary">
                {principles.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                {principles.title}
              </h2>
            </div>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
            {principles.items.map((item) => (
              <RevealBlock key={item.code} className="border-t border-divider pt-6 lg:col-span-6">
                <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  {item.code}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-heading">{item.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-text sm:text-base">
                  {item.detail}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
