"use client";

import { useGame } from '@/context/GameContext';
import { Genre } from '@/types/game';
import { Sword, Rocket, Search, Ghost } from 'lucide-react';

export default function GenreSelection() {
  const { setGenre, nextStep } = useGame();

  const genres: { id: Genre; icon: React.ReactNode; desc: string }[] = [
    { 
      id: 'Fantasy', 
      icon: <Sword size={32} />, 
      desc: 'Dragons, magic, and medieval adventures.' 
    },
    { 
      id: 'Sci-Fi', 
      icon: <Rocket size={32} />, 
      desc: 'Space travel, futuristic tech, and aliens.' 
    },
    { 
      id: 'Mystery', 
      icon: <Search size={32} />, 
      desc: 'Detective work, puzzles, and hidden secrets.' 
    },
    { 
      id: 'Horror', 
      icon: <Ghost size={32} />, 
      desc: 'Survival, fear, and supernatural threats.' 
    },
  ];

  const handleSelect = (genre: Genre) => {
    setGenre(genre);
    nextStep();
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold mb-8 text-white">Choose your Genre</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {genres.map((g) => (
          <button
            key={g.id}
            onClick={() => handleSelect(g.id)}
            className="group relative flex flex-col items-center p-6 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-blue-500 hover:bg-zinc-800 transition-all duration-300 text-left"
          >
            <div className="mb-4 text-zinc-400 group-hover:text-blue-400 transition-colors">
              {g.icon}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">{g.id}</h3>
            <p className="text-sm text-zinc-400 text-center">{g.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

