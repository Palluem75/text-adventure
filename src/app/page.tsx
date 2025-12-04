"use client";

import { GameProvider, useGame } from '@/context/GameContext';
import GenreSelection from '@/components/onboarding/GenreSelection';
import NameInput from '@/components/onboarding/NameInput';
import StatsAllocation from '@/components/onboarding/StatsAllocation';
import GameInterface from '@/components/game/GameInterface';

function GameFlow() {
  const { step } = useGame();

  switch (step) {
    case 'genre':
      return (
        <main className="flex min-h-screen flex-col items-center justify-center p-6 md:p-24 bg-black">
          <GenreSelection />
        </main>
      );
    case 'name':
      return (
        <main className="flex min-h-screen flex-col items-center justify-center p-6 md:p-24 bg-black">
          <NameInput />
        </main>
      );
    case 'stats':
      return (
        <main className="flex min-h-screen flex-col items-center justify-center p-6 md:p-24 bg-black">
          <StatsAllocation />
        </main>
      );
    case 'game':
      return <GameInterface />;
    default:
      return null;
  }
}

export default function Home() {
  return (
    <GameProvider>
      <GameFlow />
    </GameProvider>
  );
}
