import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/inquiry-form";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { StatusBadge } from "@/components/status-badge";
import { Badge, Card, Section } from "@/components/ui";
import { formatPrice, jsonArray, jsonObject, whatsappUrl } from "@/lib/utils";
import { fallbackProducts, fallbackSettings } from "@/lib/fallback-data";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const { data: product } = await safeQuery(
    () => prisma.product.findUnique({ where: { slug: params.id } }),
    fallbackProducts.find((item) => item.slug === params.id) || null
  );
  return { title: product ? `${product.name} | FS93` : "Product | FS93", description: product?.description };
}

export default async function ProductDetailsPage({ params }: { params: { id: string } }) {
  const productResult = await safeQuery(
    () => prisma.product.findUnique({ where: { slug: params.id } }),
    fallbackProducts.find((item) => item.slug === params.id) || null
  );
  const product = productResult.data;
  if (!product) notFound();
  const [settingsResult, relatedResult] = await Promise.all([
    safeQuery(() => prisma.websiteSetting.findFirst(), fallbackSettings),
    safeQuery(() => prisma.product.findMany({ where: { id: { not: product.id }, model: product.model }, take: 3 }), fallbackProducts.filter((item) => item.id !== product.id && item.model === product.model).slice(0, 3))
  ]);
  const settings = settingsResult.data || fallbackSettings;
  const related = relatedResult.data.length ? relatedResult.data : fallbackProducts.filter((item) => item.id !== product.id).slice(0, 3);
  const whatsapp = settings.whatsappNumber;
  const specs = jsonObject(product.specifications);
  const images = jsonArray(product.images);

  return (
    <main>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <ProductGallery images={images} name={product.name} />
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <StatusBadge status={product.availability} />
              <Badge tone={product.isSecondHand ? "gold" : "default"}>{product.condition}</Badge>
              {product.batteryHealth && <Badge>Battery {product.batteryHealth}%</Badge>}
            </div>
            <h1 className="text-4xl font-semibold">{product.name}</h1>
            <p className="mt-4 text-lg leading-8 text-steel">{product.description}</p>
            <div className="mt-6">
              <p className="text-3xl font-semibold">{formatPrice(product.discountPrice || product.price)}</p>
              {product.discountPrice && <p className="text-steel line-through">{formatPrice(product.price)}</p>}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                ["Model", product.model],
                ["Storage", product.storage],
                ["Color", product.color],
                ["Warranty", product.warranty],
                ["Condition grade", product.conditionGrade || "N/A"],
                ["Battery health", product.batteryHealth ? `${product.batteryHealth}%` : "N/A"],
                ["Repaired parts", product.repairedParts || "None reported"],
                ["Box", product.boxAvailable ? "Available" : "Not included"],
                ["Charger", product.chargerAvailable ? "Available" : "Not included"],
                ["Network", product.networkUnlocked ? "Unlocked" : "Check with FS93"],
                ["Availability", product.availability]
              ].map(([label, value]) => (
                <Card className="p-4" key={label}>
                  <p className="text-xs uppercase tracking-[0.18em] text-steel">{label}</p>
                  <p className="mt-1 font-semibold">{value}</p>
                </Card>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a className="rounded-full bg-emerald-500 px-6 py-3 text-center text-sm font-semibold text-white" href={whatsappUrl(whatsapp, `Hello FS93, I am interested in ${product.name}. Is it available?`)}>WhatsApp inquiry</a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <Card>
            <h2 className="text-2xl font-semibold">Specifications</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {Object.entries(specs).map(([label, value]) => (
                <div className="rounded-lg border border-white/10 bg-black/30 p-4" key={label}>
                  <p className="text-xs uppercase tracking-[0.18em] text-steel">{label}</p>
                  <p className="mt-1 font-medium">{value}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold">Product inquiry</h2>
            <p className="mb-5 mt-2 text-sm text-steel">Send your details and FS93 will confirm availability.</p>
            <InquiryForm productId={product.id} productName={product.name} />
          </Card>
        </div>
      </Section>

      <Section eyebrow="Related" title="Related products" className="bg-black/30">
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((item) => <ProductCard product={item} whatsappNumber={whatsapp} key={item.id} />)}
        </div>
      </Section>
    </main>
  );
}
