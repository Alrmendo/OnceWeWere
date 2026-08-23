import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { HeroHeadline } from "@/components/home/HeroHeadline";
import { HeroCornerDot, HeroCornerCredit } from "@/components/home/HeroCorners";
import { quicksand } from "@/lib/fonts";
import { SITE_DESCRIPTION } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "About",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/about" },
};

const ABOUT_LIST_LINES = [
  "Những điều được viết ở đây phần lớn đều rất bình thường.",
  "Một mối quan hệ.",
  "Một cuộc gặp gỡ.",
  "Một người từng rất quan trọng.",
  "Một khoảng cách.",
  "Một sự thay đổi.",
  "Một ngày tưởng như chẳng có gì xảy ra.",
  "Hay một điều từng được xem là hiển nhiên, cho đến khi nó không còn ở đó nữa.",
];

const ABOUT_PARAGRAPHS: React.ReactNode[] = [
  <>
    <strong>Once We Were</strong> là một dự án cá nhân của ZNghi, là nơi ZNghi
    ghi lại những điều mình từng nghĩ, từng tin, từng trải qua và những điều
    chỉ đến sau này mới bắt đầu hiểu. Không phải những câu chuyện được kể lại
    đúng như cách chúng đã xảy ra mà là những câu chuyện được nhìn lại từ một
    khoảng cách khác, khi thời gian đã đi qua, khi cảm xúc đã thay đổi, và khi
    người nhìn lại cũng không còn hoàn toàn là người đã từng sống trong những
    ngày tháng đó.
  </>,
  <>
    {ABOUT_LIST_LINES.map((line, i) => (
      <Fragment key={line}>
        {i > 0 && <br />}
        {line}
      </Fragment>
    ))}
  </>,
  <>
    ZNghi không viết những điều này để tìm ra một bài học đúng cho tất cả mọi
    người. Có những điều đúng với ZNghi nhưng có thể không đúng với người
    khác. Có những điều hôm nay ZNghi hiểu theo một cách, nhưng vài năm nữa có
    lẽ hiểu theo một cách khác.
  </>,
  <>
    Và có lẽ đó cũng là điều khiến những suy nghĩ này đáng được giữ lại.
    <br />
    Once We Were không phải là nơi lưu giữ những gì đã từng xảy ra.
    <br />
    <strong>
      Nó là nơi lưu giữ cách một người thay đổi sau khi những điều đã xảy ra.
    </strong>
  </>,
];

export default function AboutPage() {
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

        <div className="hero-split">
          <div className="hero-split__left">
            <HeroHeadline title="about" showTagline={false} showReadMore={false} />
          </div>

          <div className="hero-split__right about-hero__right">
            <div className="about-hero__copy">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <p key={i} className="about-hero__para">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <HeroCornerDot />
        <HeroCornerCredit showLabel={false} />
      </div>
    </div>
  );
}
