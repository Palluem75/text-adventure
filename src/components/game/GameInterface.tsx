"use client";

import { useGame } from '@/context/GameContext';
import { Send } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function GameInterface() {
  const { characterName, genre, stats } = useGame();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Placeholder logs for visual testing
  const [logs, setLogs] = useState<{ role: 'ai' | 'user'; content: string }[]>([
    { role: 'ai', content: `Welcome, ${characterName}. You find yourself in a ${genre} setting. What do you do?` }
  ]);

  // Auto-scroll to bottom when logs change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    const userMsg = input;
    setLogs(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');

    // Simulate AI response (Placeholder)
    setTimeout(() => {
      setLogs(prev => [...prev, { role: 'ai', content: `(Game Master Logic not implemented yet). You tried to: "${userMsg}". Your STR is ${stats.str}.` }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-black text-zinc-200 font-sans">
      {/* Header */}
      <header className="shrink-0 z-10 flex items-center justify-between px-6 py-4 bg-zinc-900 border-b border-zinc-800 shadow-md">
        <div>
          <h1 className="text-lg font-bold text-white">{characterName}</h1>
          <span className="text-xs text-zinc-500 uppercase tracking-wider">{genre}</span>
        </div>
        <div className="flex gap-4 text-sm font-mono">
          <div title="Intelligence" className="flex gap-1"><span className="text-blue-400">INT:</span> {stats.int}</div>
          <div title="Strength" className="flex gap-1"><span className="text-red-400">STR:</span> {stats.str}</div>
          <div title="Charm" className="flex gap-1"><span className="text-purple-400">CHA:</span> {stats.cha}</div>
          <div title="Dexterity" className="flex gap-1"><span className="text-green-400">DEX:</span> {stats.dex}</div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
      >
        {logs.map((log, index) => (
          <div key={index} className={`flex ${log.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-2xl p-4 rounded-lg shadow-sm ${
              log.role === 'user' 
                ? 'bg-blue-900/20 border border-blue-800 text-blue-100' 
                : 'bg-zinc-900 border border-zinc-800 text-zinc-300'
            }`}>
              {log.role === 'ai' && <span className="block text-xs font-bold text-zinc-500 mb-1">GAME MASTER</span>}
              <p className="leading-relaxed whitespace-pre-wrap">{log.content}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="shrink-0 px-4 pt-4 pb-[10px] bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-3xl mx-auto flex gap-3 items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="What do you want to do?"
            className="flex-1 bg-black border border-zinc-700 rounded-lg py-4 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors h-14 shadow-inner"
          />
          <button 
            type="button"
            onClick={handleSend}
            className="p-4 bg-zinc-800 hover:bg-zinc-700 hover:text-blue-400 text-zinc-400 rounded-lg transition-all flex items-center justify-center h-14 w-14 shrink-0"
            aria-label="Send Action"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
