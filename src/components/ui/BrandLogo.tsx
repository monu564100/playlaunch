import Link from "next/link";

export function BrandLogo({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="PlayLaunch home"
      className={`inline-flex items-center gap-2.5 focus-visible:rounded-xl ${className}`}
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C07F] via-[#2F6BFF] to-[#7C5CFF] shadow-sm">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          {/* Play-triangle + upward rocket nose motif */}
          <path
            d="M6.5 5.6C6.5 4.85 7.33 4.4 7.97 4.79L18.4 11.19C19.01 11.56 19.01 12.44 18.4 12.81L7.97 19.21C7.33 19.6 6.5 19.15 6.5 18.4V5.6Z"
            fill="#FFFFFF"
          />
          <path
            d="M15.2 4.8L20.1 3.4L18.7 8.3L16.8 6.4L15.2 4.8Z"
            fill="#D1FAE5"
          />
        </svg>
      </span>
      {!compact && (
        <span className="font-heading text-lg font-bold tracking-tight text-[#0B1220]">
          Play<span className="text-[#1D56E0]">Launch</span>
        </span>
      )}
    </Link>
  );
}
