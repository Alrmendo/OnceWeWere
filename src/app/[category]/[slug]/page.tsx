import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getPublishedPostBySlug, CATEGORIES } from "@/lib/posts";
import type { PostCategory } from "@/lib/posts";
import { getCommentsForPost } from "@/lib/comments";
import { buildPostMetadata } from "@/lib/metadata";
import { sanitizePostBody } from "@/lib/sanitize";
import { splitLeadingHeadingHtml } from "@/lib/preview";
import { formatPostDateDotted } from "@/lib/format";
import { quicksand } from "@/lib/fonts";
import { SiteHeader } from "@/components/home/SiteHeader";
import { HeroCornerDot } from "@/components/home/HeroCorners";
import { ArrowIcon } from "@/components/home/icons";
import { ReactionButton } from "@/components/public/ReactionButton";
import { ShareButton } from "@/components/public/ShareButton";
import { CommentList } from "@/components/public/CommentList";
import { CommentForm } from "@/components/public/CommentForm";

type Params = { category: string; slug: string };

function parseCategory(value: string): PostCategory | null {
  return (CATEGORIES as string[]).includes(value)
    ? (value as PostCategory)
    : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category: rawCategory, slug } = await params;
  const category = parseCategory(rawCategory);
  if (!category) return {};

  const supabase = await createClient();
  const post = await getPublishedPostBySlug(supabase, category, slug);
  if (!post) return {};

  return buildPostMetadata(category, post);
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category: rawCategory, slug } = await params;
  const category = parseCategory(rawCategory);
  if (!category) notFound();

  const supabase = await createClient();
  const post = await getPublishedPostBySlug(supabase, category, slug);
  if (!post) notFound();

  const comments = await getCommentsForPost(supabase, post.id);
  const { heading, bodyHtml } = splitLeadingHeadingHtml(
    sanitizePostBody(post.body)
  );

  return (
    <div className="hero hero--split hero--fixed-bg">
      <div className="hero__media">
        <Image
          src="/images/hero-bg-post.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className={`hero__content ${quicksand.variable}`}>
        <SiteHeader />

        <Link href={`/${category}`} className="post-reading__back">
          <ArrowIcon className="post-reading__back-icon" />
          <span>back to {category}</span>
        </Link>

        <article className="post-reading">
          <header className="post-reading__header">
            <span className="post-reading__date">
              {formatPostDateDotted(post.date)}
            </span>
            <h1 className="post-reading__title">
              {heading ?? formatPostDateDotted(post.date)}
            </h1>
            <div className="post-reading__rule" aria-hidden="true" />
          </header>

          <div
            className="post-reading__body"
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />

          <div className="post-actions">
            <ReactionButton postId={post.id} initialCount={post.reaction_count} />
            <ShareButton
              title={`oncewewere · ${heading ?? formatPostDateDotted(post.date)}`}
            />
          </div>

          <section className="comments" aria-labelledby="comments-heading">
            <h2 id="comments-heading" className="comments__heading">
              Bình luận
            </h2>
            <CommentList comments={comments} />
            <CommentForm postId={post.id} path={`/${category}/${post.slug}`} />
          </section>
        </article>
      </div>

      <HeroCornerDot />
    </div>
  );
}
