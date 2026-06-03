import type { Metadata } from "next";
import { AdminProductManager } from "@/components/admin-product-manager";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Manage Second-hand iPhones | FS93"
};

export default async function AdminSecondHandPage() {
  const products = await prisma.product.findMany({ where: { isSecondHand: true }, orderBy: { createdAt: "desc" } });
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Second-hand iPhone management</h1>
      <AdminProductManager products={products} secondHandOnly />
    </div>
  );
}
