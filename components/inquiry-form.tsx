"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui";
import { Field, inputClass, textareaClass } from "@/components/form-input";
import { inquirySchema } from "@/lib/validation";

type Values = z.infer<typeof inquirySchema>;

export function InquiryForm({ productId, productName, type = "Product" }: { productId?: string; productName?: string; type?: string }) {
  const [message, setMessage] = useState("");
  const form = useForm<Values>({
    defaultValues: { customerName: "", phone: "", email: "", productId: productId || "", message: productName ? `Hello FS93, I am interested in ${productName}.` : "", type }
  });

  async function onSubmit(values: Values) {
    setMessage("");
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const name = issue.path[0] as keyof Values | undefined;
        if (name) form.setError(name, { message: issue.message });
      });
      return;
    }
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data)
      });
      setMessage(response.ok ? "Inquiry sent successfully. FS93 will contact you soon." : "Could not send inquiry. Please check details and try again.");
      if (response.ok) form.reset({ customerName: "", phone: "", email: "", productId: productId || "", message: "", type });
    } catch {
      setMessage("Could not send inquiry. Please check your connection and try again.");
    }
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Customer name" error={form.formState.errors.customerName?.message}>
          <input className={inputClass} {...form.register("customerName")} />
        </Field>
        <Field label="Phone number" error={form.formState.errors.phone?.message}>
          <input className={inputClass} {...form.register("phone")} />
        </Field>
      </div>
      <Field label="Email optional" error={form.formState.errors.email?.message}>
        <input className={inputClass} {...form.register("email")} />
      </Field>
      <Field label="Message" error={form.formState.errors.message?.message}>
        <textarea className={textareaClass} {...form.register("message")} />
      </Field>
      <Button className="gap-2" disabled={form.formState.isSubmitting}>
        <Send size={16} /> Send inquiry
      </Button>
      {message && <p className="rounded-lg border border-white/10 bg-white/[0.08] p-3 text-sm text-steel" role="status">{message}</p>}
    </form>
  );
}
