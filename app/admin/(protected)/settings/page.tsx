import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DatabaseUnavailable } from "@/components/database-unavailable";
import { AdminSettingsForm } from "@/components/admin-settings-form";
import { getAdminUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableMessage, safeQuery } from "@/lib/safe-db";

export const metadata: Metadata = {
  title: "Website Settings | FS93"
};

export default async function AdminSettingsPage() {
  if (!(await getAdminUser())) redirect("/admin/login");

  const [settingsResult, repairServicesResult] = await Promise.all([
    safeQuery(() => prisma.websiteSetting.findFirst(), null),
    safeQuery(() => prisma.repairService.findMany({ orderBy: { startingPrice: "asc" } }), [])
  ]);
  if (!settingsResult.ok || !repairServicesResult.ok) {
    return <DatabaseUnavailable message={databaseUnavailableMessage(settingsResult.error || repairServicesResult.error)} />;
  }
  const settings = settingsResult.data;
  const repairServices = repairServicesResult.data;
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Website settings</h1>
      <AdminSettingsForm settings={settings} repairServices={repairServices} />
    </div>
  );
}
