/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Drone, Victim } from '../types';
import { 
  Activity, 
  Battery, 
  MapPin, 
  Navigation, 
  Heart, 
  AlertTriangle,
  Info
} from 'lucide-react';

interface SidebarLeftProps {
  drones: Drone[];
  victims: Victim[];
  elapsedTime: number;
  selectedDroneId: string | null;
  setSelectedDroneId: (id: string | null) => void;
}

export default function SidebarLeft({
  drones,
  victims,
  elapsedTime,
  selectedDroneId,
  setSelectedDroneId,
}: SidebarLeftProps) {
  // Calculations
  const activeDronesCount = drones.filter((d) => d.status !== 'CHARGING' && d.status !== 'IDLE').length;
  const totalDrones = drones.length;
  const rescuedCount = victims.filter((v) => v.status === 'RESOLVED').length;
  const totalVictims = victims.length;
  
  const avgBattery = Math.round(
    drones.reduce((sum, d) => sum + d.battery, 0) / drones.length
  );

  // Format elapsed seconds to clock string
  const formatSecs = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}s`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'IDLE':
        return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
      case 'EN_ROUTE':
        return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      case 'RESCUING':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 animate-pulse';
      case 'RETURNING':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'CHARGING':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      default:
        return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="w-full lg:w-[260px] shrink-0 flex flex-col gap-3 overflow-hidden max-h-full pr-1">
      {/* 1. MISSION OVERVIEW CARD */}
      <section className="hud-glass p-3 rounded-sm relative overflow-hidden flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-300 tracking-[0.2em]">Mission Overview</h3>
          <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/20 px-1.5 py-0.5 rounded border border-cyan-500/10">
            LIVE TELEMETRY
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-black/40 p-2 rounded border border-white/5 flex flex-col justify-between">
            <span className="text-slate-300 text-[9.5px] uppercase font-bold">Active Swarm</span>
            <span className="text-cyan-400 font-mono text-lg font-bold mt-0.5">
              {activeDronesCount.toString().padStart(2, '0')}<span className="text-slate-500 text-xs">/{totalDrones.toString().padStart(2, '0')}</span>
            </span>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-cyan-500 h-1 rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(6,182,212,0.8)]" 
                style={{ width: `${(activeDronesCount / totalDrones) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-black/40 p-2 rounded border border-white/5 flex flex-col justify-between">
            <span className="text-slate-300 text-[9.5px] uppercase font-bold">Rescue Targets</span>
            <span className="text-rose-500 font-mono text-lg font-bold mt-0.5">
              {rescuedCount.toString().padStart(2, '0')}<span className="text-slate-500 text-xs">/{totalVictims.toString().padStart(2, '0')}</span>
            </span>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-rose-500 h-1 rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(239,68,68,0.8)]" 
                style={{ width: `${(rescuedCount / totalVictims) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-black/40 p-2 rounded border border-white/5 flex flex-col justify-between">
            <span className="text-slate-300 text-[9.5px] uppercase font-bold">Battery Avg</span>
            <span className={`text-white font-mono text-lg font-bold mt-0.5 ${avgBattery < 35 ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}`}>
              {avgBattery}%
            </span>
            <div className="w-full bg-slate-800 h-1 rounded-full mt-2 overflow-hidden">
              <div 
                className={`h-1 rounded-full transition-all duration-300 ${avgBattery < 35 ? 'bg-rose-500' : avgBattery < 60 ? 'bg-amber-400' : 'bg-emerald-400'}`} 
                style={{ width: `${avgBattery}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-black/40 p-2 rounded border border-white/5 flex flex-col justify-between">
            <span className="text-slate-300 text-[9.5px] uppercase font-bold">Mission Time</span>
            <span className="text-cyan-400 font-mono text-lg font-bold mt-0.5">
              {formatSecs(elapsedTime)}
            </span>
            <span className="text-[8px] text-slate-600 font-mono mt-2">SIMULATION RUNTIME</span>
          </div>
        </div>
      </section>

      {/* 2. DRONE STATUS CARD */}
      <section className="hud-glass p-3 rounded-sm flex flex-col gap-3 flex-1 min-h-[150px]">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-300 tracking-[0.2em]">Drone Status Grid</h3>
          <span className="text-[9px] font-mono text-slate-500 uppercase">
            Click to Lock On
          </span>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 space-y-1.5 min-h-0">
          {drones.map((drone) => {
            const isSelected = selectedDroneId === drone.id;
            return (
              <div
                key={drone.id}
                onClick={() => setSelectedDroneId(isSelected ? null : drone.id)}
                className={`p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-950/20 border-cyan-400/60 shadow-[0_0_12px_rgba(0,240,255,0.1)]'
                    : 'bg-slate-950/30 border-slate-850 hover:bg-slate-900/40 hover:border-slate-800'
                }`}
              >
                {/* ID, Status & Battery */}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Navigation className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : 'text-slate-400'} transform rotate-45`} />
                    <span className="font-mono text-xs font-bold text-white">{drone.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${getStatusColor(drone.status)}`}>
                      {drone.status}
                    </span>
                    <span className={`font-mono text-[10px] font-bold ${drone.battery < 30 ? 'text-rose-400 animate-pulse' : 'text-slate-300'}`}>
                      {drone.battery}%
                    </span>
                  </div>
                </div>

                {/* Battery slider & Target ID */}
                <div className="flex items-center justify-between gap-4 mt-1">
                  <div className="flex-1 bg-slate-900 h-1 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        drone.battery < 30 ? 'bg-rose-500' : drone.battery < 60 ? 'bg-amber-400' : 'bg-cyan-400'
                      }`}
                      style={{ width: `${drone.battery}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase truncate max-w-[120px]">
                    {drone.targetId 
                      ? `Dest: ${drone.targetId}` 
                      : drone.status === 'CHARGING' ? 'Charging' : 'Idle Base'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. LEGEND CARD */}
      <section className="hud-glass p-3 rounded-sm flex flex-col gap-2.5">
        <div className="flex items-center border-b border-white/5 pb-1.5">
          <h3 className="text-[10px] uppercase font-black text-slate-300 tracking-[0.2em]">Map Legend</h3>
        </div>

        <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-[10px] font-bold uppercase text-slate-300">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span>Autonomous Drone</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
            </span>
            <span>Victim Target</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-slate-700 border border-slate-500 rounded-sm"></div>
            <span>Structural Hazard</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full border border-dashed border-rose-500 bg-rose-950/20"></div>
            <span>No-Fly Zone</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-cyan-400"></div>
            <span>Planned Route</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-emerald-400"></div>
            <span>Route Vector</span>
          </div>
        </div>
      </section>
    </div>
  );
}
