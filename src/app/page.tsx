import Link from "next/link";
import { Header } from "@/components/Header";
import { TAGLINE } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="min-h-full bg-brand-50">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="text-center">
          <p className="text-sm font-medium tracking-wide text-brand-600">{TAGLINE}</p>
          <h1 className="mt-3 text-3xl font-bold text-stone-900 sm:text-4xl">
            Short-term subleases at established apartments
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-stone-600">
            Whether you&apos;re searching for summer housing or subletting your place
            while you&apos;re away, Subly connects you to real apartments with the
            filters that matter.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          <Link
            href="/browse"
            className="group rounded-2xl border border-stone-200 bg-white p-8 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3-3" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-stone-900 group-hover:text-brand-800">
              Browse listings
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Search by city, budget, roommates, and distance from your internship.
            </p>
          </Link>

          <Link
            href="/listings/new"
            className="group rounded-2xl border border-stone-200 bg-white p-8 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-stone-900 group-hover:text-brand-800">
              Post your sublease
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              List your apartment so someone else can take over your lease for the season.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
