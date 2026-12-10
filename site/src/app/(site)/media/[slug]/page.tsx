import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { MediaDetail, getMediaMetadata } from "@/components/site/MediaDetail";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await prisma.mediaPost.findUnique({ where: { slug } });
  if (item) return getMediaMetadata(item);

  const legacyArticle = await prisma.article.findUnique({ where: { slug } });
  if (legacyArticle) {
    return {
      title: legacyArticle.title,
      description: legacyArticle.excerpt,
    };
  }
  return { title: "Media not found" };
}

export default async function MediaDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await prisma.mediaPost.findUnique({ where: { slug } });
  if (!item) {
    const legacyArticle = await prisma.article.findUnique({ where: { slug }, select: { slug: true } });
    if (legacyArticle) redirect(`/articles/${encodeURIComponent(legacyArticle.slug)}`);
    notFound();
  }

  const highlighted = await prisma.mediaPost.findMany({
    where: { isHighlighted: true, id: { not: item.id } },
    orderBy: { publishedAt: "desc" },
    take: 8,
  });
  const related = highlighted.length
    ? highlighted
    : await prisma.mediaPost.findMany({
        where: { id: { not: item.id } },
        orderBy: { publishedAt: "desc" },
        take: 8,
      });

  return (
    <MediaDetail
      item={item}
      highlights={related.map((entry) => ({ ...entry, publishedAt: formatDate(entry.publishedAt) }))}
    />
  );
}
