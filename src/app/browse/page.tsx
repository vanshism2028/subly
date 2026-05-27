import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { ListingCard } from "@/components/ListingCard";
import { ListingFilters } from "@/components/ListingFilters";
import { getListings, resolveInternshipFilters } from "@/lib/listings";
import type { ListingFilters as Filters } from "@/lib/types";

type BrowseProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function parseSearchParams(
  params: Record<string, string | string[] | undefined>,
): Filters {
  const get = (key: string) => {
    const value = params[key];
    return typeof value === "string" ? value : undefined;
  };

  const furnished = get("furnished");
  const privateRoom = get("privateRoom");

  return {
    city: get("city"),
    minRent: get("minRent") ? Number(get("minRent")) : undefined,
    maxRent: get("maxRent") ? Number(get("maxRent")) : undefined,
    maxRoommates: get("maxRoommates") ? Number(get("maxRoommates")) : undefined,
    availableFrom: get("availableFrom"),
    availableTo: get("availableTo"),
    furnished: furnished === undefined ? undefined : furnished === "true",
    privateRoom: privateRoom === undefined ? undefined : privateRoom === "true",
  };
}

export default async function BrowsePage({ searchParams }: BrowseProps) {
  const params = await searchParams;
  const filters = parseSearchParams(params);
  const internshipAddress = typeof params.internshipAddress === "string"
    ? params.internshipAddress
    : undefined;
  const radiusMiles = typeof params.radiusMiles === "string"
    ? Number(params.radiusMiles)
    : undefined;

  const internshipFilters = await resolveInternshipFilters(
    internshipAddress,
    radiusMiles,
  );

  const listings = await getListings({
    ...filters,
    ...internshipFilters,
  });

  const internshipActive = Boolean(internshipAddress && internshipFilters.radiusMiles);

  return (
    <div className="min-h-full bg-brand-50">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Browse listings
          </h1>
          <p className="mt-3 max-w-2xl text-base text-stone-600">
            Filter subleases by city, budget, roommates, and distance from your internship.
          </p>
        </div>

        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-stone-200" />}>
          <ListingFilters />
        </Suspense>

        <section id="listings" className="mt-8">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-stone-900">Available subleases</h2>
              <p className="text-sm text-stone-500">
                {listings.length} listing{listings.length !== 1 ? "s" : ""} match your search
                {internshipActive && internshipAddress
                  ? ` within ${internshipFilters.radiusMiles} miles of your internship`
                  : ""}
              </p>
            </div>
          </div>

          {listings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
              <p className="text-lg font-medium text-stone-900">No listings match your filters</p>
              <p className="mt-2 text-sm text-stone-500">
                {internshipActive
                  ? "Try increasing your radius or adjusting other filters."
                  : "Try adjusting your filters, or post your own sublease."}
              </p>
              <Link
                href="/listings/new"
                className="mt-5 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
              >
                Post a sublease
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((listing, index) => (
                <ListingCard key={listing.id} listing={listing} index={index} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
