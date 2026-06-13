"use client";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { Quest } from "@/types/quest";
import { motion } from "framer-motion";
import { Lock, Play, Star } from "lucide-react";
import Link from "next/link";

const STATUS_STYLES: Record<Quest["status"], string> = {
  locked: "opacity-50 pointer-events-none",
  available: "",
  in_progress: "ring-2 ring-eco-amber/50",
  completed: "opacity-80",
};

const DIFFICULTY_STARS = ["⭐", "⭐⭐", "⭐⭐⭐"];

interface QuestBoardProps {
  quests: Quest[];
  recommendedIds?: string[];
}

export function QuestBoard({ quests, recommendedIds = [] }: QuestBoardProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-eco-navy">Active Quests</h2>
        <span className="text-xs font-semibold text-eco-navy/50">
          {quests.filter((q) => q.status === "completed").length}/
          {quests.length} done
        </span>
      </div>

      <div className="space-y-3">
        {quests.map((quest, i) => {
          const isRecommended = recommendedIds.includes(quest.id);
          const isPlayable =
            quest.status === "available" || quest.status === "in_progress";

          return (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card
                hover={isPlayable}
                className={cn(
                  "relative overflow-hidden",
                  STATUS_STYLES[quest.status]
                )}
              >
                {isRecommended && quest.status !== "completed" && (
                  <span className="absolute top-3 right-3 text-[10px] font-bold bg-eco-violet/20 text-eco-violet px-2 py-0.5 rounded-full">
                    Recommended
                  </span>
                )}

                <div className="flex items-start gap-3">
                  <span className="text-3xl shrink-0">{quest.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-eco-navy">{quest.title}</h3>
                    <p className="text-xs text-eco-navy/60 mt-0.5">
                      {quest.description}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-[10px] font-semibold text-eco-navy/50">
                      <span>{DIFFICULTY_STARS[quest.difficulty - 1]}</span>
                      <span>~{quest.estimatedMinutes} min</span>
                      {quest.status === "completed" && (
                        <span className="text-eco-forest flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-eco-amber text-eco-amber" />
                          Complete
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {isPlayable && (
                  <Link
                    href={`/games/${quest.gameSlug}`}
                    className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl bg-eco-forest text-white font-semibold text-sm hover:bg-emerald-400 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    Start Quest
                  </Link>
                )}

                {quest.status === "locked" && (
                  <div className="mt-3 flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-eco-navy/5 text-eco-navy/40 font-semibold text-sm">
                    <Lock className="w-4 h-4" />
                    Level up to unlock
                  </div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
