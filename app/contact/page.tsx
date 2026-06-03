import type { Metadata } from "next";
import { Facebook, Instagram, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { Card, Section } from "@/components/ui";
import { fallbackSettings } from "@/lib/fallback-data";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import { whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact FS93",
  description: "Contact FS93 for iPhones, second-hand deals, accessories, and repair bookings."
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settingsResult = await safeQuery(() => prisma.websiteSetting.findFirst(), fallbackSettings);
  const settings = settingsResult.data || fallbackSettings;
  const whatsapp = settings.whatsappNumber;

  return (
    <main>
      <Section eyebrow="Contact" title="Contact FS93" subtitle="Send a message, open WhatsApp, or visit the shop location placeholder.">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-5">
            <Card>
              <h2 className="text-xl font-semibold">Shop details</h2>
              <div className="mt-5 space-y-4 text-sm text-steel">
                <p className="flex gap-3"><Phone size={18} /> {settings?.shopPhone || "+94 77 000 0000"}</p>
                <p className="flex gap-3"><MessageCircle size={18} /> {settings?.whatsappNumber || "94770000000"}</p>
                <p>{settings?.email || "hello@fs93.lk"}</p>
                <p className="flex gap-3"><MapPin size={18} /> {settings?.address || "Shop location placeholder"}</p>
                <p>{settings?.openingHours || "Mon-Sat 9:30 AM - 7:30 PM"}</p>
              </div>
              <a className="mt-6 inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white" href={whatsappUrl(whatsapp, "Hello FS93, I would like to contact you.")}>Open WhatsApp</a>
            </Card>
            <Card>
              <h2 className="text-xl font-semibold">Social links</h2>
              <div className="mt-5 flex gap-4 text-steel">
                <a href={settings?.facebook || "#"} aria-label="Facebook"><Facebook /></a>
                <a href={settings?.instagram || "#"} aria-label="Instagram"><Instagram /></a>
                <a href={settings?.tiktok || "#"} aria-label="TikTok"><Music2 /></a>
              </div>
            </Card>
            <Card className="min-h-64">
              <h2 className="text-xl font-semibold">Google Map</h2>
              <div className="mt-5 grid min-h-44 place-items-center rounded-lg border border-dashed border-white/15 bg-black/30 text-sm text-steel">Google Map embed placeholder</div>
            </Card>
          </div>
          <Card>
            <h2 className="text-2xl font-semibold">Send a message</h2>
            <p className="mb-5 mt-2 text-sm text-steel">Ask about current stock, reservations, accessories, or repair slots.</p>
            <InquiryForm type="Contact" />
          </Card>
        </div>
      </Section>
    </main>
  );
}
