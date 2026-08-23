import type { Metadata } from "next";
import Image from "next/image";
import { buildCategoryMetadata } from "@/lib/metadata";
import { quicksand } from "@/lib/fonts";
import { SiteHeader } from "@/components/home/SiteHeader";
import { HeroCornerDot } from "@/components/home/HeroCorners";
import { PostListing } from "@/components/home/PostListing";

export const metadata: Metadata = buildCategoryMetadata("were");

export default async function WerePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { page: pageParam, q } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  return (
    <div className="hero hero--split">
      <div className="hero__media">
        <Image
          src="/images/hero-bg-listing.png"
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
        <PostListing category="were" title="were" page={page} query={q} />
        <HeroCornerDot />
      </div>
    </div>
  );
}
