import Link from "next/link";
import type { PostCategory } from "@/lib/posts";
import { ArrowIcon } from "./icons";

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function buildHref(category: PostCategory, page: number, query?: string): string {
  const params = new URLSearchParams();
  params.set("page", String(page));
  if (query) params.set("q", query);
  return `/${category}?${params.toString()}`;
}

export function ListingPagination({
  category,
  page,
  totalPages,
  query,
}: {
  category: PostCategory;
  page: number;
  totalPages: number;
  query?: string;
}) {
  const prevHref = page > 1 ? buildHref(category, page - 1, query) : null;
  const nextHref = page < totalPages ? buildHref(category, page + 1, query) : null;

  return (
    <div className="listing__pagination">
      <div className="listing__pagination-count">
        <span className="listing__pagination-current">{pad2(page)}</span>
        <span className="listing__pagination-sep">/</span>
        <span className="listing__pagination-total">{pad2(totalPages)}</span>
      </div>

      <div className="listing__pagination-nav">
        {prevHref && (
          <Link
            href={prevHref}
            className="listing__pagination-link listing__pagination-link--prev"
          >
            <ArrowIcon className="listing__pagination-icon listing__pagination-icon--prev" />
            <span>prev</span>
          </Link>
        )}
        {nextHref && (
          <Link href={nextHref} className="listing__pagination-link">
            <span>next</span>
            <ArrowIcon className="listing__pagination-icon" />
          </Link>
        )}
      </div>
    </div>
  );
}
