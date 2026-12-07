"use client";

import { useEffect, useState } from "react";
import { CAFE } from "@/lib/data";

/** Floating "Sună" button: appears once the hero (with its big phone number) is out of view. */
export default function CallPill() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("acasa");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.05 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={CAFE.phoneHref}
      aria-label={`Sună la BlackCoffee: ${CAFE.phoneLocal}`}
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-full bg-gold py-2.5 pl-3 pr-5 text-ink shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] ring-2 ring-night/80 transition-all duration-300 hover:bg-gold-soft sm:bottom-6 sm:right-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-gold" aria-hidden>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-extrabold">Sună acum</span>
        <span className="block text-xs font-semibold">{CAFE.phoneLocal}</span>
      </span>
    </a>
  );
}
