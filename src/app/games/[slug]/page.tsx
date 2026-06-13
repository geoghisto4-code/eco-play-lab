import { AILiteracyGame } from "@/components/games/AILiteracyGame";
import { AppShell } from "@/components/layout/AppShell";
import { getGameConfig } from "@/lib/games/registry";
import { notFound } from "next/navigation";

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const config = getGameConfig(slug);

  if (!config) {
    notFound();
  }

  return (
    <AppShell>
      <AILiteracyGame config={config} />
    </AppShell>
  );
}
