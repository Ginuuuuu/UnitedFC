import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DIVUP",
  description: "DIVUP overview, statistics, past game and next game information.",
};

export default function DivupPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-heading text-4xl font-extrabold tracking-tight text-primary">DIVUP</h1>
      <p className="mt-4 max-w-2xl font-body text-base text-text/80">
        DIVUP page placeholder. Planned sections for future phases: DIVUP explainer, statistics,
        past game information, and next game information.
      </p>
    </main>
  );
}
