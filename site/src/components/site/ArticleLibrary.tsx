"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { Img } from "@/components/Img";
import { cn } from "@/lib/utils";

type ArticleCardItem = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  thumbnailUrl: string;
  publishedAt: string;
  category: { name: string };
};

const PAGE_SIZE = 6;

export function ArticleLibrary({
  articles,
  categories,
  heading = "Articles",
  description = "Insights, announcements and stories from Antasena's engineering and infrastructure work.",
  basePath = "/articles",
}: {
  articles: ArticleCardItem[];
  categories: string[];
  heading?: string;
  description?: string;
  basePath?: "/articles";
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return articles.filter((article) => {
      const matchesSearch = !query || `${article.title} ${article.excerpt}`.toLocaleLowerCase().includes(query);
      const matchesCategory = category === "all" || article.category.name === category;
      return matchesSearch && matchesCategory;
    });
  }, [articles, category, search]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const pageArticles = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setPage(1);
  };

  return (
    <>
      <section className="bg-white px-6 pb-12 pt-32 md:px-12 md:pb-16 md:pt-40">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2 md:items-end md:gap-16">
          <h1 className="text-5xl font-light leading-none text-ink md:text-7xl">{heading}</h1>
          <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">{description}</p>
        </div>
      </section>

      <section className="bg-paper px-6 py-8 md:px-12">
        <div className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-[1.4fr_1fr_auto] md:items-end">
          <label>
            <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-ink">Search</span>
            <span className="flex items-center border border-black/15 bg-white px-3 focus-within:border-accent">
              <Search size={18} className="shrink-0 text-accent" aria-hidden />
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search articles"
                className="w-full border-0 bg-transparent px-3 py-3 text-sm text-ink outline-none placeholder:text-muted/60"
              />
            </span>
          </label>

          <label>
            <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-ink">Category</span>
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
              className="w-full border border-black/15 bg-white px-3 py-3 text-sm text-ink outline-none focus:border-accent"
            >
              <option value="all">All</option>
              {categories.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>

          <button
            type="button"
            onClick={resetFilters}
            className="border border-ink px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent-dark hover:bg-accent-dark hover:text-white"
          >
            Clear Filter
          </button>
        </div>
      </section>

      <section className="bg-paper px-6 pb-16 pt-6 md:px-12 md:pb-24">
        <div className="mx-auto max-w-[1200px]">
          {pageArticles.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {pageArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`${basePath}/${article.slug}`}
                  className="group flex flex-col border border-black/10 bg-white outline-none transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Img src={article.thumbnailUrl} alt={article.title} sizes="(min-width:768px) 50vw, 100vw" />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em]">
                      <span className="text-accent">{article.category.name}</span>
                      <span className="px-1 text-black/30">·</span>
                      <span className="text-muted">{article.publishedAt}</span>
                    </p>
                    <h2 className="text-2xl font-light leading-snug text-ink transition-colors group-hover:text-accent-dark group-focus-visible:text-accent-dark">
                      {article.title}
                    </h2>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{article.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent transition-colors group-hover:text-accent-dark">
                      Learn more <span aria-hidden>&gt;</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="border border-black/10 bg-white px-6 py-12 text-center text-sm text-muted">
              No articles match your search. Try another keyword or clear the filters.
            </p>
          )}

          {filtered.length > 0 && (
            <nav className="mt-12 flex items-center justify-center gap-2" aria-label={`${heading} pagination`}>
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="p-3 text-accent transition-colors hover:text-accent-dark disabled:opacity-30"
              >
                <ArrowLeft size={20} aria-hidden />
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  className={cn(
                    "min-w-10 px-3 py-2 text-sm transition-colors",
                    currentPage === pageNumber ? "bg-ink text-white" : "text-ink hover:bg-black/5",
                  )}
                >
                  {pageNumber}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                disabled={currentPage === pageCount}
                aria-label="Next page"
                className="p-3 text-accent transition-colors hover:text-accent-dark disabled:opacity-30"
              >
                <ArrowRight size={20} aria-hidden />
              </button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
