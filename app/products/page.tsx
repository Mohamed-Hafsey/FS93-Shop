import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";
import { ProductCard } from "@/components/product-card";
import { ProductFilters } from "@/components/product-filters";
import { Section } from "@/components/ui";
import { fallbackProducts, fallbackSettings } from "@/lib/fallback-data";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";

export const metadata: Metadata = {
  title: "Products | FS93",
  description: "Buy brand-new and second-hand iPhones from FS93 with accessories, warranty details, and WhatsApp inquiry."
};

export const dynamic = "force-dynamic";

function listOptions(values: string[]) {
  return Array.from(new Set(values.filter(Boolean))).sort();
}

function numericFilter(value?: string) {
  if (!value) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export default async function ProductsPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const [productsResult, settingsResult] = await Promise.all([
    safeQuery(() => prisma.product.findMany({ orderBy: { createdAt: "desc" } }), fallbackProducts),
    safeQuery(() => prisma.websiteSetting.findFirst(), fallbackSettings)
  ]);
  const all = productsResult.data.length ? productsResult.data : fallbackProducts;
  const settings = settingsResult.data || fallbackSettings;
  const whatsapp = settings.whatsappNumber;
  const minPrice = numericFilter(searchParams.minPrice);
  const maxPrice = numericFilter(searchParams.maxPrice);
  const minBatteryHealth = numericFilter(searchParams.batteryHealth);

  let products = all.filter((product) => {
    const price = product.discountPrice || product.price;
    const search = searchParams.search?.toLowerCase();
    return (
      (!search || `${product.name} ${product.model} ${product.storage} ${product.color}`.toLowerCase().includes(search)) &&
      (!searchParams.category || product.category === searchParams.category) &&
      (!searchParams.model || product.model === searchParams.model) &&
      (!searchParams.storage || product.storage === searchParams.storage) &&
      (!searchParams.condition || product.condition === searchParams.condition) &&
      (!searchParams.availability || product.availability === searchParams.availability) &&
      (minBatteryHealth === null || (product.batteryHealth || 0) >= minBatteryHealth) &&
      (minPrice === null || price >= minPrice) &&
      (maxPrice === null || price <= maxPrice)
    );
  });

  if (searchParams.sort === "price-asc") products = products.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  if (searchParams.sort === "price-desc") products = products.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));

  const options = {
    category: listOptions(all.map((p) => p.category)),
    model: listOptions(all.map((p) => p.model)),
    storage: listOptions(all.map((p) => p.storage)),
    condition: listOptions(all.map((p) => p.condition)),
    availability: listOptions(all.map((p) => p.availability))
  };

  return (
    <main>
      <Section eyebrow="Shop" title="iPhones and accessories" subtitle="Search, filter, sort, and message FS93 directly about any available product.">
        <ProductFilters options={options} />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => <ProductCard product={product} whatsappNumber={whatsapp} key={product.id} />)}
        </div>
        {!products.length && <div className="mt-8"><EmptyState title="No products found" description="Try clearing filters or message FS93 for current stock." /></div>}
      </Section>
    </main>
  );
}
