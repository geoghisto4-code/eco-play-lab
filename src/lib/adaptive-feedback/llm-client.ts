import type {
  AdaptiveFeedbackRequest,
  AdaptiveFeedbackResponse,
} from "@/types/companion";

/**
 * Calls the Supabase Edge Function that proxies OpenAI for companion feedback.
 * Falls back to the caller's mock engine on network errors.
 */
export async function fetchCompanionFeedback(
  request: AdaptiveFeedbackRequest
): Promise<AdaptiveFeedbackResponse> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    throw new Error("Supabase env vars not configured");
  }

  const response = await fetch(
    `${supabaseUrl}/functions/v1/companion-feedback`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${anonKey}`,
      },
      body: JSON.stringify(request),
    }
  );

  if (!response.ok) {
    throw new Error(`Companion feedback failed: ${response.status}`);
  }

  const data = (await response.json()) as AdaptiveFeedbackResponse;
  return { ...data, useLlm: true };
}
