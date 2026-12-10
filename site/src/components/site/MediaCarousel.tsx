"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Img } from "@/components/Img";

type MediaHighlight = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  thumbnailUrl: string;
  publishedAt: string;
};

export function MediaCarousel({ items }: { items: MediaHighlight[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const element = ref.current;
    if (!element) return;
    const visibleSlides = window.innerWidth >= 768 ? Math.min(2, items.length) : 1;
    element.scrollBy({ left: direction * (element.clientWidth / visibleSlides), behavior: "smooth" });
  };

  const slideWidth = items.length === 1 ? "md:w-full" : "md:w-1/2";

  return (
    <section className="overflow-x-hidden bg-paper pb-16 pt-16 md:pb-20 md:pt-20">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-light text-ink md:text-4xl">Media Highlights</h2>
          <Link
            href="/media"
            className="mt-6 inline-block border border-accent px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:border-accent-dark hover:bg-accent-dark hover:text-white"
          >
            View all media
          </Link>
        </div>

        {items.length > 0 ? (
          <div
            ref={ref}
            role="region"
            aria-label="Media highlight articles"
            className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => (
              <article key={item.id} className={`w-full shrink-0 snap-start px-3 ${slideWidth}`}>
                <Link href={`/media/${item.slug}`} className="group flex h-full flex-col border border-black/10 bg-white">
                  <div className="relative aspect-[8/5] overflow-hidden bg-ink">
                    <Img src={item.thumbnailUrl} alt={item.title} sizes="(min-width:768px) 50vw, 100vw" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-2 text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-muted">{item.publishedAt}</span>
                    </p>
                    <h3 className="mb-3 text-xl font-light leading-snug text-ink transition-colors group-hover:text-accent-dark">
                      {item.title}
                    </h3>
                    <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-muted">{item.excerpt}</p>
                    <span className="mt-auto text-sm text-accent transition-colors group-hover:text-accent-dark">
                      Learn more <span aria-hidden>&gt;</span>
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-muted">
            Related media stories will appear here once they are added from the admin panel.
          </p>
        )}

        {items.length > 1 && (
          <div className={`mt-8 flex justify-start gap-8 ${items.length <= 2 ? "md:hidden" : ""}`}>
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous media highlights"
              className="p-2 text-accent transition-colors hover:text-accent-dark"
            >
              <ArrowLeft size={28} strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next media highlights"
              className="p-2 text-accent transition-colors hover:text-accent-dark"
            >
              <ArrowRight size={28} strokeWidth={1.25} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
