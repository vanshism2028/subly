"use client";

import Link from "next/link";
import { BookmarkButton } from "@/components/BookmarkButton";
import { ListingCover } from "@/components/ListingCover";
import type { Listing } from "@/lib/types";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

type ListingCardProps = {
  listing: Listing;
  index?: number;
};

export function ListingCard({ listing, index = 0 }: ListingCardProps) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
    >
      <div className="relative">
        <ListingCover
          src={listing.coverImageUrl}
          alt={listing.title}
          index={index}
        />
        <BookmarkButton
          listingId={listing.id}
          className="absolute right-3 top-3"
        />
      </div>

      <div className="border-b border-stone-100 bg-brand-100 px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-brand-700">
              {listing.apartmentName}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-stone-900 group-hover:text-brand-800">
              {listing.title}
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              {listing.city}, {listing.state}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-stone-900">
              {formatCurrency(listing.monthlyRent)}
            </p>
            <p className="text-xs text-stone-500">/ month</p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-5 py-4">
        <p className="line-clamp-2 text-sm text-stone-600">{listing.description}</p>

        <div className="mt-auto flex flex-wrap gap-2 text-xs">
          {listing.distanceMiles !== undefined && (
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-800">
              {listing.distanceMiles} mi away
            </span>
          )}
          <span className="rounded-full bg-stone-100 px-2.5 py-1 text-stone-700">
            {listing.totalRoommates} roommate{listing.totalRoommates !== 1 ? "s" : ""}
          </span>
          <span className="rounded-full bg-stone-100 px-2.5 py-1 text-stone-700">
            {listing.privateRoom ? "Private room" : "Shared room"}
          </span>
          {listing.furnished && (
            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-stone-700">
              Furnished
            </span>
          )}
        </div>

        <p className="text-xs text-stone-500">
          Available {formatDate(listing.availableFrom)} – {formatDate(listing.availableTo)}
        </p>
      </div>
    </Link>
  );
}
