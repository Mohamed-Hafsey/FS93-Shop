import type { RepairService } from "@prisma/client";
import { Battery, Camera, PlugZap, Scan, SearchCheck, Wrench } from "lucide-react";
import { Card } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

const icons = { Battery, Camera, PlugZap, Scan, SearchCheck, Wrench };

export function RepairServiceCard({ service }: { service: RepairService }) {
  const Icon = icons[service.icon as keyof typeof icons] || Wrench;
  return (
    <Card>
      <Icon className="text-accent" size={28} />
      <h3 className="mt-4 text-lg font-semibold">{service.name}</h3>
      <p className="mt-2 min-h-12 text-sm leading-6 text-steel">{service.description}</p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
        <span>{formatPrice(service.startingPrice)}</span>
        <span className="text-steel">{service.estimatedTime}</span>
      </div>
    </Card>
  );
}
