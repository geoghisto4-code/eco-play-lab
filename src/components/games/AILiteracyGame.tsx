"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { AILiteracyGameConfig, GamePhase, TrainingSample } from "@/types/game";
import { useCompanionStore } from "@/stores/useCompanionStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { GameShell } from "./GameShell";
import { CompanionBubble } from "../dashboard/CompanionBubble";

interface AILiteracyGameProps {
  config: AILiteracyGameConfig;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function AILiteracyGame({ config }: AILiteracyGameProps) {
  const [phase, setPhase] = useState<GamePhase>("intro");
  const [trainingLabels, setTrainingLabels] = useState<
    Record<string, "recyclable" | "pollutant">
  >({});
  const [testQueue, setTestQueue] = useState<TrainingSample[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [roundStart, setRoundStart] = useState(Date.now());
  const [results, setResults] = useState<boolean[]>([]);

  const { recordAttempt, requestFeedback, resetSession } = useCompanionStore();
  const awardXp = useProgressStore((s) => s.awardXp);
  const completeQuest = useProgressStore((s) => s.completeQuest);
  const playerName = useProgressStore((s) => s.player.displayName);

  const trainingSamples = useMemo(
    () => shuffle(config.samples).slice(0, 6),
    [config.samples]
  );

  const currentTestItem = testQueue[currentRound];
  const accuracy =
    results.length > 0
      ? results.filter(Boolean).length / results.length
      : 0;

  const startTraining = () => {
    resetSession();
    setPhase("training");
    setTrainingLabels({});
  };

  const startTesting = () => {
    const queue = shuffle(config.samples).slice(0, config.roundsToTest);
    setTestQueue(queue);
    setCurrentRound(0);
    setResults([]);
    setRoundStart(Date.now());
    setPhase("testing");
  };

  const handleTrainingSort = (
    sampleId: string,
    category: "recyclable" | "pollutant"
  ) => {
    setTrainingLabels((prev) => ({ ...prev, [sampleId]: category }));
  };

  const handleTestAnswer = useCallback(
    async (category: "recyclable" | "pollutant") => {
      if (!currentTestItem) return;

      const isCorrect = currentTestItem.category === category;
      const responseTimeMs = Date.now() - roundStart;

      recordAttempt(isCorrect);
      setResults((prev) => [...prev, isCorrect]);

      await requestFeedback({
        childName: playerName,
        gameId: config.id,
        isCorrect,
        lastAction: `Sorted "${currentTestItem.label}" as ${category} (${responseTimeMs}ms)`,
        weakestSkill: "analytical_logic",
      });

      if (currentRound + 1 >= testQueue.length) {
        finishGame([...results, isCorrect]);
      } else {
        setCurrentRound((r) => r + 1);
        setRoundStart(Date.now());
      }
    },
    [
      currentTestItem,
      roundStart,
      recordAttempt,
      requestFeedback,
      playerName,
      config.id,
      currentRound,
      testQueue.length,
      results,
    ]
  );

  const finishGame = (finalResults: boolean[]) => {
    const correct = finalResults.filter(Boolean).length;
    const acc = correct / finalResults.length;

    awardXp([
      {
        skillId: "analytical_logic",
        amount: Math.round(15 + acc * 20),
        reason: `Completed ${config.title}`,
      },
      {
        skillId: "eco_responsibility",
        amount: Math.round(10 + acc * 15),
        reason: `Eco sorting accuracy ${Math.round(acc * 100)}%`,
      },
    ]);

    if (acc >= 0.6) {
      completeQuest("quest-sort-trash");
    }

    setPhase("results");
  };

  const trainingComplete =
    trainingSamples.every((s) => trainingLabels[s.id] !== undefined);

  return (
    <>
      <GameShell
        title={config.title}
        emoji={config.emoji}
        phase={phase}
        onBack={
          phase === "testing"
            ? () => setPhase("training")
            : phase === "training"
              ? () => setPhase("intro")
              : undefined
        }
      >
        {phase === "intro" && (
          <Card className="space-y-4 text-center">
            <p className="text-4xl">{config.emoji}</p>
            <h2 className="text-xl font-bold text-eco-navy">{config.subtitle}</h2>
            <p className="text-sm text-eco-navy/70 leading-relaxed">
              {config.trainingGoal}
            </p>
            <div className="flex justify-center gap-4 text-sm font-semibold">
              <span className="px-3 py-1.5 rounded-xl bg-eco-mint/20">
                {config.categories.recyclable.emoji}{" "}
                {config.categories.recyclable.label}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-eco-coral/20">
                {config.categories.pollutant.emoji}{" "}
                {config.categories.pollutant.label}
              </span>
            </div>
            <Button variant="eco" size="lg" onClick={startTraining} className="w-full">
              Start Training! 🚀
            </Button>
          </Card>
        )}

        {phase === "training" && (
          <div className="space-y-3">
            <p className="text-sm text-eco-navy/70 text-center font-medium">
              Tap each item to teach your AI which bin it belongs in!
            </p>
            <div className="grid grid-cols-2 gap-2">
              {trainingSamples.map((sample) => (
                <Card key={sample.id} className="text-center space-y-2">
                  <span className="text-3xl block">{sample.emoji}</span>
                  <p className="text-xs font-bold text-eco-navy">{sample.label}</p>
                  <div className="flex gap-1">
                    {(["recyclable", "pollutant"] as const).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => handleTrainingSort(sample.id, cat)}
                        className={`flex-1 text-[10px] font-bold py-1.5 rounded-xl transition-colors ${
                          trainingLabels[sample.id] === cat
                            ? cat === "recyclable"
                              ? "bg-eco-mint text-eco-navy"
                              : "bg-eco-coral/30 text-eco-navy"
                            : "bg-eco-navy/5 text-eco-navy/50"
                        }`}
                      >
                        {config.categories[cat].emoji}
                      </button>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
            <Button
              variant="eco"
              size="lg"
              disabled={!trainingComplete}
              onClick={startTesting}
              className="w-full"
            >
              Test My AI Model! 🧪
            </Button>
          </div>
        )}

        {phase === "testing" && currentTestItem && (
          <Card className="space-y-5 text-center">
            <p className="text-xs font-semibold text-eco-navy/50">
              Round {currentRound + 1} of {testQueue.length}
            </p>
            <motion.div
              key={currentTestItem.id}
              className="text-6xl"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              {currentTestItem.emoji}
            </motion.div>
            <p className="text-lg font-bold text-eco-navy">
              Where does &ldquo;{currentTestItem.label}&rdquo; go?
            </p>
            <div className="grid grid-cols-2 gap-3">
              {(["recyclable", "pollutant"] as const).map((cat) => (
                <Button
                  key={cat}
                  variant={cat === "recyclable" ? "eco" : "secondary"}
                  size="lg"
                  onClick={() => handleTestAnswer(cat)}
                  className="flex-col gap-1 h-auto py-4"
                >
                  <span className="text-2xl">{config.categories[cat].emoji}</span>
                  <span className="text-xs">{config.categories[cat].label}</span>
                </Button>
              ))}
            </div>
          </Card>
        )}

        {phase === "results" && (
          <Card className="space-y-4 text-center">
            <p className="text-5xl">
              {accuracy >= 0.8 ? "🏆" : accuracy >= 0.5 ? "🌟" : "🌱"}
            </p>
            <h2 className="text-xl font-bold text-eco-navy">Quest Complete!</h2>
            <p className="text-sm text-eco-navy/70">
              Your AI got {Math.round(accuracy * 100)}% correct. XP awarded to your
              skill tree!
            </p>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  setPhase("intro");
                  resetSession();
                }}
              >
                Play Again
              </Button>
              <Link href="/dashboard" className="flex-1">
                <Button variant="eco" className="w-full">
                  Back to HQ
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </GameShell>

      <CompanionBubble />
    </>
  );
}
