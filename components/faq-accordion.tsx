"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export const faqs = [
  ["Do you sell brand-new iPhones?", "Yes. FS93 sells selected brand-new iPhones and can confirm current availability through WhatsApp or in shop."],
  ["Do you sell second-hand iPhones?", "Yes. FS93 sells pre-owned iPhones with battery health, condition grade, and inspection notes shown clearly."],
  ["Are used iPhones checked before selling?", "Every second-hand iPhone is checked for display, battery, cameras, charging, network, speakers, buttons, and key software functions."],
  ["Do you provide warranty?", "Warranty depends on the product and condition. Each product card and product detail page shows the available warranty."],
  ["Can customers book repairs online?", "Yes. Customers can submit a repair booking request through the repair page or contact FS93 on WhatsApp."],
  ["How long does battery replacement take?", "Battery replacement usually takes around 45 to 90 minutes depending on model and queue."],
  ["Do you use genuine parts?", "FS93 explains part options before starting a repair and focuses on reliable, tested parts for each model."],
  ["Can customers reserve a phone before visiting?", "Yes. Send a WhatsApp inquiry for the product and FS93 can confirm reservation details."]
];

export function FAQAccordion({ limit }: { limit?: number }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-white/10 rounded-lg border border-white/10">
      {faqs.slice(0, limit).map(([question, answer], index) => (
        <div key={question}>
          <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold" onClick={() => setOpen(open === index ? -1 : index)}>
            {question}
            <ChevronDown className={open === index ? "rotate-180 transition" : "transition"} size={18} />
          </button>
          {open === index && <p className="px-5 pb-5 text-sm leading-6 text-steel">{answer}</p>}
        </div>
      ))}
    </div>
  );
}
