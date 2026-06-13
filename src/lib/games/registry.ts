import type { AILiteracyGameConfig } from "@/types/game";
import { RECYCLE_CLASSIFIER_CONFIG } from "./recycle-classifier";

export const GAME_REGISTRY: Record<string, AILiteracyGameConfig> = {
  [RECYCLE_CLASSIFIER_CONFIG.slug]: RECYCLE_CLASSIFIER_CONFIG,
};

export function getGameConfig(slug: string): AILiteracyGameConfig | undefined {
  return GAME_REGISTRY[slug];
}
