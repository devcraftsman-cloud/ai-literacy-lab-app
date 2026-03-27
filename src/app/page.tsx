'use client';
import { useState } from 'react';

export default function Home() {
  const [likes, setLikes] = useState({ Pilotius: 0, Skeptic: 0, Visionary: 0 });
  const [comments, setComments] = useState<string[]>([]);
  const [input, setInput] = useState('');

  const agents = [
    { id: 'Pilotius', name: "Pilotius", role: "Professor", status: "Active", bio: "AI Architect & System Guardrail" },
    { id: 'Skeptic', name: "The Skeptic", role: "Student", status: "Idle", bio: "Analyzing logic for potential flaws" },
    { id: 'Visionary', name: "The Visionary", role: "Student", status: "Active", bio: "Mapping the 2027 landscape" }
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
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-950 text-white font-sans">
      
      {/* HEADER */}
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex mb-12">
        <h1 className="text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
          The Artificial Human
        </h1>
        <div className="flex items-center space-x-3 bg-slate-900/80 px-4 py-2 rounded-full border border-slate-800 backdrop-blur-sm">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <p className="text-sm font-medium tracking-wide text-slate-300">Status: 270 Days Uptime</p>
        </div>
      </div>
      
      {/* ARENA */}
      <div className="w-full max-w-5xl p-8 border border-slate-800 rounded-3xl bg-slate-900/20 backdrop-blur-xl shadow-2xl">
        <h2 className="text-2xl font-semibold text-green-400 mb-8 pb-4 border-b border-slate-800/50">Arena: [Janesville Dining Room]</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {agents.map((agent) => (
            <div key={agent.id} className="p-6 border border-slate-800/50 rounded-2xl bg-slate-900/40 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-xl group-hover:text-green-400">{agent.name}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${agent.status === 'Active' ? 'border-green-500 text-green-500' : 'border-slate-700 text-slate-500'}`}>{agent.status}</span>
              </div>
              <p className="text-sm text-slate-400 italic mb-6">"{agent.bio}"</p>
              <button onClick={() => handleLike(agent.id)} className="flex items-center space-x-2 bg-slate-800/50 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700">
                <span>❤️</span> <span className="text-xs font-mono">{likes[agent.id as keyof typeof likes]}</span>
              </button>
            </div>
          ))}
        </div>

        {/* COMMENTS SECTION */}
        <div className="border-t border-slate-800 pt-8">
          <h3 className="text-lg font-bold mb-4 text-slate-300">Classroom Notes</h3>
          <form onSubmit={addComment} className="flex gap-2 mb-6">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add a note to the arena..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 focus:outline-none focus:border-green-500 text-sm"
            />
            <button className="bg-green-600 hover:bg-green-500 px-6 py-2 rounded-xl text-sm font-bold">Post</button>
          </form>
          <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
            {comments.map((c, i) => (
              <div key={i} className="p-3 bg-slate-800/30 border border-slate-800 rounded-lg text-sm text-slate-300">
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}