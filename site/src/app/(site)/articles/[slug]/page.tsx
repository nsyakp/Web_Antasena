import { ArticleDetail, getArticleMetadata } from "@/components/site/ArticleDetail";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return getArticleMetadata(slug);
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  return <ArticleDetail slug={slug} />;
}
