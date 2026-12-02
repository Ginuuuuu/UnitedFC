import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Squad",
  description: "The UnitedFC squad.",
};

export default function SquadPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-heading text-4xl font-extrabold tracking-tight text-primary">Squad</h1>
      <p className="mt-4 max-w-2xl font-body text-base text-text/80">
        Squad page placeholder. Roster details and player presentations will be added in a future
        phase.
      </p>
    </main>
  );
}
