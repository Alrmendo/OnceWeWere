import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./icons";

const HERO_TAGLINE = [
  "things we understood",
  "only after becoming someone else",
];

export function HeroHeadline({
  title,
  showTagline = true,
  showReadMore = true,
}: {
  title: ReactNode;
  showTagline?: boolean;
  showReadMore?: boolean;
}) {
  // Tagline/CTA/dot are kept in the layout (visibility:hidden, not unmounted) even
  // when hidden, so the headline block always occupies the same height/bottom-offset
  // as the home page's — matching the reference mockups, where "about" and
  // "oncewewere" sit on the same baseline above the viewport edge.
  //
  // The dot is in-flow, right after the CTA — a separate `HeroCornerDot` fixed to
  // the viewport corner is used on pages with showReadMore=false instead (about,
  // listings). Rendering both on the same page would overlap: home's CTA text ends
  // up flush with the same corner the fixed dot anchors to.
  return (
    <div className="hero__main">
      <h1 className="hero__headline">{title}</h1>
      <div className="hero__rule" aria-hidden="true" />
      <p
        className="hero__tagline"
        style={showTagline ? undefined : { visibility: "hidden" }}
        aria-hidden={showTagline ? undefined : true}
      >
        {HERO_TAGLINE.map((line) => (
          <span key={line} className="hero__tagline-line">
            {line}
          </span>
        ))}
      </p>
      <Link
        href="/about"
        className="hero__cta"
        style={showReadMore ? undefined : { visibility: "hidden" }}
        tabIndex={showReadMore ? undefined : -1}
        aria-hidden={showReadMore ? undefined : true}
      >
        <span>read more</span>
        <ArrowIcon className="hero__cta-icon" />
      </Link>
      <span
        className="hero__dot"
        aria-hidden="true"
        style={showReadMore ? undefined : { visibility: "hidden" }}
      />
    </div>
  );
}
