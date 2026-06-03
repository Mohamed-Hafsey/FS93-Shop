import { SearchX } from "lucide-react";
import { Card } from "@/components/ui";

export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <Card className="grid place-items-center py-14 text-center">
      <SearchX className="mb-4 text-steel" size={34} />
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-steel">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </Card>
  );
}
