# Eco-Play Digital Lab

Kid-centric SaaS platform blending **AI literacy** with an **RPG-style LMS**. Children act as "AI Engineers" — training models, earning skill XP, and learning with Eco-Buddy, their emotional AI companion.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, Tailwind CSS |
| Animation | Framer Motion |
| State | Zustand (persisted XP/progress) |
| Backend | Supabase (Auth, PostgreSQL, Edge Functions) |
| AI Companion | OpenAI via Supabase Edge Function |

## Project Structure

```
eco-play-lab/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── dashboard/          # Kid RPG dashboard
│   │   └── games/[slug]/       # Dynamic quest/game routes
│   ├── components/
│   │   ├── dashboard/          # Skill cards, quest board, companion
│   │   ├── games/              # AILiteracyGame template, GameShell
│   │   ├── layout/             # AppShell, Header, BottomNav
│   │   └── ui/                 # Button, Card
│   ├── lib/
│   │   ├── adaptive-feedback/  # Mock + LLM feedback engine
│   │   ├── adaptive-learning/  # Skill gap & path algorithm
│   │   ├── games/              # Game configs (add new quests here)
│   │   └── skills/             # Default player & quest data
│   ├── stores/                 # Zustand: progress + companion
│   └── types/                  # Shared TypeScript types
└── supabase/functions/         # Edge Functions (companion-feedback)
```

## Quick Start

```bash
cd eco-play-lab
npm install
cp .env.example .env.local   # optional — mock mode works offline
npm run dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

## Adding a New Quest / Game

1. Create a config in `src/lib/games/your-game.ts` implementing `AILiteracyGameConfig`.
2. Register it in `src/lib/games/registry.ts`.
3. Add a `Quest` entry in `src/lib/skills/constants.ts`.
4. The route `/games/your-slug` works automatically via `[slug]/page.tsx`.

## Adaptive Feedback

- **Mock mode** (default): Rule-based growth-mindset responses in `lib/adaptive-feedback/engine.ts`.
- **LLM mode**: Set `NEXT_PUBLIC_USE_LLM_FEEDBACK=true` and deploy the `companion-feedback` Edge Function.

## Design Principles

- Mobile-first, playful eco palette
- Skills over grades (Patience, Analytical Logic, Eco-Responsibility)
- Modular game shell with `intro → training → testing → results` phases
- Safe, encouraging companion tone for children
