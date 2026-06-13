"use client";

import { xpProgressInLevel } from "@/lib/utils";
import { motion } from "framer-motion";

interface XPProgressBarProps {
  totalXp: number;
  level: number;
}

export function XPProgressBar({ totalXp, level }: XPProgressBarProps) {
  const progress = xpProgressInLevel(totalXp);
  const nextLevelXp = level * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs font-semibold text-eco-navy/70 mb-1.5">
        <span>Level {level}</span>
        <span>
          {totalXp} / {nextLevelXp} XP
        </span>
      </div>
      <div className="h-4 rounded-full bg-eco-navy/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-eco-amber via-eco-mint to-eco-forest"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
