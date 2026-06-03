import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DatabaseUnavailable } from "@/components/database-unavailable";
import { AdminInquiryManager } from "@/components/admin-inquiry-manager";
import { getAdminUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableMessage, safeQuery } from "@/lib/safe-db";

export const metadata: Metadata = {
  title: "Manage Inquiries | FS93"
};

export default async function AdminInquiriesPage() {
  if (!(await getAdminUser())) redirect("/admin/login");

  const [inquiriesResult, settingsResult] = await Promise.all([
    safeQuery(() => prisma.inquiry.findMany({ include: { product: true }, orderBy: { createdAt: "desc" } }), []),
    safeQuery(() => prisma.websiteSetting.findFirst(), null)
  ]);
  if (!inquiriesResult.ok || !settingsResult.ok) {
    return <DatabaseUnavailable message={databaseUnavailableMessage(inquiriesResult.error || settingsResult.error)} />;
  }
  const inquiries = inquiriesResult.data;
  const settings = settingsResult.data;
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Inquiry management</h1>
      <AdminInquiryManager inquiries={inquiries} whatsappNumber={settings?.whatsappNumber || "94770000000"} />
    </div>
  );
}
