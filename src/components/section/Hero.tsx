"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowDownRight, Compass, ShieldCheck, Waves } from "lucide-react";
import { SHOP_CONFIG } from "@/data/catalog";
import { MOTION_SPRINGS } from "@/lib/motion.tokens";
import { sound } from "@/lib/sound";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)] pb-16 pt-12 sm:pb-24 sm:pt-20">
      {/* Subtle ambient coastal gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-96 opacity-45"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, color-mix(in srgb, var(--ocean) 14%, transparent), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Live Tide / Boat Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={MOTION_SPRINGS.ui}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--seafoam-border)] bg-[var(--seafoam-soft)] px-3.5 py-1.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--availability)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--availability)]" />
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--seafoam)]">
            Boats Docked · 6:15 AM Haul Live
          </span>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...MOTION_SPRINGS.ui, delay: 0.05 }}
              className="text-4xl font-bold tracking-tight text-[var(--ink)] sm:text-6xl lg:text-[64px] lg:leading-[1.03]"
            >
              Day-boat catch,{" "}
              <span className="font-serif font-normal italic text-[var(--ocean)]">
                hand-cut
              </span>{" "}
              on crushed ice.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...MOTION_SPRINGS.ui, delay: 0.1 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg"
            >
              Zero cold-storage leftovers. We source wild coastal fish directly
              from small hook-and-line boats at {SHOP_CONFIG.portLocation},
              chill in 0°C ice-slurry within 12 minutes, and cut to your exact
              recipe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...MOTION_SPRINGS.ui, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#catch"
                onClick={() => sound.click()}
                className="tactile-press inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--paper)]"
              >
                Explore Today&apos;s Catch
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#footer-section"
                onClick={() => sound.click()}
                className="tactile-press inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--line-strong)]"
              >
                <Waves className="h-4 w-4 text-[var(--ocean)]" />
                Visit the Harbor Pier
              </a>
            </motion.div>
          </div>

          {/* Right-side Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...MOTION_SPRINGS.ui, delay: 0.18 }}
            className="grid grid-cols-2 gap-3 lg:col-span-4"
          >
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
              <Compass className="mb-2 h-4 w-4 text-[var(--ocean)]" />
              <div className="tabular-nums font-mono text-xl font-semibold text-[var(--ink)]">
                0°C – 2°C
              </div>
              <div className="mt-0.5 text-xs text-[var(--muted)]">
                Flake-ice slurry chain
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
              <ShieldCheck className="mb-2 h-4 w-4 text-[var(--seafoam)]" />
              <div className="tabular-nums font-mono text-xl font-semibold text-[var(--ink)]">
                0%
              </div>
              <div className="mt-0.5 text-xs text-[var(--muted)]">
                Ammonia or formalin
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
