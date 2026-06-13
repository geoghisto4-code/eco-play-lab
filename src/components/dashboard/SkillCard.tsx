"use client";

import { cn, xpProgressInLevel } from "@/lib/utils";
import type { Skill } from "@/types/skills";
import { motion } from "framer-motion";

const COLOR_MAP: Record<string, string> = {
  "eco-mint": "from-eco-mint/40 to-eco-mint/10 border-eco-mint/50",
  "eco-sky": "from-eco-sky/40 to-eco-sky/10 border-eco-sky/50",
  "eco-forest": "from-eco-forest/40 to-eco-forest/10 border-eco-forest/50",
};

interface SkillCardProps {
  skill: Skill;
  index?: number;
}

export function SkillCard({ skill, index = 0 }: SkillCardProps) {
  const progress = xpProgressInLevel(skill.xp);
  const gradient = COLOR_MAP[skill.color] ?? COLOR_MAP["eco-mint"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "rounded-2xl border bg-gradient-to-br p-3.5",
        gradient
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-2xl" aria-hidden>
          {skill.emoji}
        </span>
        <span className="text-xs font-bold text-eco-navy/70 bg-white/60 px-2 py-0.5 rounded-full">
          Lv.{skill.level}
        </span>
      </div>
      <h3 className="font-bold text-eco-navy text-sm">{skill.name}</h3>
      <p className="text-[11px] text-eco-navy/60 mt-0.5 line-clamp-2">
        {skill.description}
      </p>
      <div className="mt-2.5 h-2 rounded-full bg-white/50 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-eco-navy/30"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
        />
      </div>
      <p className="text-[10px] font-semibold text-eco-navy/50 mt-1">
        {skill.xp} XP
      </p>
    </motion.div>
  );
}
