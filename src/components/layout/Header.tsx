"use client";

import { useProgressStore } from "@/stores/useProgressStore";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function Header() {
  const player = useProgressStore((s) => s.player);

  return (
    <header className="relative z-20 sticky top-0 bg-white/70 backdrop-blur-md border-b border-white/50">
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <span className="text-2xl" aria-hidden>
            🌿
          </span>
          <div>
            <p className="text-xs font-medium text-eco-navy/60 leading-none">
              Eco-Play Digital Lab
            </p>
            <h1 className="font-display font-bold text-eco-navy text-sm sm:text-base">
              AI Engineer HQ
            </h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 bg-eco-amber/20 rounded-2xl px-3 py-1.5"
        >
          <Sparkles className="w-4 h-4 text-eco-amber" />
          <span className="text-sm font-bold text-eco-navy">
            Lv.{player.level}
          </span>
        </motion.div>
      </div>
    </header>
  );
}
