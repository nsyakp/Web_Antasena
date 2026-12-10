"use server";

import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { metricSchema } from "@/lib/validators";
import { moveItem, nextOrder, revalidateSite, run, str, zodFail, type FormState } from "@/lib/action-utils";

export async function addMetric(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = metricSchema.safeParse({ label: str(fd, "label"), valueNumber: str(fd, "valueNumber"), suffix: str(fd, "suffix") });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(async () =>
    prisma.companyMetric.create({ data: { ...parsed.data, displayOrder: await nextOrder(prisma.companyMetric) } }),
  );
  if (res.ok) revalidateSite();
  return res;
}

export async function updateMetric(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = metricSchema.safeParse({ label: str(fd, "label"), valueNumber: str(fd, "valueNumber"), suffix: str(fd, "suffix") });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(() => prisma.companyMetric.update({ where: { id }, data: parsed.data }));
  if (res.ok) revalidateSite();
  return res;
}

export async function deleteMetric(id: string) {
  await requireAdmin();
  await prisma.companyMetric.deleteMany({ where: { id } });
  revalidateSite();
}

export async function moveMetric(id: string, dir: "up" | "down") {
  await requireAdmin();
  await moveItem(prisma.companyMetric as never, id, dir);
  revalidateSite();
}
