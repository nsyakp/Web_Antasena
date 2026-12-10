"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { serviceSchema } from "@/lib/validators";
import { moveItem, revalidateSite, run, str, strList, zodFail, type FormState } from "@/lib/action-utils";

export async function saveService(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = serviceSchema.safeParse({
    title: str(fd, "title"),
    slug: str(fd, "slug"),
    shortDescription: str(fd, "shortDescription"),
    fullContent: str(fd, "fullContent"),
    iconName: str(fd, "iconName"),
    heroImageUrl: str(fd, "heroImageUrl"),
    benefits: strList(fd, "benefits"),
    displayOrder: str(fd, "displayOrder") || "0",
  });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(() =>
    id
      ? prisma.service.update({ where: { id }, data: parsed.data })
      : prisma.service.create({ data: parsed.data }),
  );
  if (!res.ok) return res;
  revalidateSite();
  redirect("/admin/services");
}

export async function deleteService(id: string) {
  await requireAdmin();
  // Cascade: project milik service ikut terhapus (lihat schema)
  await prisma.service.deleteMany({ where: { id } });
  revalidateSite();
}

export async function moveService(id: string, dir: "up" | "down") {
  await requireAdmin();
  await moveItem(prisma.service as never, id, dir);
  revalidateSite();
}
