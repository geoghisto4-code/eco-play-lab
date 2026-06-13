"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = false, onClick }: CardProps) {
  const Component = hover ? motion.div : "div";
  const motionProps = hover
    ? {
        whileHover: { y: -4, scale: 1.01 },
        whileTap: { scale: 0.98 },
        transition: { type: "spring" as const, stiffness: 400, damping: 20 },
      }
    : {};

  return (
    <Component
      onClick={onClick}
      className={cn(
        "rounded-3xl bg-white/90 backdrop-blur-sm border border-white/60 shadow-card p-4 sm:p-5",
        hover && "cursor-pointer",
        className
      )}
      {...motionProps}
    >
      {children}
    </Component>
  );
}
