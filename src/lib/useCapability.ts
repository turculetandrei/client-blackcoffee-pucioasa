"use client";

import { useEffect, useState } from "react";

export type Capability = "pending" | "full" | "static";

type NavigatorExtra = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/**
 * Decides whether the device gets the WebGL cup or the static fallback.
 * Static on: reduced motion, phones/small screens, low core count or memory, data saver.
 */
export function useCapability(): Capability {
  const [cap, setCap] = useState<Capability>("pending");

  useEffect(() => {
    const nav = navigator as NavigatorExtra;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const coarseOnly = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const weakCpu = (nav.hardwareConcurrency ?? 8) < 4;
    const weakMem = (nav.deviceMemory ?? 8) < 4;
    const saveData = nav.connection?.saveData === true;
    const cheapNo = reduced || small || coarseOnly || weakCpu || weakMem || saveData;
    // Only probe WebGL when everything else says yes: creating a context is not free.
    let webgl = false;
    if (!cheapNo) {
      try {
        webgl = !!document.createElement("canvas").getContext("webgl2");
      } catch {}
    }
    const isStatic = cheapNo || !webgl;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only probe, must run after mount
    setCap(isStatic ? "static" : "full");
  }, []);

  return cap;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with media query after mount
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}
