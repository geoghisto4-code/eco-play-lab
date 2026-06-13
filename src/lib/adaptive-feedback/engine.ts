import type {
  AdaptiveFeedbackRequest,
  AdaptiveFeedbackResponse,
  FeedbackTone,
} from "@/types/companion";
import { fetchCompanionFeedback } from "./llm-client";

const GROWTH_MINDSET_TIPS = [
  "Mistakes help your AI brain get smarter — just like training a puppy!",
  "Every wrong guess is a clue. Real engineers love clues!",
  "Slow and steady wins the eco-quest. You're building super skills!",
  "Even the best AI models need lots of practice. You're doing great!",
];

function pickTip(): string {
  return GROWTH_MINDSET_TIPS[
    Math.floor(Math.random() * GROWTH_MINDSET_TIPS.length)
  ];
}

function mockFeedback(
  request: AdaptiveFeedbackRequest
): AdaptiveFeedbackResponse {
  const { childName, isCorrect, consecutiveErrors, accuracySoFar } = request;

  if (isCorrect && accuracySoFar >= 0.8) {
    return {
      message: `Amazing work, ${childName}! Your eco-AI is learning fast! 🌟`,
      tone: "celebrate",
      growthMindsetTip: "High accuracy means your pattern-spotting is leveling up!",
      useLlm: false,
    };
  }

  if (isCorrect) {
    return {
      message: `Nice one, ${childName}! Keep feeding your model good examples! ✨`,
      tone: "encourage",
      useLlm: false,
    };
  }

  if (consecutiveErrors >= 3) {
    return {
      message: `Hey ${childName}, tough round — but that's how AI engineers grow! Let's look at the pattern together. 💚`,
      tone: "reframe",
      growthMindsetTip: pickTip(),
      suggestedNextQuest: "quest-calm-garden",
      useLlm: false,
    };
  }

  return {
    message: `Not quite, ${childName}! Remember: recyclables can be reused. Try again — you've got this! 🌱`,
    tone: "guide",
    growthMindsetTip: pickTip(),
    useLlm: false,
  };
}

function detectWeakestSkill(
  request: AdaptiveFeedbackRequest
): AdaptiveFeedbackRequest {
  return request;
}

export async function getAdaptiveFeedback(
  request: AdaptiveFeedbackRequest,
  options: { useLlm?: boolean } = {}
): Promise<AdaptiveFeedbackResponse> {
  const enriched = detectWeakestSkill(request);

  if (options.useLlm && process.env.NEXT_PUBLIC_USE_LLM_FEEDBACK === "true") {
    try {
      return await fetchCompanionFeedback(enriched);
    } catch {
      return mockFeedback(enriched);
    }
  }

  return mockFeedback(enriched);
}

export function toneToColor(tone: FeedbackTone): string {
  const map: Record<FeedbackTone, string> = {
    celebrate: "bg-eco-amber/20 border-eco-amber text-eco-navy",
    encourage: "bg-eco-mint/20 border-eco-mint text-eco-navy",
    guide: "bg-eco-sky/20 border-eco-sky text-eco-navy",
    reframe: "bg-eco-violet/20 border-eco-violet text-eco-navy",
  };
  return map[tone];
}
