"use client";

import { analyzeSkillGaps, unlockQuestsForLevel } from "@/lib/adaptive-learning/path-engine";
import { useProgressStore } from "@/stores/useProgressStore";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { Card } from "../ui/Card";
import { CompanionBubble } from "./CompanionBubble";
import { LevelBadge } from "./LevelBadge";
import { QuestBoard } from "./QuestBoard";
import { SkillCard } from "./SkillCard";
import { XPProgressBar } from "./XPProgressBar";

export function KidDashboard() {
  const player = useProgressStore((s) => s.player);
  const quests = useProgressStore((s) => s.quests);

  const adaptiveQuests = useMemo(
    () => unlockQuestsForLevel(quests, player.level),
    [quests, player.level]
  );

  const skillGap = useMemo(
    () => analyzeSkillGaps(player.skills, adaptiveQuests),
    [player.skills, adaptiveQuests]
  );

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-5"
      >
        <Card className="space-y-4">
          <LevelBadge
            avatarEmoji={player.avatarEmoji}
            displayName={player.displayName}
            level={player.level}
            streakDays={player.streakDays}
          />
          <XPProgressBar totalXp={player.totalXp} level={player.level} />
        </Card>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-eco-navy">Skill Tree</h2>
            <span className="text-[10px] font-bold text-eco-violet bg-eco-violet/10 px-2 py-1 rounded-full">
              RPG Skills — not grades!
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {player.skills.map((skill, i) => (
              <SkillCard key={skill.id} skill={skill} index={i} />
            ))}
          </div>
        </section>

        {skillGap.gapScore >= 80 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="rounded-2xl bg-eco-violet/10 border border-eco-violet/20 px-4 py-3"
          >
            <p className="text-xs font-semibold text-eco-violet">
              🎯 Adaptive Path: Focus on{" "}
              {player.skills.find((s) => s.id === skillGap.weakestSkill)?.name}{" "}
              — we picked quests to help you level up!
            </p>
          </motion.div>
        )}

        <QuestBoard
          quests={adaptiveQuests}
          recommendedIds={skillGap.recommendedQuestIds}
        />
      </motion.div>

      <CompanionBubble />
    </>
  );
}
