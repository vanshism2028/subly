import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <div className="min-h-full bg-brand-50">
      <Header />
      <main className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-stone-900">Listing not found</h1>
        <p className="mt-2 text-stone-600">
          This sublease may have been removed or the link is incorrect.
        </p>
        <Link
          href="/browse"
          className="mt-6 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Browse all listings
        </Link>
      </main>
    </div>
  );
}
