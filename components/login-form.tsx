"use client";

import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Field, inputClass } from "@/components/form-input";
import { Button, Card } from "@/components/ui";
import { loginSchema } from "@/lib/validation";

type Values = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const form = useForm<Values>({ defaultValues: { email: "admin@fs93.local", password: "FS93admin123!" } });

  async function onSubmit(values: Values) {
    setError("");
    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const name = issue.path[0] as keyof Values | undefined;
        if (name) form.setError(name, { message: issue.message });
      });
      return;
    }
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      if (!response.ok) {
        setError("Invalid email or password.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Login failed. Please check your connection and try again.");
    }
  }

  return (
    <Card className="mx-auto max-w-md">
      <Lock className="text-accent" />
      <h1 className="mt-4 text-2xl font-semibold">FS93 admin login</h1>
      <p className="mt-2 text-sm text-steel">Use the seeded test credentials to manage products, repairs, inquiries, and settings.</p>
      <form className="mt-6 grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
        <Field label="Email" error={form.formState.errors.email?.message}><input className={inputClass} {...form.register("email")} /></Field>
        <Field label="Password" error={form.formState.errors.password?.message}><input className={inputClass} type="password" {...form.register("password")} /></Field>
        <Button disabled={form.formState.isSubmitting}>Login</Button>
        {error && <p className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200" role="alert">{error}</p>}
      </form>
    </Card>
  );
}
