const HERO_CREDIT_LINES = ["ZNghi", "nww_2026"];

/**
 * Decorative marks anchored to the viewport corner with fixed px offsets
 * (matching the home page design), independent of page content height —
 * reused as-is on every hero-style page (`/`, `/about`, ...).
 */
export function HeroCornerDot() {
  return <span className="hero-corner-dot" aria-hidden="true" />;
}

export function HeroCornerCredit({ showLabel = true }: { showLabel?: boolean }) {
  return (
    <div className="hero-corner-credit">
      <span className="hero-corner-credit__rule" aria-hidden="true" />
      {showLabel && (
        <div className="hero-corner-credit__lines">
          {HERO_CREDIT_LINES.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      )}
    </div>
  );
}
