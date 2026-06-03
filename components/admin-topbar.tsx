"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export function AdminTopbar({ name }: { name: string }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="mb-6 flex flex-col justify-between gap-3 rounded-lg border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center">
      <div>
        <p className="text-sm text-steel">Signed in as</p>
        <h1 className="text-xl font-semibold">{name}</h1>
      </div>
      <button className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10" onClick={logout}>
        <LogOut size={16} /> Logout
      </button>
    </div>
  );
}
