"use client";

import Link from "next/link";
import { Menu, Smartphone, X } from "lucide-react";
import { useState } from "react";
import { whatsappUrl } from "@/lib/utils";

const links = [
  ["Products", "/products"],
  ["Second-hand", "/second-hand"],
  ["Repairs", "/repairs"],
  ["About", "/about"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"]
];

export function Navbar({ whatsappNumber }: { whatsappNumber: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-obsidian/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-frost text-obsidian">
            <Smartphone size={19} />
          </span>
          <span className="text-lg tracking-wide">FS93</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-steel lg:flex">
          {links.map(([label, href]) => (
            <Link className="transition hover:text-frost" href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link className="rounded-full border border-white/15 px-4 py-2 text-sm text-frost transition hover:bg-white/10" href="/admin/login">
            Admin
          </Link>
          <a className="rounded-full bg-frost px-4 py-2 text-sm font-semibold text-obsidian transition hover:bg-white" href={whatsappUrl(whatsappNumber, "Hello FS93, I would like to contact you.")}>
            WhatsApp
          </a>
        </div>
        <button aria-label="Open menu" className="rounded-lg border border-white/15 p-2 lg:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-obsidian px-4 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map(([label, href]) => (
              <Link className="rounded-lg px-3 py-3 text-steel hover:bg-white/[0.08] hover:text-frost" href={href} key={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <Link className="rounded-lg px-3 py-3 text-steel hover:bg-white/[0.08] hover:text-frost" href="/admin/login" onClick={() => setOpen(false)}>
              Admin Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
