import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Admin Login | FS93"
};

export default function AdminLoginPage() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <LoginForm />
    </main>
  );
}
