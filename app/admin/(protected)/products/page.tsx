import type { Metadata } from "next";
import { AdminProductManager } from "@/components/admin-product-manager";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Manage Products | FS93"
};

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <h1 className="mb-5 text-2xl font-semibold">Product management</h1>
      <AdminProductManager products={products} />
    </div>
  );
}
