import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_PLAYER, DEFAULT_QUESTS } from "@/lib/skills/constants";
import { levelFromXp } from "@/lib/utils";
import type { PlayerProfile, SkillId, XpReward } from "@/types/skills";
import type { Quest, QuestStatus } from "@/types/quest";

interface ProgressState {
  player: PlayerProfile;
  quests: Quest[];
  awardXp: (rewards: XpReward[]) => void;
  completeQuest: (questId: string) => void;
  setQuestStatus: (questId: string, status: QuestStatus) => void;
  resetProgress: () => void;
}

function applyXpRewards(
  player: PlayerProfile,
  rewards: XpReward[]
): PlayerProfile {
  const totalXpGain = rewards.reduce((sum, r) => sum + r.amount, 0);
  const newTotalXp = player.totalXp + totalXpGain;

  const skills = player.skills.map((skill) => {
    const reward = rewards.find((r) => r.skillId === skill.id);
    if (!reward) return skill;
    const newXp = skill.xp + reward.amount;
    return { ...skill, xp: newXp, level: levelFromXp(newXp) };
  });

  return {
    ...player,
    totalXp: newTotalXp,
    level: levelFromXp(newTotalXp),
    skills,
  };
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      player: DEFAULT_PLAYER,
      quests: DEFAULT_QUESTS,

      awardXp: (rewards) =>
        set((state) => ({
          player: applyXpRewards(state.player, rewards),
        })),

      completeQuest: (questId) =>
        set((state) => ({
          quests: state.quests.map((q) =>
            q.id === questId ? { ...q, status: "completed" as const } : q
          ),
        })),

      setQuestStatus: (questId, status) =>
        set((state) => ({
          quests: state.quests.map((q) =>
            q.id === questId ? { ...q, status } : q
          ),
        })),

      resetProgress: () =>
        set({ player: DEFAULT_PLAYER, quests: DEFAULT_QUESTS }),
    }),
    { name: "eco-play-progress" }
  )
);
