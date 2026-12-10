"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { requireAdmin, startSession } from "@/lib/auth";
import { adminEmailSchema, adminPasswordSchema } from "@/lib/validators";
import { run, str, zodFail, type FormState } from "@/lib/action-utils";

export async function updateAdminEmail(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const parsed = adminEmailSchema.safeParse({
    email: str(fd, "email"),
    currentPassword: str(fd, "currentPassword"),
  });
  if (!parsed.success) return zodFail(parsed.error);
  if (!(await bcrypt.compare(parsed.data.currentPassword, admin.passwordHash))) {
    return { error: "Password saat ini salah." };
  }
  if (parsed.data.email === admin.email) {
    return { error: "Email baru sama dengan email saat ini." };
  }

  const result = await run(() =>
    prisma.user.update({ where: { id: admin.id }, data: { email: parsed.data.email } }),
  );
  if (!result.ok) return result;

  await startSession({ uid: admin.id, email: parsed.data.email });
  return { ok: true };
}

export async function updateAdminPassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const parsed = adminPasswordSchema.safeParse({
    currentPassword: str(fd, "currentPassword"),
    newPassword: str(fd, "newPassword"),
    confirmPassword: str(fd, "confirmPassword"),
  });
  if (!parsed.success) return zodFail(parsed.error);
  if (!(await bcrypt.compare(parsed.data.currentPassword, admin.passwordHash))) {
    return { error: "Password saat ini salah." };
  }
  if (parsed.data.currentPassword === parsed.data.newPassword) {
    return { error: "Password baru harus berbeda dari password saat ini." };
  }

  const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
  const result = await run(() =>
    prisma.user.update({ where: { id: admin.id }, data: { passwordHash } }),
  );
  if (!result.ok) return result;

  await startSession({ uid: admin.id, email: admin.email });
  return { ok: true };
}
