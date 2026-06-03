"use client";

import type { Inquiry, Product } from "@prisma/client";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { inputClass } from "@/components/form-input";
import { Card } from "@/components/ui";
import { whatsappUrl } from "@/lib/utils";

type InquiryWithProduct = Inquiry & { product: Product | null };
const statuses = ["New", "Contacted", "Closed"];

export function AdminInquiryManager({ inquiries, whatsappNumber }: { inquiries: InquiryWithProduct[]; whatsappNumber: string }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const visible = inquiries.filter((inquiry) => `${inquiry.customerName} ${inquiry.phone} ${inquiry.message} ${inquiry.status}`.toLowerCase().includes(search.toLowerCase()));

  async function update(id: string, status: string) {
    try {
      await fetch(`/api/admin/inquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      router.refresh();
    } catch {
      router.refresh();
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this inquiry?")) return;
    try {
      await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
      router.refresh();
    } catch {
      router.refresh();
    }
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-white/10 p-5">
        <input className={inputClass} placeholder="Search inquiries and contact messages" value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] text-left text-sm">
          <thead className="bg-white/5 text-steel">
            <tr>{["Customer", "Phone", "Type", "Product", "Message", "Status", "Actions"].map((head) => <th className="px-4 py-3 font-medium" key={head}>{head}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {visible.map((inquiry) => (
              <tr key={inquiry.id}>
                <td className="px-4 py-3 font-medium">{inquiry.customerName}</td>
                <td className="px-4 py-3 text-steel">{inquiry.phone}</td>
                <td className="px-4 py-3 text-steel">{inquiry.type}</td>
                <td className="px-4 py-3 text-steel">{inquiry.product?.name || "-"}</td>
                <td className="max-w-sm px-4 py-3 text-steel">{inquiry.message}</td>
                <td className="px-4 py-3">
                  <select className={inputClass} defaultValue={inquiry.status} onChange={(event) => update(inquiry.id, event.target.value)}>
                    {statuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <a className="rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold text-white" href={whatsappUrl(whatsappNumber, `Hello ${inquiry.customerName}, this is FS93 replying to your inquiry.`)}>Reply</a>
                    <button className="rounded-full border border-rose-400/20 px-3 py-2 text-rose-200 hover:bg-rose-400/10" onClick={() => remove(inquiry.id)}><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
