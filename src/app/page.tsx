import type { Metadata } from "next";
import Image from "next/image";
import { buildHomeMetadata } from "@/lib/metadata";
import { quicksand } from "@/lib/fonts";
import { SiteHeader } from "@/components/home/SiteHeader";
import { HeroHeadline } from "@/components/home/HeroHeadline";
import { HeroCornerCredit } from "@/components/home/HeroCorners";
import { Wordmark } from "@/components/home/Wordmark";

export const metadata: Metadata = buildHomeMetadata();

export default function HomePage() {
  return (
    <div className="hero">
      <div className="hero__media">
        <Image
          src="/images/hero-bg.jpg"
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
        <HeroHeadline title={<Wordmark />} />
        <HeroCornerCredit />
      </div>
    </div>
  );
}
