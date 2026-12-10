"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Img } from "@/components/Img";

type ArticleItem = { id: string; title: string; slug: string; excerpt: string; thumbnailUrl: string; category: { name: string } };

export function ArticleCarousel({
  articles,
  title = "Article Highlights",
  viewAllLabel = "View all articles",
}: {
  articles: ArticleItem[];
  title?: string;
  viewAllLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const visibleSlides = window.innerWidth >= 768 ? Math.min(3, articles.length) : 1;
    el.scrollBy({ left: dir * (el.clientWidth / visibleSlides), behavior: "smooth" });
  };
  const desktopSlideWidth = articles.length === 1 ? "md:w-full" : articles.length === 2 ? "md:w-1/2" : "md:w-1/3";

  return (
    <section className="overflow-x-hidden bg-paper pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <div className="mb-10 text-center">
          <h2 className="mb-0 text-3xl font-light text-ink uppercase md:text-4xl">{title}</h2>
          <Link
            href="/articles"
            className="mt-6 inline-block border border-accent px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:border-accent-dark hover:bg-accent-dark hover:text-white"
          >
            {viewAllLabel}
          </Link>
        </div>

        <div
          ref={ref}
          className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {articles.map((a) => (
            <article key={a.id} className={`w-full shrink-0 snap-start px-3 ${desktopSlideWidth}`}>
              <Link href={`/articles/${a.slug}`} className="group flex h-full flex-col border border-black/10 bg-white">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Img src={a.thumbnailUrl} alt={a.title} sizes="(min-width:768px) 33vw, 100vw" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-2 text-[11px] uppercase tracking-[0.2em] text-accent">{a.category.name}</span>
                  <h3 className="mb-3 text-xl font-light leading-snug text-ink transition-colors group-hover:text-accent-dark">{a.title}</h3>
                  <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-muted">{a.excerpt}</p>
                  <span className="mt-auto text-sm text-accent transition-colors group-hover:text-accent-dark group-focus-visible:text-accent-dark">
                    Learn more <span aria-hidden>&gt;</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {articles.length > 1 && (
          <div className={`mt-8 flex justify-center gap-8 ${articles.length <= 3 ? "md:hidden" : ""}`}>
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous articles" className="p-2 text-accent transition-colors hover:text-accent-dark">
              <ArrowLeft size={28} strokeWidth={1.25} />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next articles" className="p-2 text-accent transition-colors hover:text-accent-dark">
              <ArrowRight size={28} strokeWidth={1.25} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
