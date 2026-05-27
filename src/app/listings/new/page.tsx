import Link from "next/link";
import { Header } from "@/components/Header";
import { ListingForm } from "@/components/ListingForm";

export default function NewListingPage() {
  return (
    <div className="min-h-full bg-brand-50">
      <Header />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Link
          href="/browse"
          className="text-sm font-medium text-brand-700 hover:text-brand-800"
        >
          ← Back to browse
        </Link>
        <div className="mb-8 mt-4">
          <p className="text-sm font-medium uppercase tracking-wide text-brand-700">
            List your place
          </p>
          <h1 className="mt-2 text-3xl font-bold text-stone-900">Post a sublease on Subly</h1>
          <p className="mt-3 text-stone-600">
            Going home for the summer or on an internship elsewhere? Share your apartment
            sublease so someone else can find housing at a place they already trust.
          </p>
        </div>

        <ListingForm />
      </main>
    </div>
  );
}
