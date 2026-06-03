import { Card } from "@/components/ui";

export function DataTable({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-white/10 p-5">
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </Card>
  );
}
