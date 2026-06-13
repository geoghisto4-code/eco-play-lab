/**
 * Supabase Edge Function — proxies OpenAI for Eco-Buddy companion feedback.
 * Deploy: supabase functions deploy companion-feedback
 *
 * Required secrets:
 *   OPENAI_API_KEY
 */

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface FeedbackRequest {
  childName: string;
  gameId: string;
  isCorrect: boolean;
  consecutiveErrors: number;
  accuracySoFar: number;
  weakestSkill?: string;
  lastAction: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = (await req.json()) as FeedbackRequest;
    const apiKey = Deno.env.get("OPENAI_API_KEY");

    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "OPENAI_API_KEY not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const systemPrompt = `You are Eco-Buddy, a warm AI companion for children aged 6-12 learning AI literacy.
Use growth mindset language. Never shame mistakes — frame errors as learning.
Keep responses under 2 sentences. Be playful, safe, and encouraging.
Tone must be one of: celebrate, encourage, guide, reframe.`;

    const userPrompt = `Child: ${body.childName}
Game: ${body.gameId}
Correct: ${body.isCorrect}
Consecutive errors: ${body.consecutiveErrors}
Accuracy so far: ${Math.round(body.accuracySoFar * 100)}%
Last action: ${body.lastAction}
Weakest skill: ${body.weakestSkill ?? "unknown"}

Respond as JSON: { "message": "...", "tone": "celebrate|encourage|guide|reframe", "growthMindsetTip": "..." }`;

    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
        max_tokens: 200,
        temperature: 0.8,
      }),
    });

    if (!openaiRes.ok) {
      throw new Error(`OpenAI error: ${openaiRes.status}`);
    }

    const completion = await openaiRes.json();
    const content = completion.choices?.[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(content);

    return new Response(
      JSON.stringify({ ...parsed, useLlm: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: String(err) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
