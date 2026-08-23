"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "./Wordmark";

const NAV_ITEMS = [
  { href: "/about", label: "about" },
  { href: "/once", label: "once" },
  { href: "/we", label: "we" },
  { href: "/were", label: "were" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="hero__header">
      <Link href="/" className="hero__wordmark">
        <Wordmark />
      </Link>
      <nav className="hero__nav" aria-label="Điều hướng chính">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                isActive
                  ? "hero__nav-item hero__nav-item--active"
                  : "hero__nav-item"
              }
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
              {isActive && <span className="hero__nav-dot" aria-hidden="true" />}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
