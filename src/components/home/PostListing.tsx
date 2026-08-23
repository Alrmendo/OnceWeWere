import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { getPublishedPostsPage } from "@/lib/posts";
import type { PostCategory } from "@/lib/posts";
import { HeroHeadline } from "./HeroHeadline";
import { PostCard } from "./PostCard";
import { ListingPagination } from "./ListingPagination";
import { ListingSearch } from "./ListingSearch";
import { SearchIcon } from "./icons";

export async function PostListing({
  category,
  title,
  page,
  query,
}: {
  category: PostCategory;
  title: string;
  page: number;
  query?: string;
}) {
  const supabase = await createClient();
  const { posts, totalPages } = await getPublishedPostsPage(
    supabase,
    category,
    page,
    query
  );

  return (
    <>
      <div className="hero-split">
        <div className="hero-split__left">
          <HeroHeadline title={title} showTagline={false} showReadMore={false} />
        </div>

        <div className="hero-split__right listing__right">
          <Suspense
            fallback={
              <div className="listing__search" aria-hidden="true">
                <span>search</span>
                <SearchIcon className="listing__search-icon" />
              </div>
            }
          >
            <ListingSearch />
          </Suspense>

          {posts.length === 0 ? (
            <p className="listing__empty">
              {query
                ? "Không tìm thấy bài viết nào phù hợp."
                : "Chưa có bài viết nào ở mục này."}
            </p>
          ) : (
            <ul className="listing__cards">
              {posts.map((post) => (
                <PostCard key={post.id} category={category} post={post} />
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Fixed to the viewport corner, independent of the card column's
          height — see .listing__pagination in globals.css. */}
      {posts.length > 0 && (
        <ListingPagination
          category={category}
          page={page}
          totalPages={totalPages}
          query={query}
        />
      )}
    </>
  );
}
