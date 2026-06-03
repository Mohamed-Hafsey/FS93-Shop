import Link from "next/link";
import { EmptyState } from "@/components/empty-state";

export default function NotFound() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-4xl px-4 py-28">
      <EmptyState
        title="Page not found"
        description="The FS93 page you opened does not exist or has moved."
        action={<Link className="rounded-full bg-frost px-5 py-3 text-sm font-semibold text-obsidian" href="/">Back home</Link>}
      />
    </main>
  );
}
