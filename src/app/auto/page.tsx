"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type Lenis from "lenis";
import HomePage from "@/app/page";
import { useAutoRecord, type AutoWaypoint } from "@/hooks/useAutoRecord";

export default function AutoRecordPage() {
  const lenisRef = useRef<Lenis | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      lenisRef.current = (window as unknown as { __LENIS__?: Lenis }).__LENIS__ ?? null;
      raf = requestAnimationFrame(sync);
    };
    sync();
    const timer = window.setTimeout(() => setMounted(true), 80);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, []);

  const waypoints = useMemo<AutoWaypoint[]>(() => {
    if (!mounted) return [];
    return [
      {
        target: () => {
          const el = document.getElementById("footer-section");
          return el ? el.getBoundingClientRect().top + window.scrollY : 0;
        },
        duration: 1.8,
        pauseMs: 1000,
      },
      {
        target: () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
        duration: 1.4,
        pauseMs: 1000,
      },
    ];
  }, [mounted]);

  useAutoRecord({
    enabled: mounted,
    lenisRef,
    waypoints,
  });

  return <HomePage />;
}
