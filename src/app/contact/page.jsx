import { PageScaffoldPair } from "@/components/layout/PageScaffoldPair";

export const metadata = {
  title: "Contact Us",
  description: "Contact UnitedFC.",
};

export default function ContactPage() {
  return (
    <PageScaffoldPair
      eyebrow="Get in Touch"
      title="Contact Us"
      subtitle="Contact Us page placeholder. Contact channels and forms will be added in a future phase."
      secondHeading="Club Inquiries"
      secondDescription="Official club contact channels and inquiry forms will be added in a future phase."
    />
  );
}
