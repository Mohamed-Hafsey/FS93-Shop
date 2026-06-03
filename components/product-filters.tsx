"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

const fields = [
  ["category", "Category"],
  ["model", "Model"],
  ["storage", "Storage"],
  ["condition", "Condition"],
  ["availability", "Availability"]
] as const;

export function ProductFilters({ options }: { options: Record<string, string[]> }) {
  const router = useRouter();
  const params = useSearchParams();
  const [values, setValues] = useState(() => Object.fromEntries(params.entries()));

  const query = useMemo(() => new URLSearchParams(values), [values]);

  function update(name: string, value: string) {
    const next = { ...values, [name]: value };
    if (!value) delete next[name];
    setValues(next);
    const nextQuery = new URLSearchParams(next);
    router.push(`/products?${nextQuery.toString()}`);
  }

  return (
    <div className="glass rounded-lg p-4">
      <div className="grid gap-3 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:grid-cols-[1.6fr_repeat(6,1fr)]">
        <label className="relative">
          <Search className="absolute left-3 top-3 text-steel" size={18} />
          <input
            className="h-11 w-full rounded-lg border border-white/10 bg-black/40 pl-10 pr-3 text-sm outline-none focus:border-accent"
            placeholder="Search iPhones, storage, color"
            value={values.search || ""}
            onChange={(event) => update("search", event.target.value)}
          />
        </label>
        {fields.map(([name, label]) => (
          <select
            className="h-11 rounded-lg border border-white/10 bg-black/40 px-3 text-sm outline-none focus:border-accent"
            key={name}
            value={values[name] || ""}
            onChange={(event) => update(name, event.target.value)}
          >
            <option value="">{label}</option>
            {(options[name] || []).map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ))}
        <select className="h-11 rounded-lg border border-white/10 bg-black/40 px-3 text-sm outline-none focus:border-accent" value={values.sort || ""} onChange={(event) => update("sort", event.target.value)}>
          <option value="">Latest</option>
          <option value="price-asc">Price low to high</option>
          <option value="price-desc">Price high to low</option>
        </select>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <input className="h-11 rounded-lg border border-white/10 bg-black/40 px-3 text-sm outline-none focus:border-accent" placeholder="Min price" value={values.minPrice || ""} onChange={(event) => update("minPrice", event.target.value)} />
        <input className="h-11 rounded-lg border border-white/10 bg-black/40 px-3 text-sm outline-none focus:border-accent" placeholder="Max price" value={values.maxPrice || ""} onChange={(event) => update("maxPrice", event.target.value)} />
        <input className="h-11 rounded-lg border border-white/10 bg-black/40 px-3 text-sm outline-none focus:border-accent" placeholder="Min battery health" value={values.batteryHealth || ""} onChange={(event) => update("batteryHealth", event.target.value)} />
      </div>
      {query.toString() && <p className="mt-3 text-xs text-steel">Filters update instantly.</p>}
    </div>
  );
}
