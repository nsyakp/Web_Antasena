"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { Img } from "@/components/Img";
import { PageNavigation } from "@/components/site/PageNavigation";

type MediaCard = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  thumbnailUrl: string;
  publishedAt: string;
};

const PAGE_SIZE = 6;

export function MediaLibrary({ items }: { items: MediaCard[] }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return items.filter((item) => {
      return !query || `${item.title} ${item.excerpt}`.toLocaleLowerCase().includes(query);
    });
  }, [items, search]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const clearFilters = () => {
    setSearch("");
    setPage(1);
  };

  return (
    <>
      <section className="bg-paper px-6 pb-12 pt-32 md:px-12 md:pb-16 md:pt-40">
        <div className="mx-auto grid max-w-[1600px] gap-6 md:grid-cols-2 md:items-end md:gap-16">
          <h1 className="text-5xl font-light leading-none text-ink md:text-7xl">Media</h1>
          <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
            News, announcements, and updates from Antasena&apos;s engineering and infrastructure work.
          </p>
        </div>
      </section>

      <section className="bg-paper px-6 py-8 md:px-12">
        <div className="mx-auto grid max-w-[1600px] gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <label>
            <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-ink">Search</span>
            <span className="flex items-center border border-black/15 bg-white px-3 focus-within:border-accent">
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search media"
                aria-label="Search media"
                className="w-full border-0 bg-transparent px-1 py-3 text-sm text-ink outline-none placeholder:text-muted/60"
              />
              <Search size={18} className="shrink-0 text-accent" aria-hidden />
            </span>
          </label>

          <button
            type="button"
            onClick={clearFilters}
            className="border border-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent-dark hover:bg-accent-dark hover:text-white"
          >
            Clear filter
          </button>
        </div>
      </section>

      <section className="bg-paper px-6 pb-16 pt-6 md:px-12 md:pb-24">
        <div className="mx-auto max-w-[1600px]">
          {pageItems.length > 0 ? (
            <div className="grid gap-y-10 md:grid-cols-2 md:gap-y-16 md:border-x md:border-black/15">
              {pageItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/media/${item.slug}`}
                  className="group flex flex-col border border-black/10 bg-white outline-none transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent md:border-0 md:odd:border-r md:odd:border-black/15"
                >
                  <div className="relative aspect-[8/5] overflow-hidden bg-ink">
                    <Img src={item.thumbnailUrl} alt={item.title} sizes="(min-width:768px) 50vw, 100vw" />
                  </div>
                  <div className="flex min-h-[350px] flex-1 flex-col p-6 md:min-h-[440px] md:p-10 lg:p-14">
                    <h2 className="text-2xl font-light leading-snug text-accent transition-colors group-hover:text-accent-dark group-focus-visible:text-accent-dark md:text-3xl">
                      {item.title}
                    </h2>
                    <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-muted md:text-base">{item.excerpt}</p>
                    <span className="mt-auto inline-flex items-center gap-4 pt-8 text-base font-medium text-ink transition-colors group-hover:text-accent-dark">
                      Learn more <ChevronRight size={32} className="text-accent transition-colors group-hover:text-accent-dark" aria-hidden />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="border border-black/10 bg-white px-6 py-12 text-center text-sm text-muted">
              {items.length === 0
                ? "Media items will appear here once they are added from the admin panel."
                : "No media items match your filters. Try another keyword or clear the filters."}
            </p>
          )}

          {filtered.length > 0 && (
            <PageNavigation
              currentPage={currentPage}
              totalPages={pageCount}
              label="Media"
              onPageChange={setPage}
            />
          )}
        </div>
      </section>
    </>
  );
}
