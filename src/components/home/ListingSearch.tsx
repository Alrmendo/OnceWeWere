"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SearchIcon } from "./icons";

export function ListingSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [value, setValue] = useState(initialQuery);
  const [open, setOpen] = useState(Boolean(initialQuery));
  const [syncedQuery, setSyncedQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the box in sync if the URL changes from elsewhere (back/forward
  // nav) — adjusted during render (React's documented pattern for resetting
  // state from a changed prop/derived value), not in an effect, since this
  // must happen before the debounced effect below reads `value`.
  if (initialQuery !== syncedQuery) {
    setSyncedQuery(initialQuery);
    setValue(initialQuery);
    if (initialQuery) setOpen(true);
  }

  useEffect(() => {
    if (value === initialQuery) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      const trimmed = value.trim();
      if (trimmed) {
        params.set("q", trimmed);
      } else {
        params.delete("q");
      }
      params.delete("page");
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 350);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  function openSearch() {
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function closeSearch() {
    if (value.trim()) return;
    setOpen(false);
  }

  return (
    <div className="listing__search">
      {open ? (
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={closeSearch}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setValue("");
              closeSearch();
            }
          }}
          placeholder="search"
          aria-label="Tìm bài viết"
          className="listing__search-input"
        />
      ) : (
        <button
          type="button"
          onClick={openSearch}
          className="listing__search-toggle"
        >
          <span>search</span>
        </button>
      )}
      <SearchIcon className="listing__search-icon" />
    </div>
  );
}
