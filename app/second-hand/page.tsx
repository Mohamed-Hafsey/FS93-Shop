import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Card, Section } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { fallbackProducts, fallbackSettings } from "@/lib/fallback-data";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import { formatPrice, jsonArray, whatsappUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Second-hand iPhones | FS93",
  description: "Find quality checked used iPhones with warranty from FS93."
};

export const dynamic = "force-dynamic";

export default async function SecondHandPage() {
  const [settingsResult, productsResult] = await Promise.all([
    safeQuery(() => prisma.websiteSetting.findFirst(), fallbackSettings),
    safeQuery(() => prisma.product.findMany({ where: { isSecondHand: true }, orderBy: { price: "asc" } }), fallbackProducts.filter((product) => product.isSecondHand))
  ]);
  const settings = settingsResult.data || fallbackSettings;
  const products = productsResult.data.length ? productsResult.data : fallbackProducts.filter((product) => product.isSecondHand);
  const whatsapp = settings.whatsappNumber;

  return (
    <main>
      <Section eyebrow="Pre-owned" title="Quality checked second-hand iPhones" subtitle="Used iPhones include battery health, condition grade, inspection notes, repaired parts, box and charger status, unlock status, warranty, price, and availability.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const image = jsonArray(product.images)[0] || "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80";
            return (
              <Card className="overflow-hidden p-0" key={product.id}>
                <div className="relative aspect-[4/3] overflow-hidden bg-graphite">
                  <Image alt={product.name} className="object-cover" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" src={image} />
                </div>
                <div className="p-5">
                  <div className="mb-4 flex flex-wrap gap-2">
                    <StatusBadge status={product.availability} />
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">Grade {product.conditionGrade || "Checked"}</span>
                  </div>
                  <h2 className="text-xl font-semibold">{product.name}</h2>
                  <p className="mt-2 text-sm text-steel">{product.storage} · {product.color} · {product.condition}</p>
                  <p className="mt-4 text-2xl font-semibold">{formatPrice(product.discountPrice || product.price)}</p>
                  <div className="mt-5 grid gap-2 text-sm text-steel">
                    <p>Battery health: <span className="text-frost">{product.batteryHealth ? `${product.batteryHealth}%` : "N/A"}</span></p>
                    <p>Inspection: <span className="text-frost">{product.inspectionNotes || "Checked by FS93"}</span></p>
                    <p>Repaired parts: <span className="text-frost">{product.repairedParts || "None reported"}</span></p>
                    <p>Box: <span className="text-frost">{product.boxAvailable ? "Available" : "Not included"}</span></p>
                    <p>Charger: <span className="text-frost">{product.chargerAvailable ? "Available" : "Not included"}</span></p>
                    <p>Network: <span className="text-frost">{product.networkUnlocked ? "Unlocked" : "Check with FS93"}</span></p>
                    <p>Warranty: <span className="text-frost">{product.warranty}</span></p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <Link className="flex-1 rounded-full bg-frost px-4 py-2 text-center text-sm font-semibold text-obsidian" href={`/products/${product.slug}`}>View details</Link>
                    <a className="flex-1 rounded-full border border-white/15 px-4 py-2 text-center text-sm font-semibold hover:bg-white/10" href={whatsappUrl(whatsapp, `Hello FS93, I am interested in ${product.name}. Is it available?`)}>WhatsApp</a>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>
      <Section className="bg-black/30">
        <Card className="grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-center">
          <ShieldCheck className="text-accent" size={42} />
          <div>
            <h2 className="text-2xl font-semibold">Checked before selling</h2>
            <p className="mt-2 text-sm leading-6 text-steel">FS93 checks battery health, display, cameras, charging, speakers, network unlock status, Face ID or Touch ID where available, and overall condition before listing second-hand devices.</p>
          </div>
          <Link className="rounded-full bg-frost px-5 py-3 text-center text-sm font-semibold text-obsidian" href="/contact">Ask about a device</Link>
        </Card>
      </Section>
    </main>
  );
}
