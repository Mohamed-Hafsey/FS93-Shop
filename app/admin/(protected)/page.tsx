import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DatabaseUnavailable } from "@/components/database-unavailable";
import { DashboardCard } from "@/components/dashboard-card";
import { DataTable } from "@/components/data-table";
import { StatusBadge } from "@/components/status-badge";
import { getAdminUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableMessage, safeQuery } from "@/lib/safe-db";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Dashboard | FS93"
};

export default async function AdminDashboardPage() {
  if (!(await getAdminUser())) redirect("/admin/login");

  const [productsResult, repairsResult, inquiriesResult, repairCountResult, inquiryCountResult] = await Promise.all([
    safeQuery(() => prisma.product.findMany({ orderBy: { createdAt: "desc" } }), []),
    safeQuery(() => prisma.repairRequest.findMany({ take: 6, orderBy: { createdAt: "desc" } }), []),
    safeQuery(() => prisma.inquiry.findMany({ take: 6, include: { product: true }, orderBy: { createdAt: "desc" } }), []),
    safeQuery(() => prisma.repairRequest.count(), 0),
    safeQuery(() => prisma.inquiry.count(), 0)
  ]);

  if (!productsResult.ok || !repairsResult.ok || !inquiriesResult.ok || !repairCountResult.ok || !inquiryCountResult.ok) {
    return <DatabaseUnavailable message={databaseUnavailableMessage(productsResult.error || repairsResult.error || inquiriesResult.error || repairCountResult.error || inquiryCountResult.error)} />;
  }

  const products = productsResult.data;
  const repairs = repairsResult.data;
  const inquiries = inquiriesResult.data;
  const available = products.filter((item) => item.availability === "Available").length;
  const sold = products.filter((item) => item.availability === "Sold").length;
  const secondHand = products.filter((item) => item.isSecondHand).length;
  const lowStock = products.filter((item) => item.availability !== "Available").length;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard label="Total products" value={products.length} />
        <DashboardCard label="Available products" value={available} />
        <DashboardCard label="Sold products" value={sold} />
        <DashboardCard label="Second-hand iPhones" value={secondHand} />
        <DashboardCard label="Repair requests" value={repairCountResult.data} />
        <DashboardCard label="Customer inquiries" value={inquiryCountResult.data} />
        <DashboardCard label="Low stock products" value={lowStock} />
        <DashboardCard label="Stock value" value={formatPrice(products.reduce((sum, product) => sum + (product.availability === "Available" ? product.discountPrice || product.price : 0), 0))} />
      </div>

      <DataTable title="Recent repair requests">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-white/5 text-steel"><tr>{["Customer", "Phone", "Model", "Issue", "Status"].map((head) => <th className="px-4 py-3 font-medium" key={head}>{head}</th>)}</tr></thead>
          <tbody className="divide-y divide-white/10">
            {repairs.map((repair) => (
              <tr key={repair.id}>
                <td className="px-4 py-3 font-medium">{repair.customerName}</td>
                <td className="px-4 py-3 text-steel">{repair.phone}</td>
                <td className="px-4 py-3 text-steel">{repair.iPhoneModel}</td>
                <td className="px-4 py-3 text-steel">{repair.issueType}</td>
                <td className="px-4 py-3"><StatusBadge status={repair.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>

      <DataTable title="Recent product inquiries">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-white/5 text-steel"><tr>{["Customer", "Phone", "Product", "Status"].map((head) => <th className="px-4 py-3 font-medium" key={head}>{head}</th>)}</tr></thead>
          <tbody className="divide-y divide-white/10">
            {inquiries.map((inquiry) => (
              <tr key={inquiry.id}>
                <td className="px-4 py-3 font-medium">{inquiry.customerName}</td>
                <td className="px-4 py-3 text-steel">{inquiry.phone}</td>
                <td className="px-4 py-3 text-steel">{inquiry.product?.name || inquiry.type}</td>
                <td className="px-4 py-3"><StatusBadge status={inquiry.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>

      <DataTable title="Product status overview">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-white/5 text-steel"><tr>{["Product", "Category", "Price", "Status"].map((head) => <th className="px-4 py-3 font-medium" key={head}>{head}</th>)}</tr></thead>
          <tbody className="divide-y divide-white/10">
            {products.slice(0, 8).map((product) => (
              <tr key={product.id}>
                <td className="px-4 py-3 font-medium">{product.name}</td>
                <td className="px-4 py-3 text-steel">{product.category}</td>
                <td className="px-4 py-3 text-steel">{formatPrice(product.discountPrice || product.price)}</td>
                <td className="px-4 py-3"><StatusBadge status={product.availability} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>
    </div>
  );
}
