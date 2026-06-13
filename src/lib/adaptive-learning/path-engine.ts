import type { SkillId } from "@/types/skills";
import type { Quest } from "@/types/quest";

const SKILL_GAP_THRESHOLD = 80;

export interface SkillGapAnalysis {
  weakestSkill: SkillId;
  gapScore: number;
  recommendedQuestIds: string[];
}

export function analyzeSkillGaps(
  skills: { id: SkillId; xp: number }[],
  quests: Quest[]
): SkillGapAnalysis {
  const sorted = [...skills].sort((a, b) => a.xp - b.xp);
  const weakest = sorted[0];
  const strongest = sorted[sorted.length - 1];
  const gapScore = strongest.xp - weakest.xp;

  const recommendedQuestIds = quests
    .filter(
      (q) =>
        q.status !== "locked" &&
        q.skillRewards.some((r) => r.skillId === weakest.id)
    )
    .sort((a, b) => a.difficulty - b.difficulty)
    .map((q) => q.id);

  return {
    weakestSkill: weakest.id,
    gapScore,
    recommendedQuestIds:
      gapScore >= SKILL_GAP_THRESHOLD
        ? recommendedQuestIds
        : recommendedQuestIds.slice(0, 1),
  };
}

export function unlockQuestsForLevel(
  quests: Quest[],
  playerLevel: number
): Quest[] {
  return quests.map((quest) => {
    if (quest.status === "completed") return quest;
    if (quest.difficulty <= playerLevel - 2) {
      return { ...quest, status: "available" as const };
    }
    if (quest.difficulty <= playerLevel) {
      return quest.status === "locked"
        ? { ...quest, status: "available" as const }
        : quest;
    }
    return quest;
  });
}
