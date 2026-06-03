"use client";

import type { Product } from "@prisma/client";
import { Edit, Plus, Save, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Field, inputClass, textareaClass } from "@/components/form-input";
import { Button, Card } from "@/components/ui";
import { formatPrice, jsonArray, jsonObject } from "@/lib/utils";

const emptyProduct = {
  name: "",
  category: "Brand New iPhone",
  model: "",
  storage: "",
  color: "",
  condition: "Brand New",
  conditionGrade: "",
  batteryHealth: "",
  price: 0,
  discountPrice: "",
  warranty: "",
  description: "",
  specifications: "",
  images: "",
  availability: "Available",
  isFeatured: false,
  isSecondHand: false,
  repairedParts: "",
  boxAvailable: false,
  chargerAvailable: false,
  networkUnlocked: true,
  inspectionNotes: ""
};

type FormState = typeof emptyProduct;

function toForm(product: Product): FormState {
  return {
    name: product.name,
    category: product.category,
    model: product.model,
    storage: product.storage,
    color: product.color,
    condition: product.condition,
    conditionGrade: product.conditionGrade || "",
    batteryHealth: product.batteryHealth?.toString() || "",
    price: product.price,
    discountPrice: product.discountPrice?.toString() || "",
    warranty: product.warranty,
    description: product.description,
    specifications: Object.entries(jsonObject(product.specifications)).map(([key, value]) => `${key}: ${value}`).join("\n"),
    images: jsonArray(product.images).join("\n"),
    availability: product.availability,
    isFeatured: product.isFeatured,
    isSecondHand: product.isSecondHand,
    repairedParts: product.repairedParts || "",
    boxAvailable: Boolean(product.boxAvailable),
    chargerAvailable: Boolean(product.chargerAvailable),
    networkUnlocked: Boolean(product.networkUnlocked),
    inspectionNotes: product.inspectionNotes || ""
  };
}

export function AdminProductManager({ products, secondHandOnly = false }: { products: Product[]; secondHandOnly?: boolean }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<FormState>({ ...emptyProduct, isSecondHand: secondHandOnly, category: secondHandOnly ? "Second-Hand iPhone" : "Brand New iPhone" });
  const [message, setMessage] = useState("");

  function setField(name: keyof FormState, value: string | boolean | number) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function save() {
    setMessage("");
    try {
      const response = await fetch(editing ? `/api/admin/products/${editing.id}` : "/api/admin/products", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      setMessage(response.ok ? "Product saved." : "Could not save product. Check required fields.");
      if (response.ok) {
        setEditing(null);
        setForm({ ...emptyProduct, isSecondHand: secondHandOnly, category: secondHandOnly ? "Second-Hand iPhone" : "Brand New iPhone" });
        router.refresh();
      }
    } catch {
      setMessage("Could not save product. Please check your connection and try again.");
    }
  }

  async function remove(product: Product) {
    if (!confirm(`Delete ${product.name}?`)) return;
    try {
      await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
      router.refresh();
    } catch {
      setMessage("Could not delete product. Please try again.");
    }
  }

  async function mark(product: Product, availability: string) {
    try {
      await fetch(`/api/admin/products/${product.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ availability }) });
      router.refresh();
    } catch {
      setMessage("Could not update product status. Please try again.");
    }
  }

  return (
    <div className="grid gap-6">
      <Card>
        <div className="mb-5 flex items-center gap-3">
          {editing ? <Edit className="text-accent" /> : <Plus className="text-accent" />}
          <h2 className="text-xl font-semibold">{editing ? "Edit product" : secondHandOnly ? "Add second-hand iPhone" : "Add product"}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Product name"><input className={inputClass} value={form.name} onChange={(e) => setField("name", e.target.value)} /></Field>
          <Field label="Category"><input className={inputClass} value={form.category} onChange={(e) => setField("category", e.target.value)} /></Field>
          <Field label="Model"><input className={inputClass} value={form.model} onChange={(e) => setField("model", e.target.value)} /></Field>
          <Field label="Storage"><input className={inputClass} value={form.storage} onChange={(e) => setField("storage", e.target.value)} /></Field>
          <Field label="Color"><input className={inputClass} value={form.color} onChange={(e) => setField("color", e.target.value)} /></Field>
          <Field label="Condition"><input className={inputClass} value={form.condition} onChange={(e) => setField("condition", e.target.value)} /></Field>
          <Field label="Condition grade"><input className={inputClass} value={form.conditionGrade} onChange={(e) => setField("conditionGrade", e.target.value)} /></Field>
          <Field label="Battery health"><input className={inputClass} value={form.batteryHealth} onChange={(e) => setField("batteryHealth", e.target.value)} /></Field>
          <Field label="Price"><input className={inputClass} type="number" value={form.price} onChange={(e) => setField("price", Number(e.target.value))} /></Field>
          <Field label="Discount price"><input className={inputClass} value={form.discountPrice} onChange={(e) => setField("discountPrice", e.target.value)} /></Field>
          <Field label="Warranty"><input className={inputClass} value={form.warranty} onChange={(e) => setField("warranty", e.target.value)} /></Field>
          <Field label="Availability">
            <select className={inputClass} value={form.availability} onChange={(e) => setField("availability", e.target.value)}>
              {["Available", "Sold", "Out of Stock"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </Field>
          <Field label="Repaired parts"><input className={inputClass} value={form.repairedParts} onChange={(e) => setField("repairedParts", e.target.value)} /></Field>
          <Field label="Image URLs"><textarea className={textareaClass} value={form.images} onChange={(e) => setField("images", e.target.value)} /></Field>
          <Field label="Specifications"><textarea className={textareaClass} value={form.specifications} onChange={(e) => setField("specifications", e.target.value)} /></Field>
          <Field label="Description"><textarea className={textareaClass} value={form.description} onChange={(e) => setField("description", e.target.value)} /></Field>
          <Field label="Inspection notes"><textarea className={textareaClass} value={form.inspectionNotes} onChange={(e) => setField("inspectionNotes", e.target.value)} /></Field>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          {[
            ["isFeatured", "Featured"],
            ["isSecondHand", "Second-hand"],
            ["boxAvailable", "Box available"],
            ["chargerAvailable", "Charger available"],
            ["networkUnlocked", "Network unlocked"]
          ].map(([name, label]) => (
            <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-3 text-sm" key={name}>
              <input checked={Boolean(form[name as keyof FormState])} type="checkbox" onChange={(e) => setField(name as keyof FormState, e.target.checked)} /> {label}
            </label>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button className="gap-2" onClick={save}><Save size={16} /> Save product</Button>
          {editing && <Button variant="secondary" onClick={() => { setEditing(null); setForm({ ...emptyProduct, isSecondHand: secondHandOnly }); }}>Cancel edit</Button>}
        </div>
        {message && <p className="mt-4 rounded-lg border border-white/10 bg-white/[0.08] p-3 text-sm text-steel" role="status">{message}</p>}
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-white/5 text-steel">
              <tr>
                {["Name", "Model", "Condition", "Battery", "Price", "Availability", "Actions"].map((head) => <th className="px-4 py-3 font-medium" key={head}>{head}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="px-4 py-3 font-medium">{product.name}</td>
                  <td className="px-4 py-3 text-steel">{product.model}</td>
                  <td className="px-4 py-3 text-steel">{product.condition}</td>
                  <td className="px-4 py-3 text-steel">{product.batteryHealth || "-"}</td>
                  <td className="px-4 py-3">{formatPrice(product.discountPrice || product.price)}</td>
                  <td className="px-4 py-3 text-steel">{product.availability}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <button className="rounded-full border border-white/10 px-3 py-1 hover:bg-white/10" onClick={() => { setEditing(product); setForm(toForm(product)); }}>Edit</button>
                      {["Available", "Sold", "Out of Stock"].map((status) => <button className="rounded-full border border-white/10 px-3 py-1 hover:bg-white/10" key={status} onClick={() => mark(product, status)}>{status}</button>)}
                      <button className="rounded-full border border-rose-400/20 px-3 py-1 text-rose-200 hover:bg-rose-400/10" onClick={() => remove(product)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
