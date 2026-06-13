"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Gamepad2, Home, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/dashboard", label: "HQ", icon: Home },
  { href: "/games/recycle-classifier", label: "Quests", icon: Gamepad2 },
  { href: "/dashboard", label: "Hero", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-30 pb-safe">
      <div className="max-w-lg mx-auto px-4 pb-4">
        <div className="flex items-center justify-around bg-white/90 backdrop-blur-lg rounded-3xl shadow-playful border border-white/60 py-2 px-2">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive =
              pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href + label}
                href={href}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 px-4 py-2 rounded-2xl transition-colors min-w-[72px]",
                  isActive ? "text-eco-forest" : "text-eco-navy/50"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-eco-mint/25 rounded-2xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon className="w-5 h-5 relative z-10" />
                <span className="text-[10px] font-semibold relative z-10">
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
