import { cn } from "@/lib/utils";

export function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-medium text-frost">{label}</span>
      {children}
      {error && <span className="text-xs text-rose-300">{error}</span>}
    </label>
  );
}

export const inputClass = cn("h-11 w-full rounded-lg border border-white/10 bg-black/40 px-3 text-sm text-frost outline-none transition placeholder:text-steel focus:border-accent");
export const textareaClass = cn("min-h-32 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-3 text-sm text-frost outline-none transition placeholder:text-steel focus:border-accent");
