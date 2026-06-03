import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DatabaseUnavailable } from "@/components/database-unavailable";
import { AdminProductManager } from "@/components/admin-product-manager";
import { getAdminUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { databaseUnavailableMessage, safeQuery } from "@/lib/safe-db";

export const metadata: Metadata = {
  title: "Manage Second-hand iPhones | FS93"
};

export default async function AdminSecondHandPage() {
  if (!(await getAdminUser())) redirect("/admin/login");

  const productsResult = await safeQuery(() => prisma.product.findMany({ where: { isSecondHand: true }, orderBy: { createdAt: "desc" } }), []);
  if (!productsResult.ok) return <DatabaseUnavailable message={databaseUnavailableMessage(productsResult.error)} />;
  const products = productsResult.data;
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Second-hand iPhone management</h1>
      <AdminProductManager products={products} secondHandOnly />
    </div>
  );
}
