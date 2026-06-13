import { create } from "zustand";
import { getAdaptiveFeedback } from "@/lib/adaptive-feedback/engine";
import type {
  AdaptiveFeedbackRequest,
  AdaptiveFeedbackResponse,
} from "@/types/companion";

interface CompanionState {
  currentFeedback: AdaptiveFeedbackResponse | null;
  isThinking: boolean;
  consecutiveErrors: number;
  sessionAccuracy: number;
  totalAttempts: number;
  correctAttempts: number;

  recordAttempt: (isCorrect: boolean) => void;
  requestFeedback: (
    request: Omit<
      AdaptiveFeedbackRequest,
      "consecutiveErrors" | "accuracySoFar"
    >
  ) => Promise<void>;
  dismissFeedback: () => void;
  resetSession: () => void;
}

export const useCompanionStore = create<CompanionState>()((set, get) => ({
  currentFeedback: null,
  isThinking: false,
  consecutiveErrors: 0,
  sessionAccuracy: 0,
  totalAttempts: 0,
  correctAttempts: 0,

  recordAttempt: (isCorrect) =>
    set((state) => {
      const totalAttempts = state.totalAttempts + 1;
      const correctAttempts = state.correctAttempts + (isCorrect ? 1 : 0);
      return {
        totalAttempts,
        correctAttempts,
        consecutiveErrors: isCorrect ? 0 : state.consecutiveErrors + 1,
        sessionAccuracy: correctAttempts / totalAttempts,
      };
    }),

  requestFeedback: async (request) => {
    set({ isThinking: true });
    const state = get();
    const feedback = await getAdaptiveFeedback({
      ...request,
      consecutiveErrors: state.consecutiveErrors,
      accuracySoFar: state.sessionAccuracy,
    });
    set({ currentFeedback: feedback, isThinking: false });
  },

  dismissFeedback: () => set({ currentFeedback: null }),

  resetSession: () =>
    set({
      consecutiveErrors: 0,
      sessionAccuracy: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      currentFeedback: null,
    }),
}));
