import type { Metadata } from "next";
import { AdminRepairManager } from "@/components/admin-repair-manager";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Manage Repairs | FS93"
};

export default async function AdminRepairsPage() {
  const [repairs, settings] = await Promise.all([
    prisma.repairRequest.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.websiteSetting.findFirst()
  ]);
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Repair management</h1>
      <AdminRepairManager repairs={repairs} whatsappNumber={settings?.whatsappNumber || "94770000000"} />
    </div>
  );
}
