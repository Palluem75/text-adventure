"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Genre, Stats, GameStep } from '@/types/game';

interface GameContextType {
  // State
  genre: Genre | null;
  characterName: string;
  stats: Stats;
  step: GameStep;
  remainingPoints: number;

  // Actions
  setGenre: (genre: Genre) => void;
  setCharacterName: (name: string) => void;
  updateStat: (stat: keyof Stats, value: number) => void;
  nextStep: () => void;
  resetGame: () => void;
}

const INITIAL_STATS: Stats = {
  int: 0,
  str: 0,
  cha: 0,
  dex: 0,
};

const TOTAL_POINTS = 20;

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [genre, setGenreState] = useState<Genre | null>(null);
  const [characterName, setCharacterNameState] = useState<string>('');
  const [stats, setStats] = useState<Stats>(INITIAL_STATS);
  const [step, setStep] = useState<GameStep>('genre');

  // Calculate remaining points dynamically
  const usedPoints = Object.values(stats).reduce((a, b) => a + b, 0);
  const remainingPoints = TOTAL_POINTS - usedPoints;

  const setGenre = (newGenre: Genre) => {
    setGenreState(newGenre);
    setStep('name'); // Auto-advance preference, but strict flow is handled in UI
  };

  const setCharacterName = (name: string) => {
    setCharacterNameState(name);
  };

  const updateStat = (stat: keyof Stats, delta: number) => {
    setStats((prev) => {
      const currentVal = prev[stat];
      const newVal = currentVal + delta;

      // Validation logic
      // 1. Cannot go below 0
      if (newVal < 0) return prev;
      
      // 2. Cannot exceed total points limit
      // If adding (delta > 0), check if we have remaining points
      if (delta > 0 && remainingPoints <= 0) return prev;

      return { ...prev, [stat]: newVal };
    });
  };

  const nextStep = () => {
    if (step === 'genre' && genre) setStep('name');
    else if (step === 'name' && characterName.trim()) setStep('stats');
    else if (step === 'stats' && remainingPoints === 0) setStep('game');
  };

  const resetGame = () => {
    setGenreState(null);
    setCharacterNameState('');
    setStats(INITIAL_STATS);
    setStep('genre');
  };

  return (
    <GameContext.Provider
      value={{
        genre,
        characterName,
        stats,
        step,
        remainingPoints,
        setGenre,
        setCharacterName,
        updateStat,
        nextStep,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

