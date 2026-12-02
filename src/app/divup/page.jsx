import { PageScaffoldPair } from "@/components/layout/PageScaffoldPair";

export const metadata = {
  title: "DIVUP",
  description: "DIVUP overview, statistics, past game and next game information.",
};

export default function DivupPage() {
  return (
    <PageScaffoldPair
      eyebrow="Competition & Matchday"
      title="DIVUP"
      subtitle="DIVUP page placeholder. Planned sections for future phases: DIVUP explainer, statistics, past game information, and next game information."
      secondHeading="Matchday & Statistics Overview"
      secondDescription="DIVUP explainer, live statistics, past results, and upcoming fixture details will appear here."
    />
  );
}
