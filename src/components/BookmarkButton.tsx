"use client";

import { useBookmarks } from "@/hooks/useBookmarks";

type BookmarkButtonProps = {
  listingId: string;
  className?: string;
};

export function BookmarkButton({ listingId, className = "" }: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(listingId);

  return (
    <button
      type="button"
      aria-label={saved ? "Remove bookmark" : "Bookmark listing"}
      aria-pressed={saved}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleBookmark(listingId);
      }}
      className={`rounded-full bg-white/90 p-2 text-brand-700 shadow-sm transition hover:bg-white hover:text-brand-800 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    </button>
  );
}
