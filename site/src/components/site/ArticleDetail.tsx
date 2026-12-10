import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { Img } from "@/components/Img";
import { ArticleCarousel } from "@/components/site/ArticleCarousel";
import { formatDate, paragraphs } from "@/lib/utils";

export async function getArticleMetadata(slug: string): Promise<Metadata> {
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt.toISOString(),
      images: [article.thumbnailUrl],
    },
  };
}

export async function ArticleDetail({ slug }: { slug: string }) {
  const [article, relatedArticles] = await Promise.all([
    prisma.article.findUnique({ where: { slug }, include: { category: true } }),
    prisma.article.findMany({
      where: { slug: { not: slug } },
      include: { category: true },
      orderBy: [{ isHighlighted: "desc" }, { publishedAt: "desc" }],
    }),
  ]);
  if (!article) notFound();

  const bodyParagraphs = paragraphs(article.content);
  const references = paragraphs(article.references);
  return (
    <>
      <article className="bg-white px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-8 flex justify-end">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-ink transition-colors hover:text-accent-dark"
            >
              Back to Articles
              <ChevronRight size={16} className="text-accent" aria-hidden />
            </Link>
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.18em]">
            <span className="text-accent">{article.category.name}</span>
            <span className="px-1 text-black/30">·</span>
            <time className="text-muted" dateTime={article.publishedAt.toISOString()}>{formatDate(article.publishedAt)}</time>
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-light leading-tight text-ink md:text-6xl">
            {article.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{article.excerpt}</p>

          {(article.author || article.source) && (
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 border-t border-black/10 pt-5">
              {article.author && (
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-accent">Author</dt>
                  <dd className="mt-1 text-sm text-ink">{article.author}</dd>
                </div>
              )}
              {article.source && (
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-accent">Source</dt>
                  <dd className="mt-1 text-sm text-ink">{article.source}</dd>
                </div>
              )}
            </dl>
          )}

          <figure className="group relative mt-10 aspect-[16/9] overflow-hidden border-b-[3px] border-accent bg-paper">
            <Img src={article.thumbnailUrl} alt={article.title} sizes="(min-width:1100px) 1100px, 100vw" priority />
          </figure>

          <div className="mx-auto mt-12 max-w-[820px]">
            {article.subtitle && (
              <h2 className="mb-6 text-2xl font-light leading-snug text-ink md:text-3xl">{article.subtitle}</h2>
            )}
            <div className="prose-plain">
              {bodyParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            {references.length > 0 && (
              <section className="mt-10 border-t border-black/10 pt-6">
                <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent">References</h2>
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {references.map((reference, index) => <li key={index}>{reference}</li>)}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>
      {relatedArticles.length > 0 && (
        <ArticleCarousel
          articles={relatedArticles}
          title="Article Highlights"
          viewAllLabel="View all articles"
        />
      )}
    </>
  );
}
