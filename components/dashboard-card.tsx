import { Card } from "@/components/ui";

export function DashboardCard({ label, value }: { label: string; value: number | string }) {
  return (
    <Card>
      <p className="text-sm text-steel">{label}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
    </Card>
  );
}
