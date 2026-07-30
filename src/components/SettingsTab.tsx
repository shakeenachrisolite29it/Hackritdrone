/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sliders, Settings, Radio, Sparkles, Shield, Volume2, VolumeX, Save } from 'lucide-react';

interface SettingsTabProps {
  speedFactor: number;
  setSpeedFactor: (val: number) => void;
  batteryDegradation: number;
  setBatteryDegradation: (val: number) => void;
  qaoaLayers: number;
  setQaoaLayers: (val: number) => void;
  collisionBuffer: number;
  setCollisionBuffer: (val: number) => void;
  onAddLog: (sender: string, message: string, type: 'info' | 'success' | 'warning' | 'error' | 'quantum') => void;
}

export default function SettingsTab({
  speedFactor,
  setSpeedFactor,
  batteryDegradation,
  setBatteryDegradation,
  qaoaLayers,
  setQaoaLayers,
  collisionBuffer,
  setCollisionBuffer,
  onAddLog,
}: SettingsTabProps) {
  const [avoidanceMode, setAvoidanceMode] = useState<'DEFENSIVE' | 'OPTIMAL' | 'STRICT' | 'AGGRESSIVE'>('OPTIMAL');
  const [audioEnabled, setAudioEnabled] = useState(false);

  const handleSaveSettings = () => {
    onAddLog('SYSTEM', `Orchestrator variables saved. Speed: ${speedFactor}x | Battery Discharge: ${batteryDegradation}x | QAOA Depth: ${qaoaLayers}`, 'success');
    onAddLog('QAOA', `Re-seeding quantum registers with depth p = ${qaoaLayers}`, 'quantum');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 overflow-y-auto max-h-full pr-1 p-1">
      
      {/* CARD 1: CORE SIMULATOR PROPULSION & THERMAL WEIGHTS */}
      <div className="hud-glass p-4 rounded-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em]">
            Swarm Propulsion & Avionics
          </h3>
        </div>

        <div className="space-y-4 font-mono text-xs">
          {/* Speed multiplier slider */}
          <div className="space-y-1.5 bg-black/40 p-3 rounded-sm border border-white/5">
            <div className="flex justify-between items-center text-[9px] font-bold">
              <span className="text-slate-400 uppercase">Drone Propulsion Velocity Factor</span>
              <span className="text-cyan-400 font-bold">{speedFactor.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="3.0"
              step="0.2"
              value={speedFactor}
              onChange={(e) => setSpeedFactor(Number(e.target.value))}
              className="w-full accent-cyan-400 h-1 bg-slate-800 rounded cursor-pointer"
            />
            <span className="text-[9px] text-slate-600 block leading-tight">
              Tweak drone movement speed on grid coordinates. Higher speed drains battery cell reserves faster.
            </span>
          </div>

          {/* Battery depletion weight slider */}
          <div className="space-y-1.5 bg-black/40 p-3 rounded-sm border border-white/5">
            <div className="flex justify-between items-center text-[9px] font-bold">
              <span className="text-slate-400 uppercase">Solid State Discharge Rate</span>
              <span className="text-cyan-400 font-bold">{batteryDegradation.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={batteryDegradation}
              onChange={(e) => setBatteryDegradation(Number(e.target.value))}
              className="w-full accent-cyan-400 h-1 bg-slate-800 rounded cursor-pointer"
            />
            <span className="text-[9px] text-slate-600 block leading-tight">
              Simulates ambient sub-zero temperatures or heavy search cargoes, increasing fuel cell consumption weights.
            </span>
          </div>
        </div>
      </div>

      {/* CARD 2: QUANTUM SCHEDULER & LIDAR SAFETY */}
      <div className="hud-glass p-4 rounded-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em]">
            Quantum Register & Safety Buffer
          </h3>
        </div>

        <div className="space-y-4 font-mono text-xs">
          {/* QAOA Layer depth selection */}
          <div className="space-y-1.5 bg-black/40 p-3 rounded-sm border border-white/5">
            <div className="flex justify-between items-center text-[9px] font-bold">
              <span className="text-slate-400 uppercase">QAOA Solver Depth Layer (p)</span>
              <span className="text-cyan-400 font-bold">{qaoaLayers} Layers</span>
            </div>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={qaoaLayers}
              onChange={(e) => setQaoaLayers(Number(e.target.value))}
              className="w-full accent-cyan-400 h-1 bg-slate-800 rounded cursor-pointer"
            />
            <span className="text-[9px] text-slate-600 block leading-tight">
              Increasing optimization depths yields higher optimality score convergence but demands heavier computing clockcycles.
            </span>
          </div>

          {/* Collision buffer range */}
          <div className="space-y-1.5 bg-black/40 p-3 rounded-sm border border-white/5">
            <div className="flex justify-between items-center text-[9px] font-bold">
              <span className="text-slate-400 uppercase">LIDAR Collision Buffer Boundary</span>
              <span className="text-cyan-400 font-bold">{collisionBuffer} meters</span>
            </div>
            <input
              type="range"
              min="5"
              max="25"
              step="5"
              value={collisionBuffer}
              onChange={(e) => setCollisionBuffer(Number(e.target.value))}
              className="w-full accent-cyan-400 h-1 bg-slate-800 rounded cursor-pointer"
            />
            <span className="text-[9px] text-slate-600 block leading-tight">
              Configures safety stand-off radius around hazardous buildings or powerline corridors.
            </span>
          </div>

          {/* Multi Mode Selector and Audio Alerts toggle */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="space-y-1 bg-black/40 p-2.5 rounded-sm border border-white/5">
              <span className="text-slate-500 uppercase font-bold text-[8px] block mb-1">AVOIDANCE METHOD</span>
              <select
                value={avoidanceMode}
                onChange={(e) => setAvoidanceMode(e.target.value as any)}
                className="w-full bg-slate-950 border border-white/5 p-1.5 rounded-sm text-cyan-400 focus:outline-none focus:border-cyan-500 cursor-pointer text-[10px] font-mono"
              >
                <option value="DEFENSIVE">DEFENSIVE</option>
                <option value="OPTIMAL">OPTIMAL</option>
                <option value="STRICT">STRICT AVOIDANCE</option>
                <option value="AGGRESSIVE">AGGRESSIVE PASS</option>
              </select>
            </div>

            <div className="space-y-1 bg-black/40 p-2.5 rounded-sm border border-white/5 flex flex-col justify-between">
              <span className="text-slate-500 uppercase font-bold text-[8px] block">AUDIBLE HUD COGNITION</span>
              <button
                onClick={() => setAudioEnabled(!audioEnabled)}
                className={`flex items-center justify-center gap-1.5 py-1 px-3 rounded-sm text-[10px] cursor-pointer transition-all uppercase tracking-wider font-bold ${
                  audioEnabled 
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold' 
                    : 'bg-slate-900 border border-white/5 text-slate-500'
                }`}
              >
                {audioEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>HUD SPEECH: ACTIVE</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>HUD SILENT</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-white/5">
            <button
              onClick={handleSaveSettings}
              className="w-full cursor-pointer bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 py-2.5 rounded-sm font-bold text-xs transition-all flex items-center justify-center gap-2 uppercase tracking-wider shadow-[0_0_10px_rgba(6,182,212,0.05)]"
            >
              <Save className="w-3.5 h-3.5" />
              Commit Parameters
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
