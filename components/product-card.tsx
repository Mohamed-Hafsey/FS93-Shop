import type { Product } from "@prisma/client";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { formatPrice, jsonArray, whatsappUrl } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

export function ProductCard({ product, whatsappNumber }: { product: Product; whatsappNumber: string }) {
  const images = jsonArray(product.images);
  const primary = images[0] || "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80";
  const price = product.discountPrice || product.price;

  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg bg-graphite">
        <Image alt={product.name} className="object-cover transition duration-500 group-hover:scale-105" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" src={primary} />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <StatusBadge status={product.availability} />
          {product.isSecondHand && <Badge>Battery {product.batteryHealth}%</Badge>}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge tone={product.isSecondHand ? "gold" : "default"}>{product.condition}</Badge>
          <Badge>{product.storage}</Badge>
        </div>
        <h3 className="text-lg font-semibold text-frost">{product.name}</h3>
        <p className="mt-2 text-sm text-steel">{product.model} · {product.color}</p>
        <div className="mt-4">
          <p className="text-xl font-semibold">{formatPrice(price)}</p>
          {product.discountPrice && <p className="text-sm text-steel line-through">{formatPrice(product.price)}</p>}
        </div>
        <p className="mt-3 text-sm text-steel">{product.warranty}</p>
        <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
          <Link className="flex-1 rounded-full bg-frost px-4 py-2 text-center text-sm font-semibold text-obsidian" href={`/products/${product.slug}`}>
            View details
          </Link>
          <a
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-frost hover:bg-white/10"
            href={whatsappUrl(whatsappNumber, `Hello FS93, I am interested in ${product.name}. Is it available?`)}
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </Card>
  );
}
