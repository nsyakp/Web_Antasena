"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Dialog({
  open,
  onClose,
  title,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/70" onClick={onClose} />
      <div className={cn("relative w-full max-w-md border-t-2 border-accent bg-white p-6 shadow-none", className)}>
        <button type="button" onClick={onClose} className="absolute right-3 top-3 p-1 text-muted hover:text-ink" aria-label="Close">
          <X size={18} strokeWidth={1.25} />
        </button>
        <h2 className="mb-3 text-xl font-light text-ink">{title}</h2>
        {children}
      </div>
    </div>
  );
}
