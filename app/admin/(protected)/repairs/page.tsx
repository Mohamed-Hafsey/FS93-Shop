import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DatabaseUnavailable } from "@/components/database-unavailable";
import { AdminRepairManager } from "@/components/admin-repair-manager";
import { getAdminUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableMessage, safeQuery } from "@/lib/safe-db";

export const metadata: Metadata = {
  title: "Manage Repairs | FS93"
};

export default async function AdminRepairsPage() {
  if (!(await getAdminUser())) redirect("/admin/login");

  const [repairsResult, settingsResult] = await Promise.all([
    safeQuery(() => prisma.repairRequest.findMany({ orderBy: { createdAt: "desc" } }), []),
    safeQuery(() => prisma.websiteSetting.findFirst(), null)
  ]);
  if (!repairsResult.ok || !settingsResult.ok) {
    return <DatabaseUnavailable message={databaseUnavailableMessage(repairsResult.error || settingsResult.error)} />;
  }
  const repairs = repairsResult.data;
  const settings = settingsResult.data;
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Repair management</h1>
      <AdminRepairManager repairs={repairs} whatsappNumber={settings?.whatsappNumber || "94770000000"} />
    </div>
  );
}
