import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { Prisma } from "@prisma/client";
import type { ZodError } from "zod";
import { prisma } from "@/lib/db";

export type FormState = {
  ok?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export function zodFail(err: ZodError): FormState {
  return {
    error: "Periksa kembali isian formulir.",
    fieldErrors: err.flatten().fieldErrors as Record<string, string[] | undefined>,
  };
}

/** Semua mutasi admin memanggil ini → landing page & halaman dalam langsung segar. */
export function revalidateSite() {
  revalidateTag("site");
  revalidatePath("/");
  revalidatePath("/", "layout");
}

/** Jalankan operasi DB dan ubah error umum Prisma menjadi pesan ramah. */
export async function run(fn: () => Promise<unknown>): Promise<FormState> {
  try {
    await fn();
    return { ok: true };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2002") return { error: "Nilai unik sudah dipakai (slug/email duplikat)." };
      if (e.code === "P2003") return { error: "Relasi tidak valid atau masih dipakai data lain." };
      if (e.code === "P2025") return { error: "Data tidak ditemukan." };
    }
    console.error(e);
    return { error: "Terjadi kesalahan pada server." };
  }
}

export const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" ? v : "";
};
export const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";
export const strList = (fd: FormData, k: string) =>
  fd.getAll(k).filter((v): v is string => typeof v === "string").map((v) => v.trim()).filter(Boolean);

type OrderedDelegate = {
  findMany: (args: unknown) => Promise<{ id: string; displayOrder: number }[]>;
  update: (args: unknown) => Prisma.PrismaPromise<unknown>;
};

/** Tukar posisi item dengan tetangganya, lalu normalisasi displayOrder 0..n-1. */
export async function moveItem(delegate: OrderedDelegate, id: string, dir: "up" | "down") {
  const items = await delegate.findMany({ orderBy: [{ displayOrder: "asc" }, { id: "asc" }], select: { id: true, displayOrder: true } });
  const i = items.findIndex((x) => x.id === id);
  const j = dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= items.length) return;
  [items[i], items[j]] = [items[j], items[i]];
  const updates = items
    .map((it, idx) => (it.displayOrder !== idx ? delegate.update({ where: { id: it.id }, data: { displayOrder: idx } }) : null))
    .filter((u): u is Prisma.PrismaPromise<unknown> => u !== null);
  await prisma.$transaction(updates);
}

export async function nextOrder(model: unknown) {
  const delegate = model as { aggregate: (a: unknown) => Promise<{ _max: { displayOrder: number | null } }> };
  const r = await delegate.aggregate({ _max: { displayOrder: true } });
  return (r._max.displayOrder ?? -1) + 1;
}

export const MAX_FEATURED = 4;
