import type { Metadata } from "next";
import { Img } from "@/components/Img";
import { MediaCarousel } from "@/components/site/MediaCarousel";
import { formatDate, paragraphs } from "@/lib/utils";

type MediaPageItem = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  thumbnailUrl: string;
  publishedAt: Date;
  updatedAt: Date;
};

type MediaHighlightItem = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  thumbnailUrl: string;
  publishedAt: string;
};

export function getMediaMetadata(item: MediaPageItem): Metadata {
  return {
    title: item.title,
    description: item.excerpt,
    openGraph: {
      title: item.title,
      description: item.excerpt,
      type: "article",
      publishedTime: item.publishedAt.toISOString(),
      modifiedTime: item.updatedAt.toISOString(),
      images: [item.thumbnailUrl],
    },
  };
}

export function MediaDetail({
  item,
  highlights,
}: {
  item: MediaPageItem;
  highlights: MediaHighlightItem[];
}) {
  const updatedDate = formatDate(item.updatedAt);
  const publishedDate = formatDate(item.publishedAt);
  const bodyParagraphs = paragraphs(item.content);

  return (
    <>
      <article className="bg-paper px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-xs font-medium uppercase tracking-[0.18em]">
            <time className="text-muted" dateTime={item.publishedAt.toISOString()}>
              Published {publishedDate}
            </time>
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-light leading-tight text-ink md:text-6xl">
            {item.title}
          </h1>
          {updatedDate !== publishedDate && (
            <p className="mt-5 text-xs uppercase tracking-[0.14em] text-muted">
              Updated {updatedDate}
            </p>
          )}

          <figure className="relative mx-auto mt-16 aspect-[16/9] max-w-[1000px] overflow-hidden border-b-[3px] border-accent bg-white md:mt-24">
            <Img src={item.thumbnailUrl} alt={item.title} sizes="(min-width:1000px) 1000px, 100vw" priority />
          </figure>

          <div className="prose-plain mx-auto mt-12 max-w-[820px]">
            {bodyParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </div>
      </article>
      <MediaCarousel items={highlights} />
    </>
  );
}
