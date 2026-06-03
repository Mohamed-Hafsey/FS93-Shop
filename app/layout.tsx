import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button";
import { fallbackSettings } from "@/lib/fallback-data";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FS93 | Premium iPhones & iPhone Repairs",
  description: "Buy brand-new and second-hand iPhones from FS93 and book trusted iPhone repair services."
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { data: settings } = await safeQuery(() => prisma.websiteSetting.findFirst(), fallbackSettings);
  const activeSettings = settings || fallbackSettings;
  const whatsappNumber = activeSettings.whatsappNumber;

  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-obsidian text-frost antialiased`}>
        <Navbar whatsappNumber={whatsappNumber} />
        {children}
        <Footer settings={activeSettings} />
        <WhatsAppFloatingButton number={whatsappNumber} />
      </body>
    </html>
  );
}
