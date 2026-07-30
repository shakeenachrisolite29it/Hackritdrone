/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BarChart, LineChart, TrendingUp, Cpu, Award, Zap, ShieldCheck } from 'lucide-react';

export default function AnalyticsTab() {
  // SVG Custom line chart datasets
  const convergenceData = [
    { step: 0, score: 0.35 },
    { step: 1, score: 0.52 },
    { step: 2, score: 0.68 },
    { step: 3, score: 0.79 },
    { step: 4, score: 0.86 },
    { step: 5, score: 0.91 },
    { step: 6, score: 0.93 },
    { step: 7, score: 0.947 },
  ];

  return (
    <div className="space-y-6 overflow-y-auto max-h-full pr-1 p-1">
      
      {/* 1. BENTO REPORT HERO CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="hud-glass p-4 rounded-sm flex items-center gap-3 border border-white/5 bg-black/40">
          <Zap className="w-8 h-8 text-cyan-400" />
          <div className="font-mono text-xs">
            <span className="text-slate-500 block uppercase text-[9px] font-bold">SOLVER CAPACITY</span>
            <span className="text-lg font-bold text-white block">35.4% SAVINGS</span>
            <span className="text-[9px] text-emerald-400 font-bold block mt-0.5">VS. CLASSICAL SYSTEM</span>
          </div>
        </div>

        <div className="hud-glass p-4 rounded-sm flex items-center gap-3 border border-white/5 bg-black/40">
          <ShieldCheck className="w-8 h-8 text-emerald-400" />
          <div className="font-mono text-xs">
            <span className="text-slate-500 block uppercase text-[9px] font-bold">COLLISION EVENTS</span>
            <span className="text-lg font-bold text-white block">0 COLLIDERS</span>
            <span className="text-[9px] text-emerald-400 font-bold block mt-0.5">100% COLLISION FREE</span>
          </div>
        </div>

        <div className="hud-glass p-4 rounded-sm flex items-center gap-3 border border-white/5 bg-black/40">
          <Cpu className="w-8 h-8 text-purple-400" />
          <div className="font-mono text-xs">
            <span className="text-slate-500 block uppercase text-[9px] font-bold">OPTIMALITY SCORE</span>
            <span className="text-lg font-bold text-white block">0.947 COEFF</span>
            <span className="text-[9px] text-purple-400 font-bold block mt-0.5">QAOA CONVERGENCE</span>
          </div>
        </div>

        <div className="hud-glass p-4 rounded-sm flex items-center gap-3 border border-white/5 bg-black/40">
          <Award className="w-8 h-8 text-amber-400" />
          <div className="font-mono text-xs">
            <span className="text-slate-500 block uppercase text-[9px] font-bold">EXTRACTION RATE</span>
            <span className="text-lg font-bold text-white block">+33% RESCUE DELTA</span>
            <span className="text-[9px] text-amber-400 font-bold block mt-0.5">COMPLETE COGNITIVE SCHED.</span>
          </div>
        </div>
      </div>

      {/* 2. SVG CHART GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* CHART 1: QAOA CONVERGENCE RATE */}
        <div className="hud-glass p-4 rounded-sm flex flex-col gap-4 bg-black/40 border border-white/5">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em]">
              Quantum Convergence Path
            </h3>
            <span className="text-[9px] font-mono text-slate-500">OPTIMALITY COEFFICIENT VS. STEPS</span>
          </div>

          <div className="relative h-[200px] w-full flex items-center justify-center">
            {/* Draw a custom SVG line graph */}
            <svg viewBox="0 0 400 150" className="w-full h-full text-slate-700">
              {/* Grid Lines */}
              <line x1="40" y1="10" x2="380" y2="10" stroke="rgba(255,255,255,0.02)" />
              <line x1="40" y1="40" x2="380" y2="40" stroke="rgba(255,255,255,0.02)" />
              <line x1="40" y1="70" x2="380" y2="70" stroke="rgba(255,255,255,0.02)" />
              <line x1="40" y1="110" x2="380" y2="110" stroke="rgba(255,255,255,0.02)" />
              <line x1="40" y1="130" x2="380" y2="130" stroke="rgba(0, 240, 255, 0.1)" strokeWidth="1" />

              {/* Ticks & Labels */}
              <text x="15" y="15" className="fill-slate-500 font-mono text-[8px]" textAnchor="middle">1.0</text>
              <text x="15" y="75" className="fill-slate-500 font-mono text-[8px]" textAnchor="middle">0.5</text>
              <text x="15" y="133" className="fill-slate-500 font-mono text-[8px]" textAnchor="middle">0.0</text>

              <text x="40" y="145" className="fill-slate-600 font-mono text-[8px]" textAnchor="middle">Step 0</text>
              <text x="150" y="145" className="fill-slate-600 font-mono text-[8px]" textAnchor="middle">Step 3</text>
              <text x="260" y="145" className="fill-slate-600 font-mono text-[8px]" textAnchor="middle">Step 5</text>
              <text x="370" y="145" className="fill-slate-600 font-mono text-[8px]" textAnchor="middle">Step 7</text>

              {/* Area Under Curve */}
              <path
                d="M 40 130 
                   L 87 90 
                   L 134 78 
                   L 181 50 
                   L 228 35 
                   L 275 22 
                   L 322 18 
                   L 370 15 
                   L 370 130 Z"
                fill="url(#area-grad)"
              />

              {/* Line graph */}
              <path
                d="M 40 130 
                   Q 87 90 134 78 
                   T 228 35 
                   T 322 18 
                   T 370 15"
                fill="none"
                stroke="#00f0ff"
                strokeWidth="2"
                strokeLinecap="round"
                className="glow-blue"
              />

              {/* Data circles */}
              <circle cx="40" cy="130" r="3.5" fill="#00f0ff" stroke="#03060f" strokeWidth="1" />
              <circle cx="134" cy="78" r="3.5" fill="#00f0ff" stroke="#03060f" strokeWidth="1" />
              <circle cx="228" cy="35" r="3.5" fill="#00f0ff" stroke="#03060f" strokeWidth="1" />
              <circle cx="322" cy="18" r="3.5" fill="#00f0ff" stroke="#03060f" strokeWidth="1" />
              <circle cx="370" cy="15" r="4.5" fill="#00ff66" stroke="#03060f" strokeWidth="1" />

              {/* Gradients */}
              <defs>
                <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* CHART 2: QUANTUM VS CLASSICAL EFFICIENCY BAR CHART */}
        <div className="hud-glass p-4 rounded-sm flex flex-col gap-4 bg-black/40 border border-white/5">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em]">
              Resource Metric Efficiency
            </h3>
            <span className="text-[9px] font-mono text-slate-500">QUANTUM SAVINGS INDEX</span>
          </div>

          <div className="relative h-[200px] w-full flex flex-col justify-around font-mono text-xs">
            {/* Travel Distance Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[9px] font-bold">
                <span className="text-slate-400">FLIGHT PATH TRAVEL DISTANCE (KM)</span>
                <span className="text-slate-400">
                  Classical: <span className="text-slate-300">114.5</span> | Quantum: <span className="text-emerald-400 font-bold">76.2 (-33%)</span>
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-slate-600 h-full rounded-full" style={{ width: '100%' }}></div>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-cyan-500 h-full rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{ width: '66%' }}></div>
                </div>
              </div>
            </div>

            {/* Energy Consumption Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[9px] font-bold">
                <span className="text-slate-400">ENERGY STORAGE EXPENDED (KWH)</span>
                <span className="text-slate-400">
                  Classical: <span className="text-slate-300">4.8</span> | Quantum: <span className="text-emerald-400 font-bold">3.1 (-35%)</span>
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-slate-600 h-full rounded-full" style={{ width: '100%' }}></div>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-cyan-500 h-full rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{ width: '64%' }}></div>
                </div>
              </div>
            </div>

            {/* Rescue Success Timeline */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[9px] font-bold">
                <span className="text-slate-400">MISSION COMPLETED DURATION (MIN)</span>
                <span className="text-slate-400">
                  Classical: <span className="text-slate-300">48.2</span> | Quantum: <span className="text-emerald-400 font-bold">29.4 (-39%)</span>
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-slate-600 h-full rounded-full" style={{ width: '100%' }}></div>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-cyan-500 h-full rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{ width: '61%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
