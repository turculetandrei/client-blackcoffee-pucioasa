import { CAFE } from "@/lib/data";
import { Mark } from "./Header";

export default function Footer() {
  return (
    <footer className="cv-auto relative overflow-hidden bg-night px-4 pt-16 sm:px-8 lg:px-14">
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-start justify-between gap-8 text-sm text-cream/70">
        <div className="flex items-center gap-4 text-cream">
          <Mark className="text-4xl" />
          <span className="text-cream/70">
            {CAFE.name}
            <br />
            {CAFE.street}, Pucioasa
            <br />
            <a href={CAFE.phoneHref} className="text-gold-soft hover:underline">
              {CAFE.phoneLocal}
            </a>
          </span>
        </div>
        <a href={CAFE.facebook} target="_blank" rel="noopener" className="hover:text-gold-soft">
          Facebook →
        </a>
        <p className="max-w-xs text-xs text-cream/60">
          Demo de prezentare. Pozele sunt publice, folosite temporar; textele <span className="ph">subliniate punctat</span> și
          prețurile se completează cu proprietarii.
        </p>
      </div>
      {/* the name, huge, fading into the floor */}
      <p aria-hidden className="cond pointer-events-none mt-10 select-none whitespace-nowrap text-center text-[19vw] leading-[0.8] text-cream/[0.07]">
        BlackCoffee
      </p>
    </footer>
  );
}
