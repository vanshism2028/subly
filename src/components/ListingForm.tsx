"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AMENITY_OPTIONS } from "@/lib/constants";
import type { CreateListingInput } from "@/lib/types";

const initialForm: CreateListingInput = {
  title: "",
  description: "",
  apartmentName: "",
  city: "",
  state: "CA",
  address: "",
  coverImageUrl: "",
  monthlyRent: 0,
  totalRoommates: 2,
  availableFrom: "",
  availableTo: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  furnished: false,
  privateRoom: true,
  amenities: [],
};

export function ListingForm() {
  const router = useRouter();
  const [form, setForm] = useState<CreateListingInput>(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField<K extends keyof CreateListingInput>(
    key: K,
    value: CreateListingInput[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleAmenity(amenity: string) {
    setForm((current) => ({
      ...current,
      amenities: current.amenities.includes(amenity)
        ? current.amenities.filter((item) => item !== amenity)
        : [...current.amenities, amenity],
    }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }

      router.push(`/listings/${data.id}`);
      router.refresh();
    } catch {
      setError("Unable to submit listing. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-stone-900">Apartment details</h2>
        <p className="mt-1 text-sm text-stone-500">
          List your sublease at an established apartment complex so renters know exactly
          where they&apos;re moving.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-stone-700">Listing title</span>
            <input
              required
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Private room at The Verdant, May–August"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-stone-700">Apartment name</span>
            <input
              required
              value={form.apartmentName}
              onChange={(e) => updateField("apartmentName", e.target.value)}
              placeholder="e.g. The Verdant, Park Place Apartments"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">City</span>
            <input
              required
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              placeholder="San Jose"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">State</span>
            <input
              required
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-stone-700">
              Address (optional)
            </span>
            <input
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="Street address for serious inquiries"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-stone-700">
              Cover image URL (optional)
            </span>
            <input
              type="url"
              value={form.coverImageUrl}
              onChange={(e) => updateField("coverImageUrl", e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-stone-700">Description</span>
            <textarea
              required
              rows={5}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Describe the room, building amenities, neighborhood, and who you'd be living with..."
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-stone-900">Lease terms</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Monthly rent ($)</span>
            <input
              required
              type="number"
              min={1}
              value={form.monthlyRent || ""}
              onChange={(e) => updateField("monthlyRent", Number(e.target.value))}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">
              Total roommates (including you)
            </span>
            <input
              required
              type="number"
              min={1}
              max={10}
              value={form.totalRoommates}
              onChange={(e) => updateField("totalRoommates", Number(e.target.value))}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Available from</span>
            <input
              required
              type="date"
              value={form.availableFrom}
              onChange={(e) => updateField("availableFrom", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Available to</span>
            <input
              required
              type="date"
              value={form.availableTo}
              onChange={(e) => updateField("availableTo", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2 text-stone-700">
            <input
              type="checkbox"
              checked={form.furnished}
              onChange={(e) => updateField("furnished", e.target.checked)}
              className="rounded border-stone-300 text-brand-600 focus:ring-brand-500"
            />
            Furnished
          </label>
          <label className="flex items-center gap-2 text-stone-700">
            <input
              type="checkbox"
              checked={form.privateRoom}
              onChange={(e) => updateField("privateRoom", e.target.checked)}
              className="rounded border-stone-300 text-brand-600 focus:ring-brand-500"
            />
            Private room
          </label>
        </div>

        <div className="mt-5">
          <p className="text-sm font-medium text-stone-700">Amenities</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {AMENITY_OPTIONS.map((amenity) => {
              const selected = form.amenities.includes(amenity);
              return (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`rounded-full border px-3 py-1.5 text-sm transition ${
                    selected
                      ? "border-brand-600 bg-brand-50 text-brand-800"
                      : "border-stone-300 bg-white text-stone-600 hover:border-stone-400"
                  }`}
                >
                  {amenity}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-stone-900">Contact info</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Your name</span>
            <input
              required
              value={form.contactName}
              onChange={(e) => updateField("contactName", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Email</span>
            <input
              required
              type="email"
              value={form.contactEmail}
              onChange={(e) => updateField("contactEmail", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <label className="block text-sm sm:col-span-2">
            <span className="mb-1 block font-medium text-stone-700">
              Phone (optional)
            </span>
            <input
              type="tel"
              value={form.contactPhone}
              onChange={(e) => updateField("contactPhone", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </label>
        </div>
      </section>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {isSubmitting ? "Posting..." : "Post sublease"}
      </button>
    </form>
  );
}
