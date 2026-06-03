import type { WebsiteSetting } from "@prisma/client";
import Link from "next/link";
import { Facebook, Instagram, MapPin, Music2, Phone } from "lucide-react";
import { whatsappUrl } from "@/lib/utils";

export function Footer({ settings }: { settings: WebsiteSetting | null }) {
  const whatsapp = settings?.whatsappNumber || "94770000000";

  return (
    <footer className="border-t border-white/10 bg-black px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <h2 className="text-2xl font-semibold">FS93</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-steel">
            Premium new and quality checked pre-owned iPhones, useful accessories, and trusted repair services for local customers.
          </p>
          <a className="mt-5 inline-flex items-center gap-2 rounded-full bg-frost px-4 py-2 text-sm font-semibold text-obsidian" href={whatsappUrl(whatsapp, "Hello FS93, I need help with an iPhone.")}>
            <Phone size={16} /> WhatsApp FS93
          </a>
        </div>
        <div>
          <h3 className="font-semibold">Explore</h3>
          <div className="mt-4 grid gap-2 text-sm text-steel">
            {["Products", "Second-hand", "Repairs", "About", "Contact", "FAQ"].map((item) => (
              <Link className="hover:text-frost" href={item === "Products" ? "/products" : `/${item.toLowerCase().replace("-", "-")}`} key={item}>
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-steel">
            <p className="flex gap-2"><MapPin size={16} /> {settings?.address || "Shop location placeholder"}</p>
            <p>{settings?.openingHours || "Opening hours placeholder"}</p>
            <p>{settings?.email || "hello@fs93.lk"}</p>
            <div className="flex gap-3 pt-2">
              <a aria-label="Facebook" href={settings?.facebook || "#"}><Facebook size={18} /></a>
              <a aria-label="Instagram" href={settings?.instagram || "#"}><Instagram size={18} /></a>
              <a aria-label="TikTok" href={settings?.tiktok || "#"}><Music2 size={18} /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
