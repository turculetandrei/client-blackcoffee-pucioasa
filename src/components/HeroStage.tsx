"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCapability } from "@/lib/useCapability";

// three.js stays out of the main bundle; only capable devices ever download it.
const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

/**
 * Capable desktops get the live scene with its intro. Everyone else gets a still
 * rendered from the very same scene (public/hero/*.webp), so phones look as good.
 * `?still=1` renders the finished frame without UI, used to capture those stills.
 */
export default function HeroStage() {
  const cap = useCapability();
  const wrap = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the URL after mount
    setStill(new URLSearchParams(window.location.search).has("still"));
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const live = still || cap === "full";

  return (
    <div ref={wrap} className="absolute inset-0">
      {cap === "static" && !still && (
        <picture>
          <source media="(min-aspect-ratio: 1/1)" srcSet="/hero/still-wide.webp" />
          <img
            src="/hero/still-tall.webp"
            alt=""
            aria-hidden
            fetchPriority="high"
            className="hero-still absolute inset-0 h-full w-full object-cover object-[50%_28%]"
          />
        </picture>
      )}
      {live && (
        // the canvas clears to the same charcoal as the section, so no fade is needed:
        // the intro (rays fanning out) is the entrance
        <div className="absolute inset-0" data-ready={ready || undefined}>
          <HeroScene active={active} onReady={onReady} still={still} />
        </div>
      )}
    </div>
  );
}
