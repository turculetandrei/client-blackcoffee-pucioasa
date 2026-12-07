import { CAFE } from "@/lib/data";

const LINKS = [
  ["#se-bea", "Ce se bea"],
  ["#meniu", "Meniu"],
  ["#atmosfera", "Poze"],
  ["#pareri", "Păreri"],
  ["#vino", "Vino"],
] as const;

/** Monogram placeholder until the owners send the vector logo. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-block font-logo leading-none ${className}`} aria-hidden>
      BC
      <svg viewBox="0 0 40 40" className="absolute -right-[18%] -top-[12%] h-[124%] w-auto" fill="none">
        <path d="M30 4 C22 14 18 24 12 37" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      </svg>
    </span>
  );
}

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-5 sm:px-8 lg:px-14">
        <a href="#acasa" className="flex items-center gap-3 text-cream">
          <span className="sr-only">BlackCoffee Pucioasa</span>
          <Mark className="text-[2rem]" />
          <span className="flex flex-col leading-none" aria-hidden>
            <span className="text-sm font-extrabold tracking-tight">BlackCoffee</span>
            <span className="hand text-sm text-gold-soft">cafenea · Pucioasa</span>
          </span>
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-8 text-sm font-semibold text-cream/85">
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-gold-soft">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={CAFE.phoneHref}
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-gold-soft"
        >
          Sună acum
        </a>
      </div>
    </header>
  );
}
