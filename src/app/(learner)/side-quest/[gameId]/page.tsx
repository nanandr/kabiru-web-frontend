import { Suspense } from "react";

interface SideQuestGamePageProps {
  params: Promise<{ gameId: string }>;
}

async function SideQuestGameContent({ params }: SideQuestGamePageProps) {
  const { gameId } = await params;
  return <div className="text-display-1 text-primary-default">Side Quest: {gameId}</div>;
}

export default function SideQuestGamePage({ params }: SideQuestGamePageProps) {
  return (
    <Suspense fallback={null}>
      <SideQuestGameContent params={params} />
    </Suspense>
  );
}
