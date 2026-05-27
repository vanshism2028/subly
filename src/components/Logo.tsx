import { TAGLINE_SHORT } from "@/lib/constants";

export function LogoIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="white" stroke="#527899" strokeWidth="2" />
      <path
        d="M26 14 C26 11 23.5 9 20 9 C16 9 13.5 11.5 14 15 C14.5 18.5 20 18 20 21 C20 23.5 17.5 25 14.5 25"
        stroke="#527899"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="11" y="28" width="18" height="3" rx="1.5" fill="#B4C8E0" />
    </svg>
  );
}

export function Logo({ showTagline = false }: { showTagline?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <LogoIcon />
      <div>
        <p className="text-lg font-semibold tracking-tight text-stone-900 group-hover:text-brand-600">
          Subly
        </p>
        {showTagline && (
          <p className="text-xs text-stone-500">{TAGLINE_SHORT}</p>
        )}
      </div>
    </div>
  );
}
