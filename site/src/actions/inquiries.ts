"use server";

import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { departmentSchema, inquirySchema } from "@/lib/validators";
import { revalidateSite, run, str, zodFail, type FormState } from "@/lib/action-utils";
import type { InquiryStatus } from "@prisma/client";

/** PUBLIK — formulir kontak di footer. Tidak memerlukan admin; dilindungi honeypot + Zod. */
export async function submitInquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  // Honeypot: bot mengisi field tersembunyi ini
  if (str(fd, "website")) return { ok: true };

  const parsed = inquirySchema.safeParse({
    senderName: str(fd, "senderName"),
    senderEmail: str(fd, "senderEmail"),
    phone: str(fd, "phone"),
    departmentId: str(fd, "departmentId"),
    message: str(fd, "message"),
  });
  if (!parsed.success) return zodFail(parsed.error);

  const { departmentId, ...rest } = parsed.data;
  let validDept: string | null = null;
  if (departmentId) {
    const dept = await prisma.department.findUnique({ where: { id: departmentId }, select: { id: true } });
    validDept = dept?.id ?? null;
  }
  const res = await run(() => prisma.inquiry.create({ data: { ...rest, departmentId: validDept } }));
  if (res.ok) revalidateSite();
  return res;
}

export async function setInquiryStatus(id: string, status: InquiryStatus) {
  await requireAdmin();
  if (!["NEW", "READ", "REPLIED"].includes(status)) return;
  await prisma.inquiry.updateMany({ where: { id }, data: { status } });
  revalidateSite();
}

export async function deleteInquiry(id: string) {
  await requireAdmin();
  await prisma.inquiry.deleteMany({ where: { id } });
  revalidateSite();
}

export async function saveDepartment(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = departmentSchema.safeParse({ name: str(fd, "name"), targetEmail: str(fd, "targetEmail") });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(() =>
    id ? prisma.department.update({ where: { id }, data: parsed.data }) : prisma.department.create({ data: parsed.data }),
  );
  if (res.ok) revalidateSite();
  return res;
}

export async function deleteDepartment(id: string) {
  await requireAdmin();
  await prisma.department.deleteMany({ where: { id } }); // inquiry.departmentId → SetNull
  revalidateSite();
}
