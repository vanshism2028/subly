"use client";

import { useEffect, useState } from "react";
import { ListingCard } from "@/components/ListingCard";
import { useBookmarks } from "@/hooks/useBookmarks";
import type { Listing } from "@/lib/types";

export function SavedListings() {
  const { bookmarks } = useBookmarks();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSaved() {
      if (bookmarks.length === 0) {
        setListings([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(`/api/listings?ids=${bookmarks.join(",")}`);
        const data = (await response.json()) as Listing[];
        const order = new Map(bookmarks.map((id, index) => [id, index]));
        setListings(
          [...data].sort(
            (a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0),
          ),
        );
      } catch {
        setListings([]);
      } finally {
        setLoading(false);
      }
    }

    loadSaved();
  }, [bookmarks]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900">Saved listings</h1>
        <p className="mt-2 text-stone-600">
          Your bookmarked subleases, saved on this device.
        </p>
      </div>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-80 animate-pulse rounded-2xl bg-brand-100"
            />
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
          <p className="text-lg font-medium text-stone-900">No saved listings yet</p>
          <p className="mt-2 text-sm text-stone-500">
            Tap the bookmark icon on any listing to save it here.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing, index) => (
            <ListingCard key={listing.id} listing={listing} index={index} />
          ))}
        </div>
      )}
    </main>
  );
}
