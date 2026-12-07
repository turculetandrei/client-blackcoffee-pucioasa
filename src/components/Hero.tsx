"use client";

import HeroStage from "./HeroStage";
import { useOpenState } from "./useOpenState";
import { CAFE } from "@/lib/data";

function OpenNow() {
  const live = useOpenState();
  return (
    <span className="flex items-center gap-2" aria-live="polite">
      <span className="lamp" data-on={live ? String(live.state.open) : undefined} />
      {live
        ? live.state.open
          ? `Deschis acum · până la ${live.state.closesAt}`
          : `Închis acum · deschidem ${live.state.opensToday ? "azi" : "mâine"} la ${live.state.opensAt}`
        : "Deschis zilnic"}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="acasa" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-coal">
      {/* phones: scene on top, copy below. Wider: scene fills the hero, copy sits on the left */}
      <div className="relative h-[54svh] shrink-0 md:absolute md:inset-0 md:h-auto">
        <HeroStage />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-coal to-transparent md:hidden" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden md:block md:bg-[linear-gradient(to_right,rgba(43,40,38,0.9)_0%,rgba(43,40,38,0.45)_36%,transparent_56%)]"
      />

      {/* handwritten note pointing at the cup, like a barista's scribble */}
      <div aria-hidden className="pointer-events-none absolute left-[43%] top-[67%] z-10 hidden w-52 rotate-[-5deg] lg:block">
        <p className="hand text-2xl leading-tight text-gold-soft">floare de caramel, făcută pe loc</p>
        <svg viewBox="0 0 120 60" className="-mt-1 ml-24 h-12 w-24 text-gold-soft" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M10 10 C30 40 70 46 108 30" />
          <path d="M96 22 L108 30 L96 40" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto -mt-4 w-full max-w-[1440px] px-4 pb-10 sm:px-8 md:mt-auto lg:px-14 lg:pb-12">
        <p className="rise hand text-2xl text-gold-soft">Bulevardul Gării 3, Pucioasa</p>
        <h1 className="rise cond mt-2 text-[clamp(4rem,11.5vw,10.5rem)] [animation-delay:80ms]">
          In coffee
          <br />
          <span className="text-gold-soft">we trust.</span>
        </h1>
        <p className="rise mt-6 max-w-[30rem] text-[17px] leading-relaxed text-cream/85 [animation-delay:160ms]">
          Cafenea mică în Pucioasa, cu boabe etiopiene, ceașca neagră cu BC în relief și un frappé cu caramel pe care îl
          recomandă clienții. Stai la noi sau iei la pachet.
        </p>

        <div className="rise mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t border-cream/15 pt-6 [animation-delay:240ms]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cream/70">Sună sau treci pe la noi</p>
            <a href={CAFE.phoneHref} className="cond mt-2 block text-[clamp(3rem,7.6vw,6.4rem)] text-gold-soft hover:text-gold">
              {CAFE.phoneLocal}
            </a>
          </div>
          <div className="space-y-1.5 text-sm text-cream/85">
            <OpenNow />
            <p>
              <strong className="text-cream">{CAFE.googleRating}</strong> din 5 pe Google, din {CAFE.googleCount} de păreri
            </p>
            <p>L–V 08–22 · S–D 09–23</p>
          </div>
        </div>
      </div>
    </section>
  );
}
