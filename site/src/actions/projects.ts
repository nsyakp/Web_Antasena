"use server";

import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { projectSchema } from "@/lib/validators";
import { MAX_FEATURED, bool, revalidateSite, run, str, strList, zodFail, type FormState } from "@/lib/action-utils";

export async function saveProject(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = projectSchema.safeParse({
    serviceId: str(fd, "serviceId"),
    title: str(fd, "title"),
    slug: str(fd, "slug"),
    categoryLabel: str(fd, "categoryLabel"),
    location: str(fd, "location"),
    clientName: str(fd, "clientName"),
    clientType: str(fd, "clientType"),
    summary: str(fd, "summary"),
    description: str(fd, "description"),
    coverImageUrl: str(fd, "coverImageUrl"),
    galleryImages: strList(fd, "galleryImages"),
    isFeatured: bool(fd, "isFeatured"),
    completionDate: str(fd, "completionDate"),
  });
  if (!parsed.success) return zodFail(parsed.error);
  const d = parsed.data;

  if (d.isFeatured) {
    const others = await prisma.project.count({ where: { isFeatured: true, ...(id ? { id: { not: id } } : {}) } });
    if (others >= MAX_FEATURED) {
      return { error: `Slot homepage penuh (${MAX_FEATURED}/${MAX_FEATURED}). Matikan salah satu project featured lebih dulu.` };
    }
  }

  const data = { ...d, completionDate: d.completionDate ? new Date(d.completionDate) : null };
  const res = await run(() =>
    id ? prisma.project.update({ where: { id }, data }) : prisma.project.create({ data }),
  );
  if (!res.ok) return res;
  revalidateSite();
  redirect("/admin/projects");
}

export async function toggleFeatured(id: string, next: boolean): Promise<{ error?: string }> {
  await requireAdmin();
  try {
    const result = await prisma.$transaction(
      async (tx) => {
        const project = await tx.project.findUnique({ where: { id }, select: { isFeatured: true } });
        if (!project) return { error: "Project tidak ditemukan." };

        if (next && !project.isFeatured) {
          const count = await tx.project.count({ where: { isFeatured: true } });
          if (count >= MAX_FEATURED) {
            return { error: `Maksimal ${MAX_FEATURED} Featured Projects di homepage. Nonaktifkan salah satu terlebih dahulu.` };
          }
        }

        await tx.project.update({ where: { id }, data: { isFeatured: next } });
        return {};
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
    if (result.error) return result;
    revalidateSite();
    return {};
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2034") {
      return { error: "Data berubah bersamaan. Coba ubah Featured Project ini lagi." };
    }
    console.error(error);
    return { error: "Featured Project gagal disimpan. Coba lagi." };
  }
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await prisma.project.deleteMany({ where: { id } });
  revalidateSite();
}
