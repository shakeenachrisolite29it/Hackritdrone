/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { 
  BrainCircuit, 
  Atom, 
  BarChart4, 
  Terminal, 
  Gauge, 
  TrendingUp, 
  Zap, 
  Compass,
  AlertCircle
} from 'lucide-react';
import { Drone, Victim, LogEntry, SimulationStats } from '../types';

interface SidebarRightProps {
  drones: Drone[];
  victims: Victim[];
  logs: LogEntry[];
  stats: SimulationStats;
  selectedDroneId: string | null;
}

export default function SidebarRight({
  drones,
  victims,
  logs,
  stats,
  selectedDroneId,
}: SidebarRightProps) {
  const logEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll logs
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Determine which victim to show in the AI card
  const selectedDrone = drones.find((d) => d.id === selectedDroneId);
  const activeVictim = selectedDrone?.targetId 
    ? victims.find((v) => v.id === selectedDrone.targetId)
    : victims.find((v) => v.status === 'UNRESOLVED'); // fall back to first unresolved

  return (
    <div className="w-full lg:w-[260px] shrink-0 flex flex-col gap-3 overflow-y-auto max-h-full pl-1 pr-1 pb-4 scrollbar-thin">
      
      {/* 1. AI DECISION ENGINE CARD */}
      <section className="hud-glass p-3 rounded-sm flex flex-col gap-3 relative">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-300 tracking-[0.2em]">AI Decision Engine</h3>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-500/10">
            PREDICTOR
          </span>
        </div>

        <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between">
          <span>COGNITIVE FOCUS:</span>
          <span className="text-white font-bold uppercase">
            {selectedDrone ? `${selectedDrone.id} target` : 'Global Priority'}
          </span>
        </div>

        {activeVictim ? (
          <div className="space-y-2.5">
            <div className="bg-black/40 p-3 rounded border border-white/5 relative overflow-hidden">
              <div className="text-xs font-bold text-slate-100 flex items-center justify-between">
                <span>{activeVictim.id} – {activeVictim.name}</span>
                <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                  activeVictim.severity === 'CRITICAL' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                  activeVictim.severity === 'SEVERE' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                  'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                }`}>
                  {activeVictim.severity}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                Optimized rescue dispatch calculations based on quantum objective parameters.
              </p>
            </div>

            <div className="space-y-2 text-[10px] font-mono">
              <div className="flex justify-between items-center">
                <span className="text-slate-350 uppercase font-bold text-[9px]">Threat Analysis</span>
                <span className="text-rose-400 font-extrabold">{activeVictim.threatLevel}%</span>
              </div>
              <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-rose-500 h-1 rounded-full" 
                  style={{ width: `${activeVictim.threatLevel}%` }}
                ></div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-350 uppercase font-bold text-[9px]">Structural Collapse Risk</span>
                <span className="text-amber-400 font-extrabold">{activeVictim.structuralCollapseRisk}%</span>
              </div>
              <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-400 h-1 rounded-full" 
                  style={{ width: `${activeVictim.structuralCollapseRisk}%` }}
                ></div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-white/5">
                <div>
                  <span className="text-[8.5px] text-slate-300 uppercase block font-black">Battery Needed</span>
                  <span className="text-cyan-400 font-extrabold text-xs">
                    ~{Math.round(activeVictim.threatLevel * 0.35)}% CAP
                  </span>
                </div>
                <div>
                  <span className="text-[8.5px] text-slate-300 uppercase block font-black">Weather Risk</span>
                  <span className="text-emerald-400 font-extrabold text-xs uppercase">LOW IMPACT</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-6 text-center text-slate-500 text-xs font-mono">
            No active targets remaining.<br />All zones cleared.
          </div>
        )}
      </section>
      {/* 2. CLASSICAL VS QUANTUM BENCHMARK CARD */}
      <section className="hud-glass p-3 rounded-sm flex flex-col gap-2.5 shrink-0">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-350 tracking-[0.2em]">Classical vs Quantum</h3>
          <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/30 px-1.5 py-0.5 rounded border border-cyan-500/20 font-black animate-pulse">
            QAOA SOLVER
          </span>
        </div>

        <div className="space-y-3">
          {[
            { metric: 'Completion Rate', classical: '75%', quantum: '100%', classicalVal: 75, quantumVal: 100, improvement: '+25% Rescues' },
            { metric: 'Path Efficiency', classical: '82.4%', quantum: '94.7%', classicalVal: 82.4, quantumVal: 94.7, improvement: '+12.3% Speed' },
            { metric: 'Collision Avoidance', classical: '91.0%', quantum: '99.9%', classicalVal: 91, quantumVal: 99.9, improvement: '+8.9% Safe' },
            { metric: 'Battery Saved', classical: '68.5%', quantum: '89.2%', classicalVal: 68.5, quantumVal: 89.2, improvement: '+20.7% Power' },
            { metric: 'Solve Latency', classical: '145ms', quantum: '12ms', classicalVal: 15, quantumVal: 92, improvement: '12x Faster' },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1 text-[10px] font-mono">
              <div className="flex justify-between items-center font-bold">
                <span className="text-slate-300 text-[9px] uppercase tracking-wider">{item.metric}</span>
                <span className="text-emerald-400 font-extrabold text-[8.5px] bg-emerald-950/40 px-1 py-0.2 rounded border border-emerald-500/20">
                  {item.improvement}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[9px] text-slate-400">
                <div className="flex flex-col gap-0.5">
                  <div className="flex justify-between text-slate-500">
                    <span>Classical:</span>
                    <span className="font-bold text-slate-300">{item.classical}</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1 rounded overflow-hidden">
                    <div className="bg-slate-500 h-full" style={{ width: `${item.classicalVal}%` }}></div>
                  </div>
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex justify-between text-cyan-500">
                    <span>Quantum:</span>
                    <span className="font-bold text-cyan-300">{item.quantum}</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1 rounded overflow-hidden">
                    <div className="bg-cyan-500 h-full shadow-[0_0_4px_rgba(6,182,212,0.5)]" style={{ width: `${item.quantumVal}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="hud-glass p-3 rounded-sm flex flex-col gap-2 flex-1 min-h-[100px]">
        <div className="flex items-center justify-between border-b border-white/5 pb-1.5 shrink-0">
          <h3 className="text-[10px] uppercase font-black text-slate-400 tracking-[0.1em]">Event Log</h3>
          <span className="h-1 w-1 rounded-full bg-cyan-400 animate-ping"></span>
        </div>

        {/* Scrollable logs terminal */}
        <div className="flex-1 overflow-y-auto bg-black/40 p-2 rounded border border-white/5 font-mono text-[9px] leading-relaxed space-y-1.5 min-h-0">
          {logs.map((log) => {
            let typeColor = 'text-slate-400';
            if (log.type === 'success') typeColor = 'text-emerald-400';
            if (log.type === 'warning') typeColor = 'text-amber-400';
            if (log.type === 'error') typeColor = 'text-rose-400 font-bold';
            if (log.type === 'quantum') typeColor = 'text-cyan-400 font-semibold';

            return (
              <div key={log.id} className="border-b border-slate-950 pb-1 opacity-85 hover:opacity-100">
                <span className="text-slate-600 mr-1">[{log.timestamp}]</span>
                <span className="text-cyan-500 mr-1 font-semibold">{log.sender}:</span>
                <span className={typeColor}>{log.message}</span>
              </div>
            );
          })}
          <div ref={logEndRef} />
        </div>
      </section>
    </div>
  );
}
