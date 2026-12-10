"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { articleSchema, categorySchema } from "@/lib/validators";
import { bool, revalidateSite, run, str, zodFail, type FormState } from "@/lib/action-utils";

export async function saveArticle(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = articleSchema.safeParse({
    categoryId: str(fd, "categoryId"),
    title: str(fd, "title"),
    slug: str(fd, "slug"),
    excerpt: str(fd, "excerpt"),
    subtitle: str(fd, "subtitle"),
    author: str(fd, "author"),
    source: str(fd, "source"),
    content: str(fd, "content"),
    references: str(fd, "references"),
    thumbnailUrl: str(fd, "thumbnailUrl"),
    isHighlighted: bool(fd, "isHighlighted"),
    publishedAt: str(fd, "publishedAt"),
  });
  if (!parsed.success) return zodFail(parsed.error);
  const data = { ...parsed.data, publishedAt: new Date(parsed.data.publishedAt) };
  const res = await run(() => (id ? prisma.article.update({ where: { id }, data }) : prisma.article.create({ data })));
  if (!res.ok) return res;
  revalidateSite();
  redirect("/admin/articles");
}

export async function toggleHighlight(id: string, next: boolean): Promise<{ error?: string }> {
  await requireAdmin();
  await prisma.article.update({ where: { id }, data: { isHighlighted: next } });
  revalidateSite();
  return {};
}

export async function deleteArticle(id: string) {
  await requireAdmin();
  await prisma.article.deleteMany({ where: { id } });
  revalidateSite();
}

export async function saveCategory(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = categorySchema.safeParse({ name: str(fd, "name"), slug: str(fd, "slug") });
  if (!parsed.success) return zodFail(parsed.error);
  const res = await run(() =>
    id ? prisma.category.update({ where: { id }, data: parsed.data }) : prisma.category.create({ data: parsed.data }),
  );
  if (res.ok) revalidateSite();
  return res;
}

export async function deleteCategory(id: string): Promise<void> {
  await requireAdmin();
  const used = await prisma.article.count({ where: { categoryId: id } });
  if (used > 0) return; // UI menonaktifkan tombol; guard server tetap ada
  await prisma.category.deleteMany({ where: { id } });
  revalidateSite();
}
