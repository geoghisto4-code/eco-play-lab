import type { SkillId } from "./skills";

export type FeedbackTone = "celebrate" | "encourage" | "guide" | "reframe";

export interface AdaptiveFeedbackRequest {
  childName: string;
  gameId: string;
  isCorrect: boolean;
  consecutiveErrors: number;
  accuracySoFar: number;
  weakestSkill?: SkillId;
  lastAction: string;
}

export interface AdaptiveFeedbackResponse {
  message: string;
  tone: FeedbackTone;
  growthMindsetTip?: string;
  suggestedNextQuest?: string;
  useLlm: boolean;
}
