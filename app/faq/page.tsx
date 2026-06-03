import type { Metadata } from "next";
import { FAQAccordion } from "@/components/faq-accordion";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQ | FS93",
  description: "Answers about FS93 brand-new iPhones, second-hand iPhones, warranties, and repairs."
};

export default function FAQPage() {
  return (
    <main>
      <Section eyebrow="FAQ" title="Frequently asked questions" subtitle="Answers about products, second-hand checking, warranty, repairs, and reservations.">
        <FAQAccordion />
      </Section>
    </main>
  );
}
