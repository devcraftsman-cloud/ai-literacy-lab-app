"use client";
import React, { useState, useEffect } from 'react';

export default function HumanGenesisArena() {
  // --- 1. THE MEMORY BANK (STATES) ---
  const [note, setNote] = useState("");
  const [notesList, setNotesList] = useState<string[]>([]);

  // --- 2. THE MILESTONE LOGIC ---
  const calculateDays = (dateString: string) => {
    const start = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - start.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  };
  const sobrietyDays = calculateDays("2025-07-01");

  // --- 3. LOAD FROM STORAGE ON WAKE-UP ---
  useEffect(() => {
    const memory = localStorage.getItem("human_genesis_history");
    if (memory) {
      try {
        setNotesList(JSON.parse(memory));
      } catch (e) {
        console.error("Memory reset.");
      }
    }
  }, []);

  // --- 4. THE POST FUNCTION ---
  const handlePost = () => {
    if (note.trim() !== "") {
      const updatedList = [note, ...notesList];
      setNotesList(updatedList);
      localStorage.setItem("human_genesis_history", JSON.stringify(updatedList));
      setNote(""); 
    }
  };

  return (
    <div style={{ backgroundColor: '#050a18', color: '#fff', minHeight: '100vh', padding: '3rem 2rem', fontFamily: 'sans-serif', backgroundImage: 'radial-gradient(circle at top right, #0f172a, #050a18)' }}>
      
      {/* Header */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', margin: 0, opacity: 0.9 }}>The Artificial <span style={{ fontWeight: '300', color: '#94a3b8' }}>Human</span></h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid #1e293b', padding: '0.5rem 1.2rem', borderRadius: '100px', fontSize: '0.8rem' }}>
            <span style={{ color: '#22c55e' }}>●</span> Status: {sobrietyDays} Days Sobriety Uptime
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', background: 'rgba(15, 23, 42, 0.2)', border: '1px solid rgba(30, 41, 59, 0.5)', borderRadius: '24px', padding: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ color: '#22c55e', fontSize: '1.8rem', fontWeight: '600', margin: 0 }}>Arena: [Human Genesis]</h2>
          <button style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '0.5rem 1.25rem', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.75rem' }}>LIVE EVENT</button>
        </div>

        {/* Faculty Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
          <FacultyCard name="Pilotius" role="PROFESSOR / WARDEN" quote="AI Architect & System Guardrail." />
          <FacultyCard name="Co-EVERYTHING" role="HQT" quote="The Weaver: Automating physical structures." />
          <FacultyCard name="The Skeptic" role="STUDENT" quote="Analyzing logic for flaws." status="Idle" />
          <FacultyCard name="The Visionary" role="STUDENT" quote="Mapping the 2027 landscape." />
        </div>

        {/* --- THE NEW UPGRADE SANDBOX INTEGRATION SLOT --- */}
        <RepositorySandbox />

        {/* Notes Section */}
        <div style={{ marginTop: '3.5rem', borderTop: '1px solid rgba(30, 41, 59, 0.3)', paddingTop: '2rem' }}>
          <h3 style={{ color: '#475569', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '1.25rem', textTransform: 'uppercase' }}>Classroom Notes</h3>
          
          <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1.5rem' }}>
            {notesList.map((msg, idx) => (
              <div key={idx} style={{ background: 'rgba(34, 197, 94, 0.05)', borderLeft: '3px solid #22c55e', padding: '1rem', borderRadius: '8px', marginBottom: '0.8rem', color: '#22c55e', fontSize: '0.9rem', fontStyle: 'italic' }}>
                "{msg}"
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <input 
              type="text" 
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Post a message to the faculty..." 
              style={{ flex: 1, background: '#020617', border: '1px solid #1e293b', padding: '1.2rem', borderRadius: '12px', color: '#fff' }} 
            />
            <button onClick={handlePost} style={{ background: '#22c55e', color: '#fff', border: 'none', padding: '0 2.5rem', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- FACULTY CARD COMPONENT WITH WORKING HEARTS ---
function FacultyCard({ name, role, quote, status = "Active" }: any) {
  const [likes, setLikes] = useState(0);

  return (
    <div style={{ background: 'rgba(2, 6, 23, 0.4)', border: '1px solid #1e293b', padding: '1.5rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 'bold' }}>{name}</h4>
        <p style={{ color: '#475569', fontSize: '0.6rem', fontWeight: 'bold', margin: '0.3rem 0 1rem 0', textTransform: 'uppercase' }}>{role}</p>
        <p style={{ fontSize: '0.75rem', color: '#94a3b8', fontStyle: 'italic' }}>"{quote}"</p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
        <button 
          onClick={() => setLikes(likes + 1)}
          style={{ background: 'rgba(30, 41, 59, 0.4)', border: '1px solid #1e293b', color: '#fff', padding: '0.4rem 0.7rem', borderRadius: '6px', fontSize: '0.7rem', cursor: 'pointer' }}
        >
          ❤️ {likes}
        </button>
        <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: status === 'Active' ? '#22c55e' : '#64748b' }}>{status}</span>
      </div>
    </div>
  );
}

// --- THE REPOSITORY SANDBOX COMPONENT EXPORT ---
function RepositorySandbox() {
  const [stats] = useState({
    smoke_free_streak: 115,
    morning_pushups: 46,
    porsche_mode: "manual"
  });

  const [code, setCode] = useState(
    `// TAH Web Sandbox Engine\n// Use: stats.morning_pushups\n\nif (stats.morning_pushups >= 46) {\n  console.log("CHASSIS REWARDS: NEW PERSONAL RECORD ACTIVE.");\n}`
  );
  const [output, setOutput] = useState("Console hot. Ready for logic injection...");

  const handleExecute = () => {
    let capturedLogs: string[] = [];
    const mockConsole = { log: (msg: any) => capturedLogs.push(String(msg)) };
    try {
      const runner = new Function('stats', 'console', code);
      runner(stats, mockConsole);
      setOutput(capturedLogs.join('\n') || "Logic compiled cleanly.");
    } catch (err: any) {
      setOutput(`SYSTEM_ERR: ${err.message}`);
    }
  };

  return (
    <div style={{ width: '100%', backgroundColor: 'rgba(13, 21, 39, 0.6)', border: '1px solid #1e293b', borderRadius: '12px', padding: '1.5rem', marginTop: '2rem', fontFamily: 'monospace', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
      <h3 style={{ color: '#39ff14', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.1em', marginBottom: '1rem', textTransform: 'uppercase', margin: 0 }}>
        Arena: [Repository Code-Drop Sandbox]
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
        <div>
          <span style={{ color: '#475569', fontSize: '10px', display: 'block', marginBottom: '0.25rem' }}>INJECTOR_CANVAS (JS)</span>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ width: '100%', boxSizing: 'border-box', h: '160px', height: '160px', backgroundColor: '#070b14', color: '#e2e8f0', p: '0.75rem', padding: '0.75rem', borderRadius: '6px', border: '1px solid #1e293b', resize: 'none', fontSize: '0.75rem', fontFamily: 'monospace' }}
          />
        </div>
        <div>
          <span style={{ color: '#475569', fontSize: '10px', display: 'block', marginBottom: '0.25rem' }}>ACTIVE_CONSOLE_FEED</span>
          <pre style={{ width: '100%', boxSizing: 'border-box', height: '160px', backgroundColor: '#030712', color: '#00ffff', padding: '0.75rem', borderRadius: '6px', border: '1px solid #1e293b', overflowY: 'auto', fontSize: '0.75rem', margin: 0, fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
            {output}
          </pre>
        </div>
      </div>
      <button
        onClick={handleExecute}
        style={{ width: '100%', marginTop: '1rem', backgroundColor: '#39ff14', color: '#000', fontWeight: 'bold', py: '0.5rem', padding: '0.5rem 0', borderRadius: '6px', fontSize: '0.75rem', uppercase: 'uppercase', textTransform: 'uppercase', letterSpacing: '0.1em', border: 'none', cursor: 'pointer' }}
      >
        Execute_Logic
      </button>
    </div>
  );
}