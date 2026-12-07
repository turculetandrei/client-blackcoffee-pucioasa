"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY } from "@/lib/data";

/**
 * A carousel you move yourself: swipe on a phone, drag with the mouse, or use the
 * arrows / keyboard. Native scroll-snap underneath, so it's smooth and accessible.
 */
export default function Gallery() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const total = GALLERY.length;

  const step = useCallback(() => {
    const el = track.current;
    const first = el?.querySelector("li");
    if (!el || !first) return 1;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0");
    return first.getBoundingClientRect().width + gap;
  }, []);

  // keep the counter in sync with wherever the track is
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setIndex(Math.round(el.scrollLeft / step())));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [step]);

  // mouse drag (touch already scrolls natively)
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let startX = 0;
    let startLeft = 0;
    let dragging = false;
    let moved = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.style.scrollSnapType = "none";
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "";
      // land on the nearest photo, then let snapping take over again
      const target = Math.round(el.scrollLeft / step()) * step();
      el.scrollTo({ left: target, behavior: "smooth" });
      window.setTimeout(() => (el.style.scrollSnapType = ""), 400);
    };
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("click", click, true);
    };
  }, [step]);

  const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

  return (
    <section id="atmosfera" aria-roledescription="carusel" aria-label="Poze din cafenea" className="cv-auto relative bg-coal py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 sm:px-8 md:grid-cols-12 lg:px-14">
        <div className="md:col-span-7">
          <p className="hand text-2xl text-gold-soft">trage, glisează sau apasă săgețile</p>
          <h2 className="cond mt-2 text-[clamp(3.4rem,8vw,7.4rem)]">
            Cum arată
            <br />
            <span className="text-gold-soft">la noi</span>
          </h2>
        </div>
        <div className="flex items-end justify-between gap-6 md:col-span-5 md:justify-end">
          <p className="cond text-4xl tabular-nums text-cream" aria-live="polite">
            {String(Math.min(index + 1, total)).padStart(2, "0")}
            <span className="text-cream/40"> / {String(total).padStart(2, "0")}</span>
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Poza anterioară"
              className="grid h-14 w-14 place-items-center rounded-full bg-gold text-ink transition-colors hover:bg-gold-soft disabled:opacity-30"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={index >= total - 1}
              aria-label="Poza următoare"
              className="grid h-14 w-14 place-items-center rounded-full bg-gold text-ink transition-colors hover:bg-gold-soft disabled:opacity-30"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        aria-label="Poze. Trage, glisează sau folosește săgețile."
        className="no-scrollbar mt-10 flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-4 px-4 py-8 outline-none select-none sm:gap-6 sm:scroll-px-8 sm:px-8 lg:scroll-px-14 lg:px-14"
      >
        {GALLERY.map((p, i) => (
          <li key={p.src} className={`w-[74vw] shrink-0 snap-start sm:w-[40vw] lg:w-[26vw] ${["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"][i % 4]}`} aria-label={`${i + 1} din ${total}`}>
            <figure className="polaroid">
              <div className="relative aspect-[4/5] overflow-hidden bg-coal">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 74vw, (max-width: 1024px) 40vw, 26vw"
                  className="pointer-events-none object-cover"
                />
              </div>
              <figcaption className="hand mt-3 text-center text-xl text-ink/80">{p.caption.replace(/\.$/, "").toLowerCase()}</figcaption>
            </figure>
          </li>
        ))}
        <li aria-hidden className="w-px shrink-0" />
      </ul>
    </section>
  );
}
