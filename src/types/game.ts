import type { SkillId } from "./skills";

export type GamePhase = "intro" | "training" | "testing" | "results";

export interface TrainingSample {
  id: string;
  label: string;
  emoji: string;
  category: "recyclable" | "pollutant";
}

export interface GameRoundResult {
  correct: boolean;
  selectedLabel: string;
  expectedLabel: string;
  responseTimeMs: number;
}

export interface GameSessionSummary {
  gameId: string;
  totalRounds: number;
  correctCount: number;
  accuracy: number;
  avgResponseTimeMs: number;
  skillImpacts: { skillId: SkillId; xpEarned: number }[];
}

export interface AILiteracyGameConfig {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  emoji: string;
  trainingGoal: string;
  categories: {
    recyclable: { label: string; emoji: string };
    pollutant: { label: string; emoji: string };
  };
  samples: TrainingSample[];
  roundsToTest: number;
}
