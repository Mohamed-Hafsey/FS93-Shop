import Link from "next/link";
import { BarChart3, Inbox, Package, Settings, Smartphone, Wrench, type LucideIcon } from "lucide-react";

const links: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: "Dashboard", href: "/admin", Icon: BarChart3 },
  { label: "Products", href: "/admin/products", Icon: Package },
  { label: "Second-hand", href: "/admin/second-hand", Icon: Smartphone },
  { label: "Repairs", href: "/admin/repairs", Icon: Wrench },
  { label: "Inquiries", href: "/admin/inquiries", Icon: Inbox },
  { label: "Settings", href: "/admin/settings", Icon: Settings }
];

export function AdminSidebar() {
  return (
    <aside className="glass h-fit rounded-lg p-3 lg:sticky lg:top-20">
      <p className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-steel">Admin</p>
      <nav className="grid gap-1">
        {links.map(({ label, href, Icon }) => (
          <Link className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-steel hover:bg-white/10 hover:text-frost" href={href} key={href}>
            <Icon size={17} /> {label as string}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
