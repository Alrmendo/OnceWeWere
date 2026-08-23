import Image from "next/image";
import Link from "next/link";
import { quicksand } from "@/lib/fonts";
import { SiteHeader } from "@/components/home/SiteHeader";
import { HeroCornerDot } from "@/components/home/HeroCorners";

export default function NotFound() {
  return (
    <div className="hero hero--split">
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

        <div className="not-found">
          <h1 className="not-found__title">not found</h1>
          <div className="hero__rule" aria-hidden="true" />
          <p className="not-found__body">
            Có thể bài viết đã bị gỡ, hoặc đường dẫn không đúng.
          </p>
          <Link href="/" className="hero__cta">
            <span>về trang chủ</span>
          </Link>
        </div>
      </div>

      <HeroCornerDot />
    </div>
  );
}
