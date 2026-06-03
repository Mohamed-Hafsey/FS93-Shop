"use client";

import type { RepairRequest } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { inputClass } from "@/components/form-input";
import { Card } from "@/components/ui";
import { formatPrice, whatsappUrl } from "@/lib/utils";

const statuses = ["New", "Checking", "In Progress", "Ready", "Completed", "Cancelled"];

export function AdminRepairManager({ repairs, whatsappNumber }: { repairs: RepairRequest[]; whatsappNumber: string }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const visible = repairs.filter((repair) => `${repair.customerName} ${repair.phone} ${repair.iPhoneModel} ${repair.issueType} ${repair.status}`.toLowerCase().includes(search.toLowerCase()));

  async function update(id: string, field: string, value: string) {
    const repair = repairs.find((item) => item.id === id);
    if (!repair) return;
    try {
      await fetch(`/api/admin/repairs/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: field === "status" ? value : repair.status,
          estimatedCost: field === "estimatedCost" ? value : repair.estimatedCost || "",
          adminNotes: field === "adminNotes" ? value : repair.adminNotes || ""
        })
      });
      router.refresh();
    } catch {
      router.refresh();
    }
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-white/10 p-5">
        <input className={inputClass} placeholder="Search repair requests" value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="bg-white/5 text-steel">
            <tr>{["Customer", "Phone", "Model", "Issue", "Preferred", "Status", "Cost", "Notes", "Contact"].map((head) => <th className="px-4 py-3 font-medium" key={head}>{head}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {visible.map((repair) => (
              <tr key={repair.id}>
                <td className="px-4 py-3 font-medium">{repair.customerName}</td>
                <td className="px-4 py-3 text-steel">{repair.phone}</td>
                <td className="px-4 py-3 text-steel">{repair.iPhoneModel}</td>
                <td className="px-4 py-3 text-steel">{repair.issueType}</td>
                <td className="px-4 py-3 text-steel">{repair.preferredDate ? repair.preferredDate.toLocaleDateString() : "-"}</td>
                <td className="px-4 py-3">
                  <select className={inputClass} defaultValue={repair.status} onChange={(event) => update(repair.id, "status", event.target.value)}>
                    {statuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <input className={inputClass} defaultValue={repair.estimatedCost || ""} onBlur={(event) => update(repair.id, "estimatedCost", event.target.value)} placeholder={formatPrice(repair.estimatedCost)} />
                </td>
                <td className="px-4 py-3">
                  <input className={inputClass} defaultValue={repair.adminNotes || ""} onBlur={(event) => update(repair.id, "adminNotes", event.target.value)} />
                </td>
                <td className="px-4 py-3">
                  <a className="rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold text-white" href={whatsappUrl(whatsappNumber, `Hello ${repair.customerName}, this is FS93 about your ${repair.iPhoneModel} repair request.`)}>WhatsApp</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
