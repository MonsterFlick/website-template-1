"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Anchor, MessageCircle, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useHarborTheme } from "@/components/Providers";
import { Footer } from "@/components/section/Footer";
import { SHOP_CONFIG } from "@/data/catalog";
import { MOTION_SPRINGS } from "@/lib/motion.tokens";
import { sound } from "@/lib/sound";

export default function HomePage() {
  const { theme, toggleTheme } = useHarborTheme();
  const [muted, setMuted] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Minimal Top Bar */}
      <header className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-5">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--ink)]"
        >
          <Anchor className="h-4 w-4 text-[var(--availability)]" />
          <span>{SHOP_CONFIG.brandName}</span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted(sound.toggleMute())}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="tactile-press flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              sound.switchTheme();
              toggleTheme();
            }}
            aria-label={
              theme === "light" ? "Switch to night mode" : "Switch to dawn mode"
            }
            className="tactile-press flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
          >
            {theme === "light" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            )}
          </button>
        </div>
      </header>

      {/* Single-Page Landing Hero */}
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 pb-12 pt-14 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={MOTION_SPRINGS.ui}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--muted)]"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--availability)]" />
          Morning Catch Live · {SHOP_CONFIG.portLocation}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...MOTION_SPRINGS.ui, delay: 0.05 }}
          className="text-4xl font-bold tracking-tight text-[var(--ink)] sm:text-6xl sm:leading-[1.04]"
        >
          Day-boat coastal fish,{" "}
          <span className="font-serif font-normal italic">
            hand-cut
          </span>{" "}
          to order.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...MOTION_SPRINGS.ui, delay: 0.1 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
        >
          Wild-caught Pomfret, King Seer, Tiger Prawns, and Red Snapper landed
          at dawn, chilled in 0°C ice-slurry, and delivered straight to your
          kitchen.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...MOTION_SPRINGS.ui, delay: 0.15 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href={`https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              `Hello ${SHOP_CONFIG.brandName}, what's fresh on today's boat?`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.click()}
            className="tactile-press inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--paper)]"
          >
            <MessageCircle className="h-4 w-4" />
            Order Today&apos;s Catch
          </a>
        </motion.div>
      </main>

      {/* Exact Interactive Footer from asius09/portfolio */}
      <Footer />
    </div>
  );
}
