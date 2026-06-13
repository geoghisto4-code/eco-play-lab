"use client";

import { BottomNav } from "./BottomNav";
import { Header } from "./Header";

interface AppShellProps {
  children: React.ReactNode;
  showNav?: boolean;
}

export function AppShell({ children, showNav = true }: AppShellProps) {
  return (
    <div className="min-h-dvh flex flex-col bg-gradient-to-b from-eco-cream via-white to-eco-mint/10">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-eco-amber/20 blur-3xl" />
        <div className="absolute top-1/3 -left-16 h-48 w-48 rounded-full bg-eco-sky/20 blur-3xl" />
        <div className="absolute bottom-20 right-8 h-40 w-40 rounded-full bg-eco-violet/15 blur-3xl" />
      </div>

      <Header />
      <main className="relative z-10 flex-1 px-4 pb-28 pt-2 sm:px-6 max-w-lg mx-auto w-full">
        {children}
      </main>
      {showNav && <BottomNav />}
    </div>
  );
}
