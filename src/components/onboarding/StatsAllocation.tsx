"use client";

import { useGame } from '@/context/GameContext';
import { Stats } from '@/types/game';
import { Minus, Plus, ArrowRight } from 'lucide-react';

export default function StatsAllocation() {
  const { stats, updateStat, remainingPoints, nextStep } = useGame();

  const statConfig: { key: keyof Stats; label: string; desc: string }[] = [
    { key: 'int', label: 'Intelligence', desc: 'Knowledge and problem solving.' },
    { key: 'str', label: 'Strength', desc: 'Physical power and combat.' },
    { key: 'cha', label: 'Charm', desc: 'Persuasion and social skills.' },
    { key: 'dex', label: 'Dexterity', desc: 'Agility, stealth, and speed.' },
  ];

  return (
    <div className="flex flex-col items-center w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Define your Abilities</h2>
        <div className={`text-lg font-mono px-4 py-2 rounded-full inline-block ${remainingPoints === 0 ? 'bg-green-900/50 text-green-400' : 'bg-zinc-800 text-blue-400'}`}>
          Points Remaining: {remainingPoints}
        </div>
      </div>

      <div className="w-full space-y-4 bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
        {statConfig.map((stat) => (
          <div key={stat.key} className="flex items-center justify-between p-4 bg-zinc-900 rounded-lg border border-zinc-800/50">
            <div className="flex-1">
              <h3 className="text-white font-bold">{stat.label}</h3>
              <p className="text-xs text-zinc-500">{stat.desc}</p>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => updateStat(stat.key, -1)}
                disabled={stats[stat.key] <= 0}
                className="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <Minus size={20} />
              </button>
              
              <span className="w-8 text-center font-mono text-xl font-bold text-white">
                {stats[stat.key]}
              </span>
              
              <button
                onClick={() => updateStat(stat.key, 1)}
                disabled={remainingPoints <= 0}
                className="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={nextStep}
        disabled={remainingPoints !== 0}
        className="w-full mt-8 py-4 bg-green-600 hover:bg-green-700 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-all"
      >
        {remainingPoints === 0 ? 'Start Adventure' : `Spend ${remainingPoints} more points`}
        {remainingPoints === 0 && <ArrowRight size={20} />}
      </button>
    </div>
  );
}

