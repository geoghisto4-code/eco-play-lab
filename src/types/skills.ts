export type SkillId =
  | "patience"
  | "analytical_logic"
  | "eco_responsibility";

export interface Skill {
  id: SkillId;
  name: string;
  emoji: string;
  color: string;
  description: string;
  xp: number;
  level: number;
}

export interface PlayerProfile {
  id: string;
  displayName: string;
  avatarEmoji: string;
  totalXp: number;
  level: number;
  streakDays: number;
  skills: Skill[];
}

export interface XpReward {
  skillId: SkillId;
  amount: number;
  reason: string;
}
