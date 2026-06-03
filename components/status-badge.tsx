import { Badge } from "@/components/ui";

export function StatusBadge({ status }: { status: string }) {
  const lower = status.toLowerCase();
  const tone = lower.includes("available") || lower.includes("completed") || lower.includes("ready") ? "green" : lower.includes("sold") || lower.includes("cancel") ? "red" : "gold";
  return <Badge tone={tone}>{status}</Badge>;
}
