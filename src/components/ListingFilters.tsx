"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { POPULAR_CITIES, RADIUS_OPTIONS } from "@/lib/constants";

export function ListingFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [internshipAddress, setInternshipAddress] = useState(
    searchParams.get("internshipAddress") ?? "",
  );

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/browse?${params.toString()}`);
  }

  function applyInternshipFilter(event: React.FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

    if (internshipAddress.trim()) {
      params.set("internshipAddress", internshipAddress.trim());
      if (!params.get("radiusMiles")) {
        params.set("radiusMiles", "10");
      }
    } else {
      params.delete("internshipAddress");
      params.delete("radiusMiles");
    }

    router.push(`/browse?${params.toString()}`);
  }

  function clearInternshipFilter() {
    setInternshipAddress("");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("internshipAddress");
    params.delete("radiusMiles");
    router.push(`/browse?${params.toString()}`);
  }

  return (
    <section className="space-y-4">
      <form
        onSubmit={applyInternshipFilter}
        className="rounded-2xl border border-brand-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700">
          Commute from internship
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          Enter your internship address and how far you&apos;re willing to live.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto_auto]">
          <label className="block text-sm sm:col-span-1">
            <span className="mb-1 block font-medium text-stone-700">
              Internship address
            </span>
            <input
              type="text"
              value={internshipAddress}
              onChange={(e) => setInternshipAddress(e.target.value)}
              placeholder="e.g. 1 Apple Park Way, Cupertino, CA"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Max distance</span>
            <select
              defaultValue={searchParams.get("radiusMiles") ?? "10"}
              onChange={(e) => updateFilter("radiusMiles", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            >
              {RADIUS_OPTIONS.map((miles) => (
                <option key={miles} value={miles}>
                  {miles} miles
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-end gap-2">
            <button
              type="submit"
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              Apply
            </button>
            {searchParams.get("internshipAddress") && (
              <button
                type="button"
                onClick={clearInternshipFilter}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </form>

      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Filter listings
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">City</span>
            <input
              list="cities"
              type="text"
              defaultValue={searchParams.get("city") ?? ""}
              onChange={(e) => updateFilter("city", e.target.value)}
              placeholder="e.g. San Jose"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
            <datalist id="cities">
              {POPULAR_CITIES.map((city) => (
                <option key={city} value={city} />
              ))}
            </datalist>
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Max rent / month</span>
            <input
              type="number"
              min={0}
              step={100}
              defaultValue={searchParams.get("maxRent") ?? ""}
              onChange={(e) => updateFilter("maxRent", e.target.value)}
              placeholder="e.g. 1500"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Max roommates</span>
            <input
              type="number"
              min={1}
              max={10}
              defaultValue={searchParams.get("maxRoommates") ?? ""}
              onChange={(e) => updateFilter("maxRoommates", e.target.value)}
              placeholder="e.g. 3"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Available from</span>
            <input
              type="date"
              defaultValue={searchParams.get("availableFrom") ?? ""}
              onChange={(e) => updateFilter("availableFrom", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2 text-stone-700">
            <input
              type="checkbox"
              defaultChecked={searchParams.get("furnished") === "true"}
              onChange={(e) => updateFilter("furnished", e.target.checked ? "true" : "")}
              className="rounded border-stone-300 text-brand-600 focus:ring-brand-500"
            />
            Furnished only
          </label>
          <label className="flex items-center gap-2 text-stone-700">
            <input
              type="checkbox"
              defaultChecked={searchParams.get("privateRoom") === "true"}
              onChange={(e) => updateFilter("privateRoom", e.target.checked ? "true" : "")}
              className="rounded border-stone-300 text-brand-600 focus:ring-brand-500"
            />
            Private room only
          </label>
        </div>
      </section>
    </section>
  );
}
