"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { GamePhase } from "@/types/game";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const PHASE_LABELS: Record<GamePhase, string> = {
  intro: "Mission Brief",
  training: "Train Model",
  testing: "Test Model",
  results: "Results",
};

const PHASES: GamePhase[] = ["intro", "training", "testing", "results"];

interface GameShellProps {
  title: string;
  emoji: string;
  phase: GamePhase;
  children: React.ReactNode;
  onBack?: () => void;
}

export function GameShell({
  title,
  emoji,
  phase,
  children,
  onBack,
}: GameShellProps) {
  const currentIndex = PHASES.indexOf(phase);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm" aria-label="Back to dashboard">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-eco-navy flex items-center gap-2">
            <span>{emoji}</span>
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {PHASES.map((p, i) => (
          <div key={p} className="flex-1 flex items-center gap-1">
            <div
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                i <= currentIndex ? "bg-eco-forest" : "bg-eco-navy/10"
              )}
            />
          </div>
        ))}
      </div>
      <p className="text-xs font-semibold text-eco-navy/50 text-center">
        {PHASE_LABELS[phase]}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {onBack && phase !== "intro" && (
        <Button variant="secondary" size="sm" onClick={onBack} className="w-full">
          Previous Step
        </Button>
      )}
    </div>
  );
}
