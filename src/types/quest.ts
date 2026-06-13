import type { SkillId } from "./skills";

export type QuestStatus = "locked" | "available" | "in_progress" | "completed";

export interface Quest {
  id: string;
  title: string;
  description: string;
  emoji: string;
  gameSlug: string;
  skillRewards: { skillId: SkillId; xp: number }[];
  status: QuestStatus;
  difficulty: 1 | 2 | 3;
  estimatedMinutes: number;
}
