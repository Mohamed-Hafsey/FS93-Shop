import type { Metadata } from "next";
import { AdminSettingsForm } from "@/components/admin-settings-form";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Website Settings | FS93"
};

export default async function AdminSettingsPage() {
  const [settings, repairServices] = await Promise.all([
    prisma.websiteSetting.findFirst(),
    prisma.repairService.findMany({ orderBy: { startingPrice: "asc" } })
  ]);
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Website settings</h1>
      <AdminSettingsForm settings={settings} repairServices={repairServices} />
    </div>
  );
}
