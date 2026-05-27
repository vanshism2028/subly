import Link from "next/link";
import { notFound } from "next/navigation";
import { BookmarkButton } from "@/components/BookmarkButton";
import { Header } from "@/components/Header";
import { ListingCover } from "@/components/ListingCover";
import { getListingById } from "@/lib/listings";

type PageProps = {
  params: Promise<{ id: string }>;
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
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

export default async function ListingDetailPage({ params }: PageProps) {
  const { id } = await params;
  const listing = await getListingById(id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="min-h-full bg-brand-50">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <Link
          href="/browse"
          className="text-sm font-medium text-brand-700 hover:text-brand-800"
        >
          ← Back to browse
        </Link>

        <article className="mt-4 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="relative">
            <ListingCover
              src={listing.coverImageUrl}
              alt={listing.title}
              className="h-64 w-full object-cover sm:h-80"
              priority
            />
            <BookmarkButton
              listingId={listing.id}
              className="absolute right-4 top-4"
            />
          </div>

          <div className="border-b border-stone-100 bg-brand-100 px-6 py-8">
            <p className="text-sm font-medium uppercase tracking-wide text-brand-700">
              {listing.apartmentName}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-stone-900">{listing.title}</h1>
            <p className="mt-2 text-stone-600">
              {listing.city}, {listing.state}
              {listing.address ? ` · ${listing.address}` : ""}
            </p>
            <p className="mt-4 text-3xl font-bold text-stone-900">
              {formatCurrency(listing.monthlyRent)}
              <span className="text-base font-normal text-stone-500"> / month</span>
            </p>
          </div>

          <div className="grid gap-8 px-6 py-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-stone-900">About this sublease</h2>
              <p className="mt-3 whitespace-pre-wrap text-stone-600">{listing.description}</p>

              {listing.amenities.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                    Amenities
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {listing.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-700"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-6">
              <div className="rounded-xl border border-stone-200 bg-white p-5">
                <h3 className="font-semibold text-stone-900">Details</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-stone-500">Available</dt>
                    <dd className="font-medium text-stone-900">
                      {formatDate(listing.availableFrom)} – {formatDate(listing.availableTo)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-stone-500">Roommates</dt>
                    <dd className="font-medium text-stone-900">
                      {listing.totalRoommates} total
                    </dd>
                  </div>
                  <div>
                    <dt className="text-stone-500">Room type</dt>
                    <dd className="font-medium text-stone-900">
                      {listing.privateRoom ? "Private room" : "Shared room"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-stone-500">Furnished</dt>
                    <dd className="font-medium text-stone-900">
                      {listing.furnished ? "Yes" : "No"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-brand-200 bg-brand-50 p-5">
                <h3 className="font-semibold text-stone-900">Contact sublessor</h3>
                <p className="mt-2 text-sm text-stone-600">
                  Reach out to {listing.contactName} to schedule a tour or ask questions.
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <a
                    href={`mailto:${listing.contactEmail}`}
                    className="block font-medium text-brand-800 hover:underline"
                  >
                    {listing.contactEmail}
                  </a>
                  {listing.contactPhone && (
                    <a
                      href={`tel:${listing.contactPhone}`}
                      className="block font-medium text-brand-800 hover:underline"
                    >
                      {listing.contactPhone}
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>
    </div>
  );
}
