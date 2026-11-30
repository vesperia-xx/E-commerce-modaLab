"use client";

import { Suspense } from "react";
import Link from "next/link";
import clsx from "clsx";
import { usePathname, useSearchParams } from "next/navigation";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";

import { generatePaginationNumbers } from "@/utils";

interface Props {
  totalPages: number;
}

const PaginationContent = ({ totalPages }: Props) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pageString = searchParams.get("page") ?? "1";
  const parsedPage = Number(pageString);
  const currentPage =
    Number.isNaN(parsedPage) || parsedPage < 1
      ? 1
      : Math.min(parsedPage, Math.max(totalPages, 1));

  const allPages = generatePaginationNumbers(currentPage, totalPages);

  const createPageUrl = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);

    if (pageNumber === "...") {
      return `${pathname}?${params.toString()}`;
    }

    if (+pageNumber <= 0) {
      return pathname;
    }

    if (+pageNumber > totalPages) {
      return `${pathname}?${params.toString()}`;
    }

    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="mb-32 mt-14 flex justify-center">
      <nav aria-label="Pagination">
        <ul className="flex items-center gap-1.5">
          <li>
            <Link
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-accent hover:text-accent"
              href={createPageUrl(currentPage - 1)}
            >
              <IoChevronBackOutline size={20} />
            </Link>
          </li>

          {allPages.map((page) => (
            <li key={page}>
              <Link
                aria-current={page === currentPage ? "page" : undefined}
                className={clsx(
                  "flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-medium transition-colors",
                  page === currentPage
                    ? "bg-accent text-white shadow-[0_8px_20px_rgba(47,91,255,0.22)]"
                    : "border border-line bg-white text-ink hover:border-accent hover:text-accent"
                )}
                href={createPageUrl(page)}
              >
                {page}
              </Link>
            </li>
          ))}

          <li>
            <Link
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-accent hover:text-accent"
              href={createPageUrl(currentPage + 1)}
            >
              <IoChevronForwardOutline size={20} />
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export const Pagination = (props: Props) => (
  <Suspense fallback={null}>
    <PaginationContent {...props} />
  </Suspense>
);
