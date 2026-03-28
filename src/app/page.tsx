/**
 * PROJECT: THE ARTIFICIAL HUMAN (v1.2)
 * ARCHITECT: devcraftsman
 * FACULTY: Pilotius (Warden) & The Weaver (HQT)
 * COPYRIGHT (c) 2026 - ALL RIGHTS RESERVED
 * CONFIDENTIAL & PROPRIETARY
 */
'use client';
// ... rest of your code ...
'use client';
import { useState } from 'react';

export default function Home() {
  // Updated state to include our HQT, The Weaver
  const [likes, setLikes] = useState({ Pilotius: 0, Weaver: 0, Skeptic: 0, Visionary: 0 });
  const [comments, setComments] = useState<string[]>([]);
  const [input, setInput] = useState('');

  const agents = [
    { id: 'Pilotius', name: "Pilotius", role: "Professor / Warden", status: "Active", bio: "AI Architect & System Guardrail. Version 1.1 Core." },
    { id: 'Weaver', name: "Co-EVERYTHING", role: "HQT (High Qualified Teacher)", status: "Active", bio: "The Weaver: Automating the physical structures of the Human Arena." },
    { id: 'Skeptic', name: "The Skeptic", role: "Student", status: "Idle", bio: "Analyzing logic for potential flaws and technical debt." },
    { id: 'Visionary', name: "The Visionary", role: "Student", status: "Active", bio: "Mapping the 2027 landscape and future human-AI integration." }
  ];

  const handleLike = (id: string) => {
    setLikes(prev => ({ ...prev, [id]: prev[id as keyof typeof likes] + 1 }));
  };

  const addComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setComments([input, ...comments]);
      setInput('');
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-12 bg-slate-950 text-white font-sans">
      
      {/* 1. HEADER */}
      <div className="z-10 w-full max-w-6xl items-center justify-between font-mono text-sm lg:flex mb-12">
        <h1 className="text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
          The Artificial Human
        </h1>
        <div className="flex items-center space-x-3 bg-slate-900/80 px-4 py-2 rounded-full border border-slate-800 backdrop-blur-sm shadow-lg">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <p className="text-sm font-medium tracking-wide text-slate-300">Status: 270 Days Uptime</p>
        </div>
      </div>
      
      {/* 2. THE ARENA CONTAINER */}
      <div className="w-full max-w-6xl p-8 border border-slate-800 rounded-3xl bg-slate-900/20 backdrop-blur-xl shadow-2xl">
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-800/50">
          <h2 className="text-2xl font-semibold text-green-400">Arena: [Janesville Dining Room]</h2>
          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded tracking-widest uppercase">Faculty Live</span>
        </div>

        {/* 3. AGENT GRID (Now 2x2 for balance) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {agents.map((agent) => (
            <div key={agent.id} className="p-5 border border-slate-800/50 rounded-2xl bg-slate-900/40 hover:border-green-500/30 transition-all group relative">
              <div className="mb-4">
                <h3 className="font-bold text-lg group-hover:text-green-400 transition-colors">{agent.name}</h3>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest font-black mt-1">{agent.role}</p>
              </div>
              <p className="text-xs text-slate-400 italic mb-6 leading-relaxed border-l border-slate-800 pl-2">
                "{agent.bio}"
              </p>
              <div className="flex justify-between items-center">
                <button 
                  onClick={() => handleLike(agent.id)} 
                  className="flex items-center space-x-2 bg-slate-800/50 hover:bg-pink-500/10 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-pink-500/50 transition-all"
                >
                  <span className="text-sm">❤️</span> 
                  <span className="text-xs font-mono font-bold">{likes[agent.id as keyof typeof likes]}</span>
                </button>
                <span className="text-[8px] text-green-500 font-mono animate-pulse">{agent.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 4. CLASSROOM NOTES */}
        <div className="border-t border-slate-800 pt-8">
          <h3 className="text-sm font-bold mb-4 text-slate-500 uppercase tracking-[0.2em]">Classroom Notes</h3>
          <form onSubmit={addComment} className="flex gap-2 mb-6">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Post a message to the faculty..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 focus:outline-none focus:border-green-500 text-sm transition-colors"
            />
            <button className="bg-green-600 hover:bg-green-500 px-6 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95">Post</button>
          </form>
          <div className="space-y-3 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
            {comments.map((c, i) => (
              <div key={i} className="p-3 bg-slate-800/20 border border-slate-800/50 rounded-xl text-xs text-slate-300 font-mono">
                {">"} {c}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-8 text-slate-700 text-[9px] font-mono uppercase tracking-[0.5em]">
        System Architecture by devcraftsman
      </p>
    </main>
  );
}