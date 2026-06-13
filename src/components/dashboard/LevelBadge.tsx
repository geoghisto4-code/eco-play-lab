"use client";

import { motion } from "framer-motion";

interface LevelBadgeProps {
  avatarEmoji: string;
  displayName: string;
  level: number;
  streakDays: number;
}

export function LevelBadge({
  avatarEmoji,
  displayName,
  level,
  streakDays,
}: LevelBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-4"
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-eco-violet/30 to-eco-sky/30 flex items-center justify-center text-4xl shadow-playful border-2 border-white">
          {avatarEmoji}
        </div>
        <span className="absolute -bottom-1 -right-1 bg-eco-amber text-eco-navy text-xs font-bold px-2 py-0.5 rounded-full shadow-card">
          Lv.{level}
        </span>
      </motion.div>

      <div className="flex-1 min-w-0">
        <h2 className="text-xl font-bold text-eco-navy truncate">
          {displayName}
        </h2>
        <p className="text-sm text-eco-navy/60 font-medium">
          AI Engineer in Training
        </p>
        {streakDays > 0 && (
          <p className="text-xs font-semibold text-eco-coral mt-1">
            🔥 {streakDays}-day streak!
          </p>
        )}
      </div>
    </motion.div>
  );
}
