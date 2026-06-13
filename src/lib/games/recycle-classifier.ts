import type { AILiteracyGameConfig } from "@/types/game";

export const RECYCLE_CLASSIFIER_CONFIG: AILiteracyGameConfig = {
  id: "recycle-classifier",
  slug: "recycle-classifier",
  title: "Train the Sorting Bot",
  subtitle: "Help your AI learn what's recyclable!",
  emoji: "♻️",
  trainingGoal: "Drag items into the right bin so your model learns the pattern.",
  categories: {
    recyclable: { label: "Recyclable", emoji: "♻️" },
    pollutant: { label: "Pollutant", emoji: "🚫" },
  },
  samples: [
    { id: "1", label: "Plastic Bottle", emoji: "🍼", category: "recyclable" },
    { id: "2", label: "Banana Peel", emoji: "🍌", category: "pollutant" },
    { id: "3", label: "Cardboard Box", emoji: "📦", category: "recyclable" },
    { id: "4", label: "Battery", emoji: "🔋", category: "pollutant" },
    { id: "5", label: "Glass Jar", emoji: "🫙", category: "recyclable" },
    { id: "6", label: "Styrofoam Cup", emoji: "🥤", category: "pollutant" },
    { id: "7", label: "Aluminum Can", emoji: "🥫", category: "recyclable" },
    { id: "8", label: "Candy Wrapper", emoji: "🍬", category: "pollutant" },
  ],
  roundsToTest: 5,
};
