import { quicksand } from "@/lib/fonts";
import { SiteHeader } from "@/components/home/SiteHeader";
import { HeroCornerDot } from "@/components/home/HeroCorners";

export default function PostLoading() {
  return (
    <div className="hero hero--split">
      <div className={`hero__content ${quicksand.variable}`}>
        <SiteHeader />

        <div className="post-reading" aria-hidden="true">
          <span
            className="post-reading__skeleton"
            style={{ width: "6rem", height: "0.8rem" }}
          />

          <div className="post-reading__header">
            <span
              className="post-reading__skeleton"
              style={{ width: "5rem", height: "0.8rem" }}
            />
            <span
              className="post-reading__skeleton"
              style={{
                display: "block",
                width: "70%",
                height: "2.25rem",
                marginTop: "0.5rem",
              }}
            />
          </div>

          <div className="post-reading__skeleton-body">
            <span className="post-reading__skeleton" style={{ width: "100%", height: "1rem" }} />
            <span className="post-reading__skeleton" style={{ width: "94%", height: "1rem" }} />
            <span className="post-reading__skeleton" style={{ width: "97%", height: "1rem" }} />
            <span className="post-reading__skeleton" style={{ width: "60%", height: "1rem" }} />
          </div>
        </div>
      </div>

      <HeroCornerDot />
    </div>
  );
}
