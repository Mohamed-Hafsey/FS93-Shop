import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button";
import { prisma } from "@/lib/prisma";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FS93 | Premium iPhones & iPhone Repairs",
  description: "Buy brand-new and second-hand iPhones from FS93 and book trusted iPhone repair services."
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await prisma.websiteSetting.findFirst().catch(() => null);
  const whatsappNumber = settings?.whatsappNumber || "94770000000";

  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-obsidian text-frost antialiased`}>
        <Navbar whatsappNumber={whatsappNumber} />
        {children}
        <Footer settings={settings} />
        <WhatsAppFloatingButton number={whatsappNumber} />
      </body>
    </html>
  );
}
