import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { ArticleLibrary } from "@/components/site/ArticleLibrary";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Articles",
  description: "Articles, announcements and engineering insights from Antasena.",
};

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    include: { category: true },
    orderBy: { publishedAt: "desc" },
  });
  const categories = [...new Set(articles.map((article) => article.category.name))].sort();

  return (
    <ArticleLibrary
      articles={articles.map((article) => ({ ...article, publishedAt: formatDate(article.publishedAt) }))}
      categories={categories}
      heading="Articles"
      description="Insights, announcements and stories from Antasena's engineering and infrastructure work."
      basePath="/articles"
    />
  );
}
