import type { Metadata } from "next";
import { CheckCircle, HeartHandshake, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { Card, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About FS93",
  description: "About FS93, a trusted local iPhone shop for sales, second-hand iPhones, accessories, and repairs."
};

export default function AboutPage() {
  const items: { Icon: LucideIcon; title: string; copy: string }[] = [
    { Icon: HeartHandshake, title: "Mission", copy: "Help local customers buy, repair, and maintain iPhones with confidence, clear pricing, and practical after-sale support." },
    { Icon: ShieldCheck, title: "Trust", copy: "Second-hand iPhones are checked before selling and listed with condition, battery health, warranty, and availability details." },
    { Icon: CheckCircle, title: "Checking process", copy: "FS93 checks key hardware and software functions, including battery, display, cameras, charging, speakers, network, buttons, and security features." },
    { Icon: Wrench, title: "Repair expertise", copy: "Repair requests are diagnosed carefully, with estimated cost and status tracking available through the admin panel." },
    { Icon: HeartHandshake, title: "Customer service", copy: "Customers can inquire by form or WhatsApp, reserve products, and book repair slots before visiting." }
  ];

  return (
    <main>
      <Section eyebrow="About" title="About FS93" subtitle="FS93 is a local iPhone-focused shop built around clean product advice, transparent checking, trusted repairs, and friendly customer service.">
        <div className="grid gap-5 md:grid-cols-2">
          {items.map(({ Icon, title, copy }) => (
            <Card key={title}>
              <Icon className="text-accent" />
              <h2 className="mt-4 text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-steel">{copy}</p>
            </Card>
          ))}
        </div>
      </Section>
    </main>
  );
}
