import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { Logo } from "@/components/Logo";
import { LogoutButton } from "@/components/LogoutButton";

export async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="border-b border-stone-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="group">
          <Logo showTagline />
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/browse"
            className="rounded-lg px-2 py-2 text-sm font-medium text-stone-600 hover:bg-brand-50 hover:text-brand-800 sm:px-3"
          >
            <span className="sm:hidden">Browse</span>
            <span className="hidden sm:inline">Browse listings</span>
          </Link>
          <Link
            href="/listings/new"
            className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700 sm:px-4"
          >
            <span className="sm:hidden">Post</span>
            <span className="hidden sm:inline">Post sublease</span>
          </Link>
          <Link
            href="/saved"
            className="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-brand-50 hover:text-brand-800"
          >
            Saved
          </Link>
          {user ? (
            <>
              <span className="hidden text-sm text-stone-500 md:inline">
                {user.name}
              </span>
              <LogoutButton />
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg border border-brand-200 bg-white px-4 py-2 text-sm font-medium text-brand-800 hover:bg-brand-50"
            >
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
