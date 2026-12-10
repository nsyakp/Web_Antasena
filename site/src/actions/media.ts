"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { mediaPostSchema } from "@/lib/validators";
import { bool, revalidateSite, run, str, zodFail, type FormState } from "@/lib/action-utils";

export async function saveMediaPost(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = mediaPostSchema.safeParse({
    title: str(fd, "title"),
    slug: str(fd, "slug"),
    excerpt: str(fd, "excerpt"),
    content: str(fd, "content"),
    thumbnailUrl: str(fd, "thumbnailUrl"),
    isHighlighted: bool(fd, "isHighlighted"),
    publishedAt: str(fd, "publishedAt"),
  });
  if (!parsed.success) return zodFail(parsed.error);

  const data = { ...parsed.data, publishedAt: new Date(parsed.data.publishedAt) };
  const res = await run(() =>
    id ? prisma.mediaPost.update({ where: { id }, data }) : prisma.mediaPost.create({ data }),
  );
  if (!res.ok) return res;
  revalidateSite();
  redirect("/admin/media");
}

export async function toggleMediaHighlight(id: string, next: boolean): Promise<{ error?: string }> {
  await requireAdmin();
  await prisma.mediaPost.update({ where: { id }, data: { isHighlighted: next } });
  revalidateSite();
  return {};
}

export async function deleteMediaPost(id: string) {
  await requireAdmin();
  await prisma.mediaPost.deleteMany({ where: { id } });
  revalidateSite();
}
