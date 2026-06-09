'use client';

import React, { useState } from 'react';

type SystemState = 'NOMINAL' | 'INITIALIZING' | 'EVALUATING' | 'DEEP_TRACE' | 'CONTAINMENT' | 'SUCCESS';

export default function CNMadAgentDashboard() {
  const [severity, setSeverity] = useState<'LOW' | 'CRITICAL'>('LOW');
  const [systemState, setSystemState] = useState<SystemState>('NOMINAL');
  const [progress, setProgress] = useState<number>(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [clusterEnv, setClusterEnv] = useState<string>('CNMad-Production-Cluster');

  const addLog = (message: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const triggerSimulation = async () => {
    setLogs([]);
    setProgress(0);
    setSystemState('INITIALIZING');
    
    addLog(`⚙️ Initializing Core Hooks on Environment: ${clusterEnv}`);
    addLog(`⚙️ Active Security Baseline Level set to: ${severity}`);
    addLog(`⚙️ Instantiating FoundryIQReasoningEngine context buffers...`);
    
    for (let p = 0; p <= 30; p += 10) {
      setProgress(p);
      await new Promise((r) => setTimeout(r, 150));
    }
    
    setSystemState('EVALUATING');
    addLog(`📡 Scanning network matrix hooks... Perimeter node check active.`);
    for (let p = 35; p <= 50; p += 5) {
      setProgress(p);
      await new Promise((r) => setTimeout(r, 100));
    }

    if (severity === 'CRITICAL') {
      setSystemState('DEEP_TRACE');
      addLog(`🚨 WARNING: HIGH-RISK INTRUSION DETECTED IN NODE VECTOR Z-4`);
      addLog(`🧠 MODE SHIFT: Allocating extended parameter depth (35B MoE Engine Active)`);
      
      const traceStages = [
        'Executing Context Isolation Sweep...',
        'Running Vector Behavioral Fingerprint Assessment...',
        'Deploying Active Border Lock Protocol...'
      ];

      for (let i = 0; i < traceStages.length; i++) {
        addLog(`🧠 [TRACE LAYER ${i + 1}/3] ${traceStages[i]}`);
        for (let step = 0; step < 2; step++) {
          setProgress((prev) => Math.min(prev + 10, 85));
          await new Promise((r) => setTimeout(r, 200));
        }
      }

      setSystemState('CONTAINMENT');
      addLog(`🛑 CRITICAL ALIGNMENT MATRIX RE-ROUTE: Shielding container...`);
      setProgress(95);
      await new Promise((r) => setTimeout(r, 400));
      
      setSystemState('SUCCESS');
      setProgress(100);
      addLog(`✅ SUCCESS: Threat container isolated. Sandbox neutralization active.`);
    } else {
      addLog(`🟢 Telemetry normal. Executing standard lightweight check pass...`);
      for (let p = 55; p <= 95; p += 10) {
        setProgress(p);
        await new Promise((r) => setTimeout(r, 100));
      }
      setSystemState('SUCCESS');
      setProgress(100);
      addLog(`✅ SUCCESS: Telemetry verification sweep complete.`);
    }
  };

  return (
    <div style={{ backgroundColor: '#0c0f12', color: '#e2e8f0', minHeight: '100vh', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* HEADER */}
        <div style={{ borderBottom: '1px solid #1e293b', paddingBottom: '20px', marginBottom: '30px' }}>
          <h1 style={{ color: '#38bdf8', fontSize: '26px', margin: '0 0 5px 0' }}>🛡️ FOUNDRY IQ SECURITY MATRIX INTERFACE</h1>
          <p style={{ color: '#94a3b8', margin: '0', fontSize: '14px' }}>Cloud Agentic Orchestration Layer & Control Unit</p>
        </div>

        {/* MIDDLE SECTION */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
          
          {/* CONTROL MODULE */}
          <div style={{ backgroundColor: '#131920', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', flex: '1', minWidth: '300px' }}>
            <h3 style={{ margin: '0 0 15px 0' }}>Simulation Setup</h3>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontSize: '11px', color: '#94a3b8', marginBottom: '5px' }}>TARGET CLUSTER</label>
              <select value={clusterEnv} onChange={(e) => setClusterEnv(e.target.value)} style={{ width: '100%', backgroundColor: '#0c0f12', border: '1px solid #334155', color: '#fff', padding: '8px', borderRadius: '4px' }}>
                <option value="CNMad-Production-Cluster">CNMad-Production-Cluster</option>
                <option value="Sandbox-Dev-Environment">Sandbox-Dev-Environment</option>
              </select>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '11px', color: '#94a3b8', marginBottom: '5px' }}>ALERT LEVEL CONTEXT</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => setSeverity('LOW')} style={{ flex: 1, padding: '8px', backgroundColor: severity === 'LOW' ? '#10b981' : '#0c0f12', color: '#fff', border: '1px solid #334155', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>🟢 LOW</button>
                <button onClick={() => setSeverity('CRITICAL')} style={{ flex: 1, padding: '8px', backgroundColor: severity === 'CRITICAL' ? '#ef4444' : '#0c0f12', color: '#fff', border: '1px solid #334155', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>🚨 CRITICAL</button>
              </div>
            </div>
            <button onClick={triggerSimulation} disabled={systemState !== 'NOMINAL' && systemState !== 'SUCCESS'} style={{ width: '100%', backgroundColor: '#38bdf8', color: '#0f172a', fontWeight: 'bold', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer' }}>
              {systemState === 'NOMINAL' || systemState === 'SUCCESS' ? '⚡ Execute Agent Loop' : '🔄 Processing...'}
            </button>
          </div>

          {/* TELEMETRY MODULE */}
          <div style={{ backgroundColor: '#131920', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', flex: '2', minWidth: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ margin: '0 0 15px 0' }}>Live Deployment Telemetry</h3>
              <div style={{ display: 'flex', gap: '15px' }}>
                <div style={{ backgroundColor: '#0c0f12', padding: '15px', borderRadius: '6px', border: '1px solid #1e293b', flex: 1 }}>
                  <span style={{ fontSize: '11px', color: '#94a3b8', display: 'block' }}>ENGINE STATE</span>
                  <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#38bdf8' }}>{systemState}</span>
                </div>
                <div style={{ backgroundColor: '#0c0f12', padding: '15px', borderRadius: '6px', border: '1px solid #1e293b', flex: 1 }}>
                  <span style={{ fontSize: '11px', color: '#94a3b8', display: 'block' }}>COMPUTE LOAD</span>
                  <span style={{ fontSize: '14px', fontWeight: 'bold' }}>{systemState === 'DEEP_TRACE' ? '88.4%' : systemState === 'NOMINAL' ? '0.0%' : '14.2%'}</span>
                </div>
              </div>
            </div>
            <div style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px' }}>
                <span>Execution Progress</span>
                <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>{progress}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: '#0c0f12', borderRadius: '4px', overflow: 'hidden', border: '1px solid #1e293b' }}>
                <div style={{ width: `${progress}%`, height: '100%', backgroundColor: systemState === 'DEEP_TRACE' ? '#ef4444' : '#38bdf8', transition: 'width 0.1s' }}></div>
              </div>
            </div>
          </div>

        </div>

        {/* CONSOLE MODULE */}
        <div style={{ backgroundColor: '#090d10', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', fontFamily: 'monospace', fontSize: '13px' }}>
          <div style={{ borderBottom: '1px solid #1e293b', paddingBottom: '8px', marginBottom: '12px', color: '#64748b' }}>⚡ CONSOLE OSTREAM STREAMING</div>
          <div style={{ minHeight: '150px', color: '#a7f3d0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {logs.length === 0 ? (
              <span style={{ color: '#475569' }}>&gt; Core engine idling. Trigger loop to capture automated trace strings...</span>
            ) : (
              logs.map((log, index) => <div key={index}>&gt; {log}</div>)
            )}
          </div>
        </div>

      </div>
    </div>
  );
}