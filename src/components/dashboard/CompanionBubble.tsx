"use client";

import { toneToColor } from "@/lib/adaptive-feedback/engine";
import { cn } from "@/lib/utils";
import { useCompanionStore } from "@/stores/useCompanionStore";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, X } from "lucide-react";

export function CompanionBubble() {
  const { currentFeedback, isThinking, dismissFeedback } = useCompanionStore();

  return (
    <div className="fixed bottom-24 right-4 z-40 max-w-[280px] sm:max-w-xs">
      <AnimatePresence mode="wait">
        {isThinking && (
          <motion.div
            key="thinking"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="bg-white/95 backdrop-blur-md rounded-3xl shadow-playful border border-eco-violet/30 p-4"
          >
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-eco-violet animate-pulse-soft" />
              <p className="text-sm font-medium text-eco-navy/70">
                Eco-Buddy is thinking...
              </p>
            </div>
          </motion.div>
        )}

        {currentFeedback && !isThinking && (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className={cn(
              "rounded-3xl shadow-playful border-2 p-4 relative",
              toneToColor(currentFeedback.tone)
            )}
          >
            <button
              onClick={dismissFeedback}
              className="absolute top-2 right-2 p-1 rounded-full hover:bg-white/40 transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-start gap-2 pr-5">
              <span className="text-2xl shrink-0">🤖</span>
              <div>
                <p className="text-sm font-bold text-eco-navy leading-snug">
                  Eco-Buddy
                </p>
                <p className="text-sm mt-1 leading-relaxed">
                  {currentFeedback.message}
                </p>
                {currentFeedback.growthMindsetTip && (
                  <p className="text-xs mt-2 font-medium opacity-80 italic">
                    💡 {currentFeedback.growthMindsetTip}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!currentFeedback && !isThinking && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-eco-violet to-eco-sky flex items-center justify-center shadow-playful text-2xl ml-auto"
          aria-label="Eco-Buddy companion"
        >
          🤖
        </motion.div>
      )}
    </div>
  );
}
