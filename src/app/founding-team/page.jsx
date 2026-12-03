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
          <section className="flex min-h-[100svh] items-center bg-surface py-20 md:py-28">
            <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
              <RevealBlock>
                <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
                  {thesis.eyebrow}
                </p>
                <h2 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold leading-tight text-heading sm:text-5xl">
                  {thesis.title}
                </h2>
                <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-text sm:text-lg">
                  {thesis.description}
                </p>

                <div className="mt-14 grid grid-cols-2 gap-8 border-t border-divider pt-10 md:grid-cols-4">
                  {thesis.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-sports text-5xl tracking-wide text-accent sm:text-6xl">
                        {metric.value}
                      </p>
                      <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading sm:text-sm">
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

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock>
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {leaders.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-heading sm:text-5xl">
              {leaders.title}
            </h2>
            <p className="mt-3 max-w-2xl font-body text-base text-text">{leaders.subtitle}</p>
          </RevealBlock>

          <div className="mt-12 divide-y divide-divider/60">
            {leaders.members.map((member, index) => (
              <RevealBlock key={member.index} delay={index * 0.04}>
                <div className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-[4rem_18rem_1fr] lg:items-baseline lg:gap-8">
                  <span className="font-sports text-3xl tracking-wider text-accent">
                    {member.index}
                  </span>

                  <div>
                    <h3 className="font-heading text-2xl font-bold text-heading">{member.name}</h3>
                    <p className="mt-1 font-body text-xs font-bold uppercase tracking-[0.16em] text-accent">
                      {member.role}
                    </p>
                  </div>

                  <div>
                    <p className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-heading/80">
                      {member.focus}
                    </p>
                    <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-text sm:text-base">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-section py-20 md:py-28">
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--section-padding-x)]">
          <RevealBlock>
            <p className="font-body text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {principles.eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-heading sm:text-5xl">
              {principles.title}
            </h2>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {principles.items.map((item) => (
              <RevealBlock key={item.code} className="border-t border-divider pt-6">
                <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-accent">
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
