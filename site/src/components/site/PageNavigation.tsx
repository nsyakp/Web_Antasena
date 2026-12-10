"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function PageNavigation({
  currentPage,
  totalPages,
  label,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  label: string;
  onPageChange?: (page: number) => void;
}) {
  const previousPage = currentPage - 1;
  const nextPage = currentPage + 1;

  return (
    <nav className="mt-12 flex items-center justify-center gap-8" aria-label={`${label} pagination`}>
      {previousPage >= 1 ? (
        onPageChange ? (
          <button
            type="button"
            onClick={() => onPageChange(previousPage)}
            aria-label="Previous page"
            className="p-3 text-[#E87A1E] transition-colors hover:text-[#C96F12]"
          >
            <ArrowLeft size={20} aria-hidden />
          </button>
        ) : (
          <Link
            href={`?page=${previousPage}`}
            aria-label="Previous page"
            className="p-3 text-[#E87A1E] transition-colors hover:text-[#C96F12]"
          >
            <ArrowLeft size={20} aria-hidden />
          </Link>
        )
      ) : (
        <span aria-disabled="true" aria-label="Previous page" className="p-3 text-[#E87A1E]/30">
          <ArrowLeft size={20} aria-hidden />
        </span>
      )}

      <span
        aria-current="page"
        aria-label={`Page ${currentPage} of ${totalPages}`}
        className="flex h-11 w-11 items-center justify-center bg-[#0F2C59] text-sm text-white"
      >
        {currentPage}
      </span>

      {nextPage <= totalPages ? (
        onPageChange ? (
          <button
            type="button"
            onClick={() => onPageChange(nextPage)}
            aria-label="Next page"
            className="p-3 text-[#E87A1E] transition-colors hover:text-[#C96F12]"
          >
            <ArrowRight size={20} aria-hidden />
          </button>
        ) : (
          <Link
            href={`?page=${nextPage}`}
            aria-label="Next page"
            className="p-3 text-[#E87A1E] transition-colors hover:text-[#C96F12]"
          >
            <ArrowRight size={20} aria-hidden />
          </Link>
        )
      ) : (
        <span aria-disabled="true" aria-label="Next page" className="p-3 text-[#E87A1E]/30">
          <ArrowRight size={20} aria-hidden />
        </span>
      )}
    </nav>
  );
}
