"use client";

import { useGame } from '@/context/GameContext';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function NameInput() {
  const { characterName, setCharacterName, nextStep } = useGame();
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!characterName.trim()) {
      setError('Please enter a name.');
      return;
    }
    nextStep();
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold mb-8 text-white">Who are you?</h2>
      
      <div className="w-full space-y-4">
        <label htmlFor="charName" className="block text-sm font-medium text-zinc-400">
          Character Name
        </label>
        <input
          id="charName"
          type="text"
          value={characterName}
          onChange={(e) => {
            setError('');
            setCharacterName(e.target.value);
          }}
          placeholder="Enter your name..."
          className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          onKeyDown={(e) => e.key === 'Enter' && handleNext()}
        />
        
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={handleNext}
          disabled={!characterName.trim()}
          className="w-full mt-6 py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          Continue <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

