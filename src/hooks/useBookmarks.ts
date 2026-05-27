"use client";

import { useCallback, useEffect, useState } from "react";
import { BOOKMARKS_STORAGE_KEY } from "@/lib/constants";

function readBookmarks(): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as string[]) : [];
  } catch {
    return [];
  }
}

function writeBookmarks(ids: string[]) {
  localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new CustomEvent("bookmarks-updated"));
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    setBookmarks(readBookmarks());

    function sync() {
      setBookmarks(readBookmarks());
    }

    window.addEventListener("bookmarks-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("bookmarks-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isBookmarked = useCallback(
    (id: string) => bookmarks.includes(id),
    [bookmarks],
  );

  const toggleBookmark = useCallback((id: string) => {
    const current = readBookmarks();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeBookmarks(next);
    setBookmarks(next);
  }, []);

  return { bookmarks, isBookmarked, toggleBookmark };
}
