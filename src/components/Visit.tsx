"use client";

import Image from "next/image";
import { useState } from "react";
import { CAFE, DAY_NAMES, HOURS } from "@/lib/data";
import { fmt } from "@/lib/hours";
import { useOpenState } from "./useOpenState";

const ORDER = [1, 2, 3, 4, 5, 6, 0]; // Monday first

export default function Visit() {
  const live = useOpenState();
  // Google Maps pulls ~250 KB of script; it only loads when someone asks for it.
  const [showMap, setShowMap] = useState(false);

  return (
    <section id="vino" className="cv-auto relative bg-gold px-4 py-24 text-ink sm:px-8 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="cond text-[clamp(3.6rem,10vw,9rem)]">
          Treci pe la noi
          <br />
          <span className="text-ember">sau sună.</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Telefon</p>
            <a href={CAFE.phoneHref} className="cond mt-2 block text-[clamp(3rem,6vw,4.8rem)] hover:underline">
              {CAFE.phoneLocal}
            </a>
            <p className="mt-3 max-w-[22rem] text-[15px] leading-relaxed text-ink/80">
              Sună dacă vrei să știi dacă e loc pe terasă sau să-ți pregătim ceva la pachet. Livrare nu facem.
            </p>
            <a
              href={CAFE.whatsappHref}
              target="_blank"
              rel="noopener"
              className="mt-5 inline-block rounded-full border-2 border-ink px-5 py-2.5 text-sm font-bold hover:bg-ink hover:text-gold"
            >
              Scrie-ne pe WhatsApp
            </a>
          </div>

          <div className="lg:col-span-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ink/70" aria-live="polite">
              Program
              {live && (
                <span className="flex items-center gap-2 normal-case tracking-normal text-ink">
                  · <span className="lamp" data-on={String(live.state.open)} />
                  {live.state.open ? `deschis acum, până la ${live.state.closesAt}` : `închis acum, deschidem la ${live.state.opensAt}`}
                </span>
              )}
            </p>
            <table className="mt-3 w-full text-[15px]">
              <caption className="sr-only">Program de funcționare</caption>
              <tbody>
                {ORDER.map((d) => {
                  const today = live?.day === d;
                  return (
                    <tr key={d} className={`border-b border-ink/20 ${today ? "font-extrabold" : ""}`}>
                      <th scope="row" className="py-2 text-left font-[inherit]">
                        {DAY_NAMES[d]}
                        {today && <span className="hand ml-2 text-lg text-ember">azi</span>}
                      </th>
                      <td className="py-2 text-right tabular-nums">
                        {fmt(HOURS[d][0])} – {fmt(HOURS[d][1])}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Adresa</p>
            <p className="cond mt-2 text-[2.6rem]">{CAFE.street}</p>
            <p className="text-[15px] text-ink/80">{CAFE.city}</p>
            <p className="hand mt-2 text-xl text-ember">pe bulevardul care duce la gară</p>
            <a
              href={CAFE.directionsUrl}
              target="_blank"
              rel="noopener"
              className="mt-5 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-gold hover:bg-coal"
            >
              Arată-mi drumul
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <figure className="polaroid mx-auto w-full max-w-[460px] -rotate-2 lg:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden bg-coal">
              <Image src="/photos/terrace.webp" alt="Terasa cafenelei, cu mese rotunde de sticlă, sub castan" fill sizes="460px" className="object-cover" />
            </div>
            <figcaption className="hand mt-3 text-center text-xl text-ink/80">terasa, sub castan</figcaption>
          </figure>
          <div className="relative min-h-[380px] overflow-hidden rounded-[6px] bg-ink lg:col-span-8">
            {showMap ? (
              <iframe
                title="Harta: BlackCoffee Pucioasa, Bulevardul Gării 3"
                src={CAFE.mapEmbed}
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <MapSketch onOpen={() => setShowMap(true)} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Schematic of the street: Bulevardul Gării, from the station to our door. */
function MapSketch({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 600 480" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden>
        <path d="M70 -10 L190 490" stroke="rgba(243,236,224,0.16)" strokeWidth="16" strokeDasharray="2 9" fill="none" />
        <path d="M64 -10 L184 490 M76 -10 L196 490" stroke="rgba(243,236,224,0.22)" strokeWidth="1.5" fill="none" />
        <path d="M430 -10 L520 490" stroke="rgba(243,236,224,0.14)" strokeWidth="18" fill="none" />
        <text x="500" y="420" transform="rotate(80 500 420)" fill="rgba(243,236,224,0.55)" fontSize="13" fontWeight="700" letterSpacing="3">
          STR. REPUBLICII
        </text>
        <path d="M140 262 L455 186" stroke="rgba(243,236,224,0.14)" strokeWidth="18" fill="none" />
        <path d="M140 262 L360 209" stroke="#e2ae3a" strokeWidth="3" strokeDasharray="7 8" fill="none" />
        <text x="200" y="232" transform="rotate(-13.6 200 232)" fill="rgba(243,236,224,0.8)" fontSize="14" fontWeight="700" letterSpacing="3">
          BULEVARDUL GĂRII
        </text>
        <rect x="118" y="250" width="26" height="26" rx="3" fill="#2b2826" stroke="rgba(243,236,224,0.6)" strokeWidth="2" />
        <text x="131" y="268" textAnchor="middle" fill="#f3ece0" fontSize="13" fontWeight="800">
          G
        </text>
        <text x="112" y="304" textAnchor="end" fill="rgba(243,236,224,0.6)" fontSize="13" fontWeight="700" letterSpacing="3">
          GARA
        </text>
        <circle cx="360" cy="209" r="30" fill="rgba(226,174,58,0.22)" />
        <circle cx="360" cy="209" r="10" fill="#e2ae3a" />
        <text x="360" y="160" textAnchor="middle" fill="#f2c95e" className="hand" fontSize="34">
          aici!
        </text>
      </svg>
      <p className="absolute left-4 top-4 text-[10px] font-bold uppercase tracking-[0.3em] text-cream/60">Schiță, nu la scară</p>
      <button
        type="button"
        onClick={onOpen}
        className="absolute bottom-4 left-4 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink hover:bg-gold-soft"
      >
        Încarcă harta Google
      </button>
    </div>
  );
}
