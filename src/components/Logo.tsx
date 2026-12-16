import Link from "next/link";

export function PizzaMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M12 21 L4.5 5.5 Q12 3 19.5 5.5 Z"
        fill="#ffce4d"
        stroke="#1c1917"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 5.5 Q12 3 19.5 5.5"
        fill="none"
        stroke="#c23321"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="9" r="1.3" fill="#e8412e" />
      <circle cx="9.2" cy="13" r="1.3" fill="#e8412e" />
      <circle cx="14.6" cy="13.4" r="1.3" fill="#2f7d4f" />
      <circle cx="12" cy="16.4" r="1.1" fill="#e8412e" />
    </svg>
  );
}

export function Logo({
  className = "",
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 ${className}`}
      aria-label="Pizza City home"
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft transition group-hover:scale-105">
        <PizzaMark size={22} />
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight">
        Pizza<span className="text-brand">City</span>
      </span>
    </Link>
  );
}
