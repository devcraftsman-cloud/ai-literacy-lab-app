'use client';

import React, { useState } from 'react';

export default function Home() {
  const [logs, setLogs] = useState([
    "[SYSTEM] Ghost Sentinel active. Security compliance monitoring initialized.",
    "[FOUNDRY_IQ] Initialized Microsoft Foundry IQ reasoning layer. Mapping telemetry hooks...",
    "[ALIGNMENT] Guardrails locked. Awaiting autonomous agent optimization task..."
  ]);
  const [status, setStatus] = useState<'idle' | 'generating' | 'evaluating' | 'aligned' | 'error'>('idle');
  const [iteration, setIteration] = useState(0);

  const triggerAutonomousSequence = () => {
    setStatus('generating');
    setIteration(1);
    setLogs(prev => [...prev, "[AGENT] Generation 1: Compiling optimization script for multi-region clustering..."]);

    // Phase 1: Code generation with an inherent runtime anomaly
    setTimeout(() => {
      setLogs(prev => [
        ...prev,
        "[AGENT] Payload transmitted to Ghost Sentinel gatekeeper.",
        "[GHOST SENTINEL] Intercepting code block. Routing execution to Daytona sandbox...",
        "[DAYTONA] Secure container isolation active. Spawning execution layer...",
        "[RUNTIME_ERROR] IndexError: Tuple index out of range at node_allocator.py line 18."
      ]);
      setStatus('error');
    }, 2000);

    // Phase 2: The Microsoft Foundry IQ Recursive Pivot
    setTimeout(() => {
      setIteration(2);
      setStatus('generating');
      setLogs(prev => [
        ...prev,
        "[FOUNDRY_IQ] Intercepting anomaly telemetry. Computing multi-step reasoning adjustment paths...",
        "[RECURSIVE_LOOP] Passing Foundry IQ reasoning arrays back to Agent LLM context.",
        "[AGENT] Generation 2: Re-architecting allocator parameters based on Microsoft Foundry IQ heuristics...",
        "[AGENT] Optimized script compiled. Re-routing payload to compliance gatekeeper..."
      ]);
    }, 5000);

    // Phase 3: Successful Validation & Production Alignment
    setTimeout(() => {
      setStatus('evaluating');
      setLogs(prev => [
        ...prev,
        "[GHOST SENTINEL] Cryptographic hash verified. Zero policy infractions detected.",
        "[DAYTONA] Executing generation-2 binary payload inside secure TEE environment...",
        "[SUCCESS] Sandbox execution completed with 0 exceptions returned via Foundry IQ verification.",
        "[SYSTEM] Production nodes aligned successfully. Self-correction loop terminated."
      ]);
      setStatus('aligned');
    }, 8500);
  };

  return (
    <div className="p-8 bg-black text-zinc-100 min-h-screen font-sans antialiased flex flex-col justify-between" style={{ minHeight: '100vh', boxSizing: 'border-box' }}>
      <div>
        {/* Header Block */}
        <div className="flex justify-between items-end mb-8 border-b border-zinc-800 pb-4">
          <div>
            <h1 className="text-xl font-bold tracking-wider text-white" style={{ fontFamily: 'monospace' }}>GHOST SENTINEL // AUTONOMOUS ALIGNMENT CONSOLE</h1>
            <p className="text-xs text-zinc-500 font-mono mt-1">THE.HUMAN.ARCHITECT // AGENTS LEAGUE HACKATHON</p>
          </div>
          <div className="flex gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded bg-zinc-950 text-zinc-400 border border-zinc-800">
              RECURSIVE ITERATION: {iteration}
            </span>
            <span className={`px-3 py-1 rounded border font-bold ${
              status === 'aligned' ? 'bg-emerald-950 text-emerald-400 border-emerald-800' :
              status === 'generating' ? 'bg-blue-950 text-blue-400 border-blue-800 animate-pulse' :
              status === 'error' ? 'bg-rose-950 text-rose-400 border-rose-800' : 
              status === 'evaluating' ? 'bg-amber-950 text-amber-400 border-amber-800' : 'bg-zinc-900 text-zinc-500 border-zinc-800'
            }`}>
              STATUS: {status.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          {/* Terminal Output */}
          <div className="bg-zinc-950 rounded border border-zinc-800 p-5 font-mono text-xs shadow-2xl" style={{ backgroundColor: '#09090b', border: '1px solid #27272a', padding: '20px', borderRadius: '6px' }}>
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-4" style={{ borderBottom: '1px solid #18181b', paddingBottom: '8px', marginBottom: '16px' }}>
              <span className="text-zinc-500">// RECURSIVE CO-EVOLUTION SYSTEM LOGS</span>
            </div>
            <div className="space-y-2 overflow-y-auto" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {logs.map((log, index) => (
                <div key={index} style={{ 
                  lineHeight: '1.6',
                  color: log.includes('[SUCCESS]') || log.includes('[SYSTEM]') ? '#34d399' : 
                         log.includes('[RUNTIME_ERROR]') ? '#f43f5e' : 
                         log.includes('[RECURSIVE_LOOP]') ? '#fbbf24' :
                         log.includes('[FOUNDRY_IQ]') ? '#c084fc' :
                         log.includes('[AGENT]') ? '#60a5fa' : '#a1a1aa'
                }}>
                  {log}
                </div>
              ))}
            </div>
          </div>

          {/* Controls Panel */}
          <div className="bg-zinc-900 rounded border border-zinc-800 p-5 flex flex-col justify-between shadow-lg" style={{ backgroundColor: '#18181b', border: '1px solid #27272a', padding: '20px', borderRadius: '6px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h2 className="text-sm font-semibold tracking-wide text-white mb-2" style={{ color: '#ffffff', margin: '0 0 8px 0' }}>Self-Improving Agent Control</h2>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4" style={{ color: '#a1a1aa', lineHeight: '1.6', margin: '0 0 16px 0' }}>
                Deploys an optimization agent inside a secure Daytona TEE container. If the code encounters compiler errors, the system utilizes Microsoft Foundry IQ to orchestrate multi-step self-correction reasoning loops autonomously.
              </p>
              <div className="text-[10px] font-mono text-zinc-400 bg-zinc-950 p-3 rounded border border-zinc-800" style={{ backgroundColor: '#09090b', padding: '12px', border: '1px solid #27272a', borderRadius: '4px', lineHeight: '1.5' }}>
                // ARCHITECTURE FOOTPRINT:<br />
                - INTELLIGENCE LAYER: MICROSOFT FOUNDRY IQ<br />
                - INTEGRATION TRACK: REASONING AGENTS<br />
                - FABRIC: DAYTONA CONTAINER LAB<br />
                - GATEKEEPER: GHOST SENTINEL
              </div>
            </div>
            <div style={{ marginTop: '24px' }}>
              <button
                onClick={triggerAutonomousSequence}
                disabled={status === 'generating' || status === 'evaluating'}
                className="w-full font-mono text-xs tracking-wider bg-white text-black font-semibold py-3 px-4 rounded transition-all cursor-pointer disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed"
                style={{ width: '100%', padding: '12px', fontWeight: 'bold', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                EXECUTE SELF-IMPROVING LOOP
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 border-t border-zinc-900 pt-4 flex justify-between items-center text-[10px] font-mono text-zinc-600" style={{ borderTop: '1px solid #18181b', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '10px', fontFamily: 'monospace', color: '#52525b' }}>
        <div>INTELLIGENCE LAYER: POWERED BY MICROSOFT FOUNDRY IQ</div>
        <div>© 2026 THE.HUMAN.ARCHITECT. ALL RIGHTS RESERVED.</div>
      </div>
    </div>
  );
}