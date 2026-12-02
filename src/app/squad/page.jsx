import { PageScaffoldPair } from "@/components/layout/PageScaffoldPair";

export const metadata = {
  title: "Squad",
  description: "The UnitedFC squad.",
};

export default function SquadPage() {
  return (
    <PageScaffoldPair
      eyebrow="First Team"
      title="Squad"
      subtitle="Squad page placeholder. Roster details and player presentations will be added in a future phase."
      secondHeading="Team Roster"
      secondDescription="Full squad listings and position groupings will be added in upcoming development phases."
    />
  );
}
