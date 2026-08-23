import Link from "next/link";
import type { Post, PostCategory } from "@/lib/posts";
import { buildPostPreview } from "@/lib/preview";
import { formatPostDateDotted } from "@/lib/format";

export function PostCard({
  category,
  post,
}: {
  category: PostCategory;
  post: Post;
}) {
  const preview = buildPostPreview(post.body);

  return (
    <li className="listing__card">
      <Link href={`/${category}/${post.slug}`} className="listing__card-link">
        {preview.imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview.imageSrc}
            alt=""
            className="listing__card-thumb"
          />
        ) : (
          <div
            className="listing__card-thumb listing__card-thumb--empty"
            aria-hidden="true"
          />
        )}

        <div className="listing__card-body">
          <span className="listing__card-date">
            {formatPostDateDotted(post.date)}
          </span>

          {preview.heading && (
            <h3 className="listing__card-title">{preview.heading}</h3>
          )}

          {preview.isEmpty ? (
            <p className="listing__card-snippet listing__card-snippet--empty">
              Chưa có nội dung
            </p>
          ) : (
            preview.snippet && (
              <p className="listing__card-snippet">{preview.snippet}</p>
            )
          )}

          <span className="listing__card-readmore">
            read more
            <span className="listing__card-readmore-dot" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </li>
  );
}
