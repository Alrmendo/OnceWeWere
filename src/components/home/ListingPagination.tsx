import Link from "next/link";
import type { PostCategory } from "@/lib/posts";
import { ArrowIcon } from "./icons";

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function ListingPagination({
  category,
  page,
  totalPages,
}: {
  category: PostCategory;
  page: number;
  totalPages: number;
}) {
  const prevHref = page > 1 ? `/${category}?page=${page - 1}` : null;
  const nextHref = page < totalPages ? `/${category}?page=${page + 1}` : null;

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
