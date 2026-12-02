import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Founding Team",
  description: "The founding team of UnitedFC.",
};

export default function FoundingTeamPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-heading text-4xl font-extrabold tracking-tight text-primary">
        Founding Team
      </h1>
      <p className="mt-4 max-w-2xl font-body text-base text-text/80">
        Founding Team page placeholder. Content will be added in a future phase.
      </p>
    </main>
  );
}
