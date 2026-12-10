import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
      <div>
        <h1 className="text-3xl font-light text-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function LinkButton({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "outline" }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 border px-5 py-3 text-xs uppercase tracking-[0.2em] transition-colors",
        variant === "primary" ? "border-accent bg-accent text-ink hover:bg-accent-dark" : "border-accent text-ink hover:bg-accent hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}

export function Panel({ title, children, className }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("mb-8 border border-black/10 bg-white p-6", className)}>
      {title && <h2 className="mb-5 border-l-2 border-accent pl-3 text-lg font-light text-ink">{title}</h2>}
      {children}
    </section>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (
    <div className="border border-black/10 border-t-2 border-t-accent bg-white p-6">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>
      <p className="mt-2 text-4xl font-light text-ink">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

/** Tombol naik/turun — action sudah di-bind dengan id & arah. */
export function MoveButtons({ up, down, first, last }: { up: () => Promise<void>; down: () => Promise<void>; first?: boolean; last?: boolean }) {
  const cls = "border border-black/20 p-1.5 text-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30";
  return (
    <div className="flex gap-1">
      <form action={up}>
        <button className={cls} disabled={first} aria-label="Move up"><ArrowUp size={14} strokeWidth={1.25} /></button>
      </form>
      <form action={down}>
        <button className={cls} disabled={last} aria-label="Move down"><ArrowDown size={14} strokeWidth={1.25} /></button>
      </form>
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="border border-dashed border-black/20 p-8 text-center text-sm text-muted">{children}</p>;
}

export const th = "px-4 py-3 text-left text-[11px] font-normal uppercase tracking-[0.2em] text-muted";
export const td = "px-4 py-3 align-middle text-sm";
