"use client";

import { usePathname } from "next/navigation";

/**
 * Next remounts template.tsx (with a fresh key) whenever the matched route
 * node changes, so this replays on every real page navigation — but not on
 * searchParams-only changes (e.g. ?page=2) or deeper param changes within
 * the same matched segment (e.g. switching between two posts of the same
 * category without visiting the listing in between).
 *
 * opacity-only: a transform here would create a new containing block for
 * every position:fixed descendant (the corner dot/credit, and the post
 * page's fixed background), breaking their viewport anchoring.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return children;

  return <div className="page-transition">{children}</div>;
}
