import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/");
  }

  return (
    <div className="flex min-h-full flex-col bg-brand-50">
      <div className="px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-sm font-medium text-brand-700 hover:text-brand-800"
        >
          ← Back to Subly
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 py-8">
        <AuthForm />
      </div>
    </div>
  );
}
