import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { RepairBookingForm } from "@/components/repair-booking-form";
import { RepairServiceCard } from "@/components/repair-service-card";
import { Card, Section } from "@/components/ui";
import { fallbackRepairServices, fallbackSettings } from "@/lib/fallback-data";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import { whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "iPhone Repairs | FS93",
  description: "Book trusted iPhone repair services at FS93."
};

export const dynamic = "force-dynamic";

export default async function RepairsPage() {
  const [settingsResult, servicesResult] = await Promise.all([
    safeQuery(() => prisma.websiteSetting.findFirst(), fallbackSettings),
    safeQuery(() => prisma.repairService.findMany({ where: { active: true }, orderBy: { startingPrice: "asc" } }), fallbackRepairServices)
  ]);
  const settings = settingsResult.data || fallbackSettings;
  const services = servicesResult.data.length ? servicesResult.data : fallbackRepairServices;
  const whatsapp = settings.whatsappNumber;

  return (
    <main>
      <Section eyebrow="Repairs" title="Book trusted iPhone repair services" subtitle="Choose a service, submit a repair request, or message FS93 directly for a quick estimate.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => <RepairServiceCard service={service} key={service.id} />)}
        </div>
      </Section>
      <Section className="bg-black/30">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <h2 className="text-2xl font-semibold">Repair booking</h2>
            <p className="mt-3 text-sm leading-6 text-steel">Submit the issue details and preferred date. FS93 will confirm diagnosis, queue, and estimate before repair work proceeds.</p>
            <a className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white" href={whatsappUrl(whatsapp, "Hello FS93, I would like to book an iPhone repair.")}>
              <MessageCircle size={16} /> WhatsApp repair booking
            </a>
          </Card>
          <Card>
            <RepairBookingForm />
          </Card>
        </div>
      </Section>
    </main>
  );
}
