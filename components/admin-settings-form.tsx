"use client";

import type { RepairService, WebsiteSetting } from "@prisma/client";
import { Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Field, inputClass, textareaClass } from "@/components/form-input";
import { Button, Card } from "@/components/ui";

export function AdminSettingsForm({ settings, repairServices }: { settings: WebsiteSetting | null; repairServices: RepairService[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    shopPhone: settings?.shopPhone || "+94 77 000 0000",
    whatsappNumber: settings?.whatsappNumber || "94770000000",
    email: settings?.email || "hello@fs93.lk",
    address: settings?.address || "Shop location placeholder",
    openingHours: settings?.openingHours || "Mon-Sat 9:30 AM - 7:30 PM",
    facebook: settings?.facebook || "https://facebook.com/fs93",
    instagram: settings?.instagram || "https://instagram.com/fs93",
    tiktok: settings?.tiktok || "https://tiktok.com/@fs93",
    heroTitle: settings?.heroTitle || "Premium iPhones, Trusted Repairs & Smart Deals",
    heroSubtitle: settings?.heroSubtitle || "FS93 sells brand-new iPhones, quality checked second-hand iPhones, accessories, and trusted iPhone repair services."
  });

  function setField(name: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function save() {
    try {
      const response = await fetch("/api/admin/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      setMessage(response.ok ? "Settings saved." : "Could not save settings.");
      if (response.ok) router.refresh();
    } catch {
      setMessage("Could not save settings. Please check your connection and try again.");
    }
  }

  async function saveRepairService(id: string, data: { startingPrice: number; estimatedTime: string }) {
    try {
      const response = await fetch(`/api/admin/repair-services/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setMessage(response.ok ? "Repair service price saved." : "Could not save repair service price.");
      if (response.ok) router.refresh();
    } catch {
      setMessage("Could not save repair service price. Please try again.");
    }
  }

  return (
    <Card>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["shopPhone", "Shop phone number"],
          ["whatsappNumber", "WhatsApp number"],
          ["email", "Email"],
          ["address", "Address"],
          ["openingHours", "Opening hours"],
          ["facebook", "Facebook"],
          ["instagram", "Instagram"],
          ["tiktok", "TikTok"],
          ["heroTitle", "Homepage hero text"]
        ].map(([name, label]) => (
          <Field label={label} key={name}>
            <input className={inputClass} value={form[name as keyof typeof form]} onChange={(event) => setField(name as keyof typeof form, event.target.value)} />
          </Field>
        ))}
      </div>
      <div className="mt-4">
        <Field label="Hero subtitle">
          <textarea className={textareaClass} value={form.heroSubtitle} onChange={(event) => setField("heroSubtitle", event.target.value)} />
        </Field>
      </div>
      <Button className="mt-5 gap-2" onClick={save}><Save size={16} /> Save settings</Button>
      {message && <p className="mt-4 rounded-lg border border-white/10 bg-white/[0.08] p-3 text-sm text-steel" role="status">{message}</p>}
      <div className="mt-8 border-t border-white/10 pt-6">
        <h2 className="text-xl font-semibold">Repair service starting prices</h2>
        <div className="mt-4 grid gap-3">
          {repairServices.map((service) => (
            <RepairServiceSetting service={service} onSave={saveRepairService} key={service.id} />
          ))}
        </div>
      </div>
    </Card>
  );
}

function RepairServiceSetting({ service, onSave }: { service: RepairService; onSave: (id: string, data: { startingPrice: number; estimatedTime: string }) => void }) {
  const [startingPrice, setStartingPrice] = useState(service.startingPrice);
  const [estimatedTime, setEstimatedTime] = useState(service.estimatedTime);

  return (
    <div className="grid gap-3 rounded-lg border border-white/10 bg-black/30 p-3 md:grid-cols-[1fr_160px_160px_auto] md:items-center">
      <p className="font-medium">{service.name}</p>
      <input className={inputClass} type="number" value={startingPrice} onChange={(event) => setStartingPrice(Number(event.target.value))} />
      <input className={inputClass} value={estimatedTime} onChange={(event) => setEstimatedTime(event.target.value)} />
      <button className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10" onClick={() => onSave(service.id, { startingPrice, estimatedTime })}>Save</button>
    </div>
  );
}
