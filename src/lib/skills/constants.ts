import type { PlayerProfile, SkillId } from "@/types/skills";
import type { Quest } from "@/types/quest";

export const SKILL_META: Record<
  SkillId,
  { name: string; emoji: string; color: string; description: string }
> = {
  patience: {
    name: "Patience",
    emoji: "🌱",
    color: "eco-mint",
    description: "Staying calm when things get tricky",
  },
  analytical_logic: {
    name: "Analytical Logic",
    emoji: "🧠",
    color: "eco-sky",
    description: "Spotting patterns like a real AI engineer",
  },
  eco_responsibility: {
    name: "Eco-Responsibility",
    emoji: "🌍",
    color: "eco-forest",
    description: "Making planet-friendly choices",
  },
};

export const DEFAULT_PLAYER: PlayerProfile = {
  id: "demo-player",
  displayName: "Eco Explorer",
  avatarEmoji: "🦸",
  totalXp: 340,
  level: 4,
  streakDays: 3,
  skills: [
    { id: "patience", ...SKILL_META.patience, xp: 120, level: 2 },
    { id: "analytical_logic", ...SKILL_META.analytical_logic, xp: 180, level: 2 },
    { id: "eco_responsibility", ...SKILL_META.eco_responsibility, xp: 95, level: 1 },
  ],
};

export const DEFAULT_QUESTS: Quest[] = [
  {
    id: "quest-sort-trash",
    title: "Train the Sorting Bot",
    description: "Teach an AI to tell recyclables from pollutants!",
    emoji: "♻️",
    gameSlug: "recycle-classifier",
    skillRewards: [
      { skillId: "analytical_logic", xp: 25 },
      { skillId: "eco_responsibility", xp: 20 },
    ],
    status: "available",
    difficulty: 1,
    estimatedMinutes: 5,
  },
  {
    id: "quest-pattern-patrol",
    title: "Pattern Patrol",
    description: "Find hidden patterns in eco-data streams.",
    emoji: "🔍",
    gameSlug: "pattern-patrol",
    skillRewards: [{ skillId: "analytical_logic", xp: 30 }],
    status: "locked",
    difficulty: 2,
    estimatedMinutes: 8,
  },
  {
    id: "quest-calm-garden",
    title: "Calm Garden Quest",
    description: "Practice patience while your model learns.",
    emoji: "🌸",
    gameSlug: "calm-garden",
    skillRewards: [{ skillId: "patience", xp: 25 }],
    status: "available",
    difficulty: 1,
    estimatedMinutes: 6,
  },
];
