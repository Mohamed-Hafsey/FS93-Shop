import { cn } from "@/lib/utils";

export function Button({
  className,
  variant = "primary",
  type = "submit",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-accent disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" && "bg-frost text-obsidian hover:bg-white",
        variant === "secondary" && "border border-white/15 bg-white/[0.08] text-frost hover:bg-white/10",
        variant === "ghost" && "text-frost hover:bg-white/10",
        className
      )}
      {...props}
    />
  );
}

export function Section({
  eyebrow,
  title,
  subtitle,
  children,
  className
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("px-4 py-16 sm:px-6 lg:px-8", className)}>
      <div className="mx-auto max-w-7xl">
        {(eyebrow || title || subtitle) && (
          <div className="mb-9 max-w-3xl">
            {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>}
            {title && <h2 className="text-3xl font-semibold text-frost sm:text-4xl">{title}</h2>}
            {subtitle && <p className="mt-4 text-base leading-7 text-steel">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Badge({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "green" | "gold" | "red" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        tone === "default" && "border-white/15 bg-white/[0.08] text-steel",
        tone === "green" && "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
        tone === "gold" && "border-gold/30 bg-gold/10 text-gold",
        tone === "red" && "border-rose-400/25 bg-rose-400/10 text-rose-200"
      )}
    >
      {children}
    </span>
  );
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass premium-ring rounded-lg p-5", className)} {...props} />;
}
