import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function xpForLevel(level: number): number {
  return level * 100;
}

export function levelFromXp(xp: number): number {
  return Math.floor(xp / 100) + 1;
}

export function xpProgressInLevel(xp: number): number {
  const level = levelFromXp(xp);
  const currentLevelFloor = (level - 1) * 100;
  const nextLevelCeiling = level * 100;
  return ((xp - currentLevelFloor) / (nextLevelCeiling - currentLevelFloor)) * 100;
}
