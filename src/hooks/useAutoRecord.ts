'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

export interface AutoWaypoint {
  /** Return the target scroll Y in pixels */
  target: () => number;
  /** Scroll duration in seconds (default: 1.6) */
  duration?: number;
  /** Pause duration in ms after reaching this waypoint (default: 1000) */
  pauseMs?: number;
}

interface UseAutoRecordOptions {
  enabled: boolean;
  lenisRef: React.RefObject<Lenis | null>;
  waypoints: AutoWaypoint[];
  loaderSelectors?: string[];
  popupButtonTexts?: RegExp[];
  initialSettleMs?: number;
}

const DEFAULT_LOADER_SELECTORS = [
  '[data-preloader]',
  '[data-loading="true"]',
  '.preloader',
  '.loading-screen',
];

const DEFAULT_POPUP_TEXTS = [
  /^yes,?\s*continue$/i,
  /^continue$/i,
  /^accept(\s+all)?$/i,
  /^i\s*agree$/i,
  /^enter(\s+site)?$/i,
  /^got\s*it$/i,
  /^ok$/i,
];

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function isAutoRecordMode(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as { __AUTO_RECORD__?: boolean };
  if (w.__AUTO_RECORD__ === true) return true;
  if (/(?:^|\/)auto\/?$/.test(window.location.pathname)) return true;
  if (window.location.hash === '#/auto') return true;
  if (new URLSearchParams(window.location.search).has('auto')) return true;
  return false;
}

export function useAutoRecord({
  enabled,
  lenisRef,
  waypoints,
  loaderSelectors = DEFAULT_LOADER_SELECTORS,
  popupButtonTexts = DEFAULT_POPUP_TEXTS,
  initialSettleMs = 800,
}: UseAutoRecordOptions) {
  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let paused = false;
    let runToken = 0;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const start = performance.now();
        const tick = () => {
          if (cancelled) return resolve();
          if (!paused && performance.now() - start >= ms) return resolve();
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });

    const waitWhilePaused = () =>
      new Promise<void>((resolve) => {
        const tick = () => {
          if (cancelled || !paused) return resolve();
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });

    const waitForReady = async () => {
      if ('fonts' in document) {
        await document.fonts.ready;
      }

      const maxWaitMs = 12000;
      const start = performance.now();

      while (!cancelled && performance.now() - start < maxWaitMs) {
        const activeLoader = loaderSelectors.some((sel) => {
          const el = document.querySelector<HTMLElement>(sel);
          if (!el) return false;
          const style = window.getComputedStyle(el);
          return (
            style.display !== 'none' &&
            style.visibility !== 'hidden' &&
            parseFloat(style.opacity || '1') > 0.05
          );
        });

        if (!activeLoader) break;
        await sleep(150);
      }

      await sleep(initialSettleMs);
    };

    const dismissPopups = async () => {
      const candidates = Array.from(
        document.querySelectorAll<HTMLElement>('button, [role="button"], a'),
      );

      for (const el of candidates) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        const label = (el.innerText || el.getAttribute('aria-label') || '').trim();
        if (popupButtonTexts.some((pattern) => pattern.test(label))) {
          el.click();
          await sleep(450);
        }
      }
    };

    const scrollStep = async (target: number, durationSec: number, token: number) => {
      if (cancelled || token !== runToken) return;
      await waitWhilePaused();
      if (cancelled || token !== runToken) return;

      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          duration: durationSec,
          easing: easeInOutCubic,
          lock: false,
        });
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' });
      }
      await sleep(durationSec * 1000);
    };

    const runSequence = async (token: number) => {
      await waitForReady();
      if (cancelled || token !== runToken) return;

      await dismissPopups();
      if (cancelled || token !== runToken) return;

      for (const wp of waypoints) {
        if (cancelled || token !== runToken) return;
        await scrollStep(wp.target(), wp.duration ?? 1.6, token);
        if (cancelled || token !== runToken) return;
        await sleep(wp.pauseMs ?? 1000);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        paused = !paused;
      } else if (e.key === 'r' || e.key === 'R') {
        paused = false;
        runToken += 1;
        lenisRef.current?.scrollTo(0, { immediate: true });
        void runSequence(runToken);
      }
    };

    const stopOnUserScroll = () => {
      cancelled = true;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', stopOnUserScroll, { passive: true, once: true });
    window.addEventListener('touchstart', stopOnUserScroll, { passive: true, once: true });

    void runSequence(runToken);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', stopOnUserScroll);
      window.removeEventListener('touchstart', stopOnUserScroll);
    };
  }, [enabled, lenisRef, waypoints, loaderSelectors, popupButtonTexts, initialSettleMs]);
}
