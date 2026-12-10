import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { MediaLibrary } from "@/components/site/MediaLibrary";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Media",
  description: "News, announcements, and updates from Antasena.",
};
export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const mediaPosts = await prisma.mediaPost.findMany({ orderBy: { publishedAt: "desc" } });
  return (
    <MediaLibrary
      items={mediaPosts.map((item) => ({ ...item, publishedAt: formatDate(item.publishedAt) }))}
    />
  );
}
