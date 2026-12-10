"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import { Plus, Trash2 } from "lucide-react";
import type { FormState } from "@/lib/action-utils";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input, Select } from "@/components/ui/input";
import { ICON_NAMES, resolveIcon } from "@/lib/icons";
import { cn, slugify } from "@/lib/utils";

/* ---------- Form wrapper dengan state & error ---------- */
export function ActionForm({
  action,
  children,
  className,
  successMessage,
  resetOnSuccess,
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  children: React.ReactNode;
  className?: string;
  successMessage?: string;
  resetOnSuccess?: boolean;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, {});
  const [key, setKey] = useState(0);
  useEffect(() => {
    if (state.ok && resetOnSuccess) setKey((k) => k + 1);
  }, [state, resetOnSuccess]);

  const details = state.fieldErrors
    ? Object.entries(state.fieldErrors).flatMap(([k, v]) => (v ?? []).map((m) => `${k}: ${m}`))
    : [];

  return (
    <form action={formAction} className={className} key={key}>
      {state.error && (
        <div role="alert" className="mb-4 border-l-4 border-accent bg-accent/5 p-3 text-sm text-ink">
          <p>{state.error}</p>
          {details.length > 0 && (
            <ul className="mt-1 list-disc pl-5 text-xs">
              {details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          )}
        </div>
      )}
      {state.ok && successMessage && (
        <div role="status" className="mb-4 border-l-4 border-ink bg-black/5 p-3 text-sm text-ink">{successMessage}</div>
      )}
      {children}
    </form>
  );
}

export function SubmitButton({ children = "Save", variant = "primary", size = "md" }: { children?: React.ReactNode; variant?: "primary" | "dark" | "outline"; size?: "sm" | "md" | "lg" }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant={variant} size={size} disabled={pending}>
      {pending ? "Saving…" : children}
    </Button>
  );
}

/* ---------- Konfirmasi hapus (modal) ---------- */
export function ConfirmDelete({
  action,
  title = "Delete this item?",
  description = "This action cannot be undone.",
  label = "Delete",
  iconOnly,
  disabled,
}: {
  action: () => Promise<void>;
  title?: string;
  description?: string;
  label?: string;
  iconOnly?: boolean;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  return (
    <>
      <Button type="button" variant="danger" size="sm" disabled={disabled} onClick={() => setOpen(true)} aria-label={label}>
        <Trash2 size={14} strokeWidth={1.25} />
        {!iconOnly && label}
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} title={title}>
        <p className="mb-6 text-sm text-muted">{description}</p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="primary"
            disabled={pending}
            onClick={() =>
              start(async () => {
                await action();
                setOpen(false);
              })
            }
          >
            {pending ? "Deleting…" : "Delete"}
          </Button>
        </div>
      </Dialog>
    </>
  );
}

/* ---------- Toggle cepat (optimistic) ---------- */
export function ToggleSwitch({
  checked,
  action,
  label,
}: {
  checked: boolean;
  action: (next: boolean) => Promise<{ error?: string }>;
  label: string;
}) {
  const [on, setOn] = useState(checked);
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  useEffect(() => setOn(checked), [checked]);
  return (
    <div className="inline-flex flex-col items-start">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        disabled={pending}
        onClick={() => {
          const next = !on;
          const previous = on;
          setOn(next);
          setErr("");
          start(async () => {
            try {
              const r = await action(next);
              if (r?.error) {
                setOn(previous);
                setErr(r.error);
              }
            } catch {
              setOn(previous);
              setErr("Perubahan gagal disimpan. Coba lagi.");
            }
          });
        }}
        className={cn("relative h-6 w-11 border transition-colors disabled:opacity-60", on ? "border-accent bg-accent" : "border-black/30 bg-white")}
      >
        <span className={cn("absolute top-0.5 h-4 w-4 transition-all", on ? "left-6 bg-white" : "left-0.5 bg-black/40")} />
      </button>
      {err && <span className="mt-1 max-w-[220px] text-[11px] text-accent">{err}</span>}
    </div>
  );
}

/* ---------- Upload gambar + URL eksternal + preview grayscale ---------- */
export function ImageUploadField({
  name,
  label,
  defaultValue = "",
  required,
  onRemove,
}: {
  name: string;
  label?: string;
  defaultValue?: string;
  required?: boolean;
  onRemove?: () => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function upload(file: File) {
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Upload gagal");
      setValue(json.url);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload gagal");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="border border-black/15 bg-white p-3">
      {label && <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>}
      <div className="flex gap-3">
        <div className="relative h-24 w-36 shrink-0 overflow-hidden bg-ink">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Preview" className="h-full w-full object-cover img-mono" />
          ) : (
            <span className="flex h-full items-center justify-center text-[10px] uppercase tracking-[0.2em] text-white/40">No image</span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input type="hidden" name={name} value={value} required={required} />
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="https://… atau hasil upload (/uploads/…)"
            aria-label={`${label ?? name} URL`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center border border-ink px-3 py-2 text-[10px] uppercase tracking-[0.2em] hover:bg-ink hover:text-white">
              {busy ? "Uploading…" : "Upload file"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                className="sr-only"
                disabled={busy}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) upload(f);
                  e.target.value = "";
                }}
              />
            </label>
            {value && !required && (
              <Button type="button" variant="ghost" size="sm" onClick={() => setValue("")}>Clear</Button>
            )}
            {onRemove && (
              <Button type="button" variant="danger" size="sm" onClick={onRemove}>Remove</Button>
            )}
          </div>
          {err && <p className="text-xs text-accent">{err}</p>}
        </div>
      </div>
    </div>
  );
}

/* ---------- Galeri: daftar ImageUploadField dinamis ---------- */
export function GalleryEditor({ name, initial }: { name: string; initial: string[] }) {
  const [items, setItems] = useState(() => initial.map((v, i) => ({ id: i, v })));
  const [next, setNext] = useState(initial.length);
  return (
    <div className="space-y-3">
      {items.map((it) => (
        <ImageUploadField key={it.id} name={name} defaultValue={it.v} onRemove={() => setItems((l) => l.filter((x) => x.id !== it.id))} />
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => {
          setItems((l) => [...l, { id: next, v: "" }]);
          setNext((n) => n + 1);
        }}
      >
        <Plus size={14} strokeWidth={1.25} /> Add image
      </Button>
    </div>
  );
}

/* ---------- Daftar string dinamis (Benefits) ---------- */
export function ListEditor({ name, initial, placeholder }: { name: string; initial: string[]; placeholder?: string }) {
  const [items, setItems] = useState(() => initial.map((v, i) => ({ id: i, v })));
  const [next, setNext] = useState(initial.length);
  return (
    <div className="space-y-2">
      {items.map((it) => (
        <div key={it.id} className="flex gap-2">
          <Input
            name={name}
            defaultValue={it.v}
            placeholder={placeholder}
            maxLength={200}
          />
          <Button type="button" variant="danger" size="sm" aria-label="Remove" onClick={() => setItems((l) => l.filter((x) => x.id !== it.id))}>
            <Trash2 size={14} strokeWidth={1.25} />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => {
          setItems((l) => [...l, { id: next, v: "" }]);
          setNext((n) => n + 1);
        }}
      >
        <Plus size={14} strokeWidth={1.25} /> Add item
      </Button>
    </div>
  );
}

/* ---------- Pemilih ikon Lucide ---------- */
export function IconSelect({ name, defaultValue }: { name: string; defaultValue: string }) {
  const [value, setValue] = useState(defaultValue || "Cog");
  const Icon = resolveIcon(value);
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent text-accent">
        <Icon size={22} strokeWidth={1.25} />
      </span>
      <Select name={name} value={value} onChange={(e) => setValue(e.target.value)}>
        {ICON_NAMES.map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </Select>
    </div>
  );
}

/* ---------- Slug dengan auto-generator dari judul ---------- */
export function TitleSlugFields({
  titleName,
  titleLabel,
  slugName = "slug",
  defaultTitle = "",
  defaultSlug = "",
}: {
  titleName: string;
  titleLabel: string;
  slugName?: string;
  defaultTitle?: string;
  defaultSlug?: string;
}) {
  const [title, setTitle] = useState(defaultTitle);
  const [slug, setSlug] = useState(defaultSlug);
  const [touched, setTouched] = useState(!!defaultSlug);
  return (
    <>
      <div>
        <label className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-muted">{titleLabel}</label>
        <Input
          name={titleName}
          value={title}
          required
          onChange={(e) => {
            setTitle(e.target.value);
            if (!touched) setSlug(slugify(e.target.value));
          }}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-muted">Slug</label>
        <div className="flex gap-2">
          <Input
            name={slugName}
            value={slug}
            required
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            onChange={(e) => {
              setSlug(e.target.value);
              setTouched(true);
            }}
          />
          <Button type="button" variant="outline" size="sm" onClick={() => { setSlug(slugify(title)); setTouched(false); }}>
            Auto
          </Button>
        </div>
      </div>
    </>
  );
}
