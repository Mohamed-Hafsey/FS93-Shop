"use client";

import { CalendarCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui";
import { Field, inputClass, textareaClass } from "@/components/form-input";
import { repairRequestSchema } from "@/lib/validation";

type Values = z.infer<typeof repairRequestSchema>;

export function RepairBookingForm() {
  const [message, setMessage] = useState("");
  const form = useForm<Values>({
    defaultValues: { customerName: "", phone: "", email: "", iPhoneModel: "", issueType: "", description: "", preferredDate: "", imageUrl: "" }
  });

  async function onSubmit(values: Values) {
    setMessage("");
    const parsed = repairRequestSchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const name = issue.path[0] as keyof Values | undefined;
        if (name) form.setError(name, { message: issue.message });
      });
      return;
    }
    try {
      const response = await fetch("/api/repairs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data)
      });
      setMessage(response.ok ? "Repair request submitted. FS93 will contact you soon." : "Could not submit repair request. Please try again.");
      if (response.ok) form.reset();
    } catch {
      setMessage("Could not submit repair request. Please check your connection and try again.");
    }
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Customer name" error={form.formState.errors.customerName?.message}><input className={inputClass} {...form.register("customerName")} /></Field>
        <Field label="Phone number" error={form.formState.errors.phone?.message}><input className={inputClass} {...form.register("phone")} /></Field>
        <Field label="Email optional" error={form.formState.errors.email?.message}><input className={inputClass} {...form.register("email")} /></Field>
        <Field label="iPhone model" error={form.formState.errors.iPhoneModel?.message}><input className={inputClass} placeholder="iPhone 13 Pro" {...form.register("iPhoneModel")} /></Field>
        <Field label="Issue type" error={form.formState.errors.issueType?.message}>
          <select className={inputClass} {...form.register("issueType")}>
            <option value="">Select issue</option>
            {["Screen replacement", "Battery replacement", "Charging port repair", "Camera repair", "Speaker/mic repair", "Water damage checking", "Software issues", "Face ID / Touch ID issue checking", "Full iPhone diagnosis"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </Field>
        <Field label="Preferred date" error={form.formState.errors.preferredDate?.message}><input className={inputClass} type="date" {...form.register("preferredDate")} /></Field>
      </div>
      <Field label="Problem description" error={form.formState.errors.description?.message}><textarea className={textareaClass} {...form.register("description")} /></Field>
      <Field label="Image URL optional" error={form.formState.errors.imageUrl?.message}><input className={inputClass} placeholder="Optional image upload placeholder URL" {...form.register("imageUrl")} /></Field>
      <Button className="gap-2" disabled={form.formState.isSubmitting}><CalendarCheck size={16} /> Submit repair request</Button>
      {message && <p className="rounded-lg border border-white/10 bg-white/[0.08] p-3 text-sm text-steel" role="status">{message}</p>}
    </form>
  );
}
