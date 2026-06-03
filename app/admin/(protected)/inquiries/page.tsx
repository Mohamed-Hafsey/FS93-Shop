import type { Metadata } from "next";
import { AdminInquiryManager } from "@/components/admin-inquiry-manager";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Manage Inquiries | FS93"
};

export default async function AdminInquiriesPage() {
  const [inquiries, settings] = await Promise.all([
    prisma.inquiry.findMany({ include: { product: true }, orderBy: { createdAt: "desc" } }),
    prisma.websiteSetting.findFirst()
  ]);
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Inquiry management</h1>
      <AdminInquiryManager inquiries={inquiries} whatsappNumber={settings?.whatsappNumber || "94770000000"} />
    </div>
  );
}
