"use client";

import { useEffect, useState } from "react";
import { nowInPucioasa, openState, type OpenState } from "@/lib/hours";

type Live = { state: OpenState; day: number; minutes: number; clock: string };

/** Re-evaluated every 20 s; null until mounted so SSR and client never disagree. */
export function useOpenState(): Live | null {
  const [live, setLive] = useState<Live | null>(null);
  useEffect(() => {
    const read = () => {
      const n = nowInPucioasa();
      setLive({ state: openState(), day: n.day, minutes: n.minutes, clock: `${n.hh}:${n.mm}` });
    };
    read();
    const id = window.setInterval(read, 20_000);
    return () => clearInterval(id);
  }, []);
  return live;
}
