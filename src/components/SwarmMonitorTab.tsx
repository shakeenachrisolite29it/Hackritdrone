/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  Radio, 
  Battery, 
  Navigation, 
  Compass, 
  Activity, 
  Cpu, 
  Signal, 
  Gauge, 
  TrendingDown,
  ChevronRight
} from 'lucide-react';
import { Drone } from '../types';

interface SwarmMonitorTabProps {
  drones: Drone[];
}

export default function SwarmMonitorTab({ drones }: SwarmMonitorTabProps) {
  // Simulate minor fluctuations in signal and altimeter for realism
  const [noise, setNoise] = useState({
    signal: [98, 97, 95, 99, 94, 96],
    altimeter: [45, 45, 45, 45, 45, 45],
    temp: [38, 37, 39, 36, 40, 38]
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setNoise({
        signal: drones.map(() => Math.floor(Math.random() * 8) + 92),
        altimeter: drones.map((d) => {
          if (d.status === 'IDLE' || d.status === 'CHARGING') return 0;
          return Math.floor(Math.sin(Date.now() / 2000) * 3) + 45; // fluctuate around 45m cruise
        }),
        temp: drones.map(() => Math.floor(Math.random() * 4) + 36)
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [drones]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'IDLE': return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
      case 'EN_ROUTE': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      case 'RESCUING': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 animate-pulse';
      case 'RETURNING': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'CHARGING': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="space-y-4 overflow-y-auto max-h-full pr-1 p-1">
      {/* 1. SECTOR RADIO STATUS OVERLAYS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
        <div className="hud-glass p-3 rounded-sm flex items-center justify-between font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            <div>
              <span className="text-slate-500 text-[9px] block font-bold">COMM LINK LAYER</span>
              <span className="text-slate-100 font-bold">5.8 GHz DSSS SECURE MESH</span>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
            OPTIMAL (100%)
          </span>
        </div>

        <div className="hud-glass p-3 rounded-sm flex items-center justify-between font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <Signal className="w-4 h-4 text-cyan-400" />
            <div>
              <span className="text-slate-500 text-[9px] block font-bold">SATELLITE GIS FIX</span>
              <span className="text-slate-100 font-bold">RTK GNSS QUAD-BAND</span>
            </div>
          </div>
          <span className="text-[10px] text-cyan-400 bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-500/30 font-bold">
            LATENCY &lt;2ms
          </span>
        </div>

        <div className="hud-glass p-3 rounded-sm flex items-center justify-between font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <div>
              <span className="text-slate-500 text-[9px] block font-bold">COLLISION AI BUFFER</span>
              <span className="text-slate-100 font-bold">LIDAR FLIGHT SHIELD</span>
            </div>
          </div>
          <span className="text-[10px] text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
            ARMED
          </span>
        </div>
      </div>

      {/* 2. SWARM INDIVIDUAL COMPONENT CARDS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {drones.map((drone, idx) => {
          const droneSignal = noise.signal[idx] || 96;
          const droneAlt = noise.altimeter[idx] || 0;
          const droneTemp = noise.temp[idx] || 38;

          return (
            <div
              key={drone.id}
              className="hud-glass p-4 rounded-sm bg-gradient-to-br from-slate-950 to-slate-900/40 border border-white/5 flex flex-col gap-4 relative overflow-hidden"
            >
              {/* Corner ambient glow */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl"></div>

              {/* Card Header */}
              <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-sm bg-cyan-950/20 border border-cyan-500/20 flex items-center justify-center font-bold font-mono text-xs text-cyan-400">
                    {drone.id.split('-')[1]}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xs text-white">{drone.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono text-[8px] text-slate-500 uppercase">TELEMETRY ID: {drone.id}</span>
                    </div>
                  </div>
                </div>

                <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-sm border ${getStatusColor(drone.status)}`}>
                  {drone.status}
                </span>
              </div>

              {/* Central Grid of Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 font-mono text-xs">
                {/* Coordinates */}
                <div className="bg-black/40 p-2.5 rounded border border-white/5">
                  <span className="text-[8px] text-slate-500 block uppercase font-bold">POSITION COORDS</span>
                  <span className="text-[10px] font-bold text-slate-200 mt-1 block">
                    {Math.round(drone.x)}, {Math.round(drone.y)}
                  </span>
                  <span className="text-[8px] text-slate-600 block mt-0.5">UTM GRID SECTOR</span>
                </div>

                {/* Altitude */}
                <div className="bg-black/40 p-2.5 rounded border border-white/5">
                  <span className="text-[8px] text-slate-500 block uppercase font-bold">CRUISE ALTITUDE</span>
                  <span className="text-[10px] font-bold text-cyan-400 mt-1 block">
                    {droneAlt > 0 ? `${droneAlt} meters` : 'AGL GROUND'}
                  </span>
                  <span className="text-[8px] text-slate-600 block mt-0.5">BARO ALTIMETER</span>
                </div>

                {/* Battery Metric */}
                <div className="bg-black/40 p-2.5 rounded border border-white/5">
                  <span className="text-[8px] text-slate-500 block uppercase font-bold">FUEL CELL CAP</span>
                  <span className={`text-[10px] font-bold mt-1 block ${drone.battery < 30 ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}`}>
                    {Math.round(drone.battery)}% ({Math.round(drone.battery * 0.18)} min)
                  </span>
                  <span className="text-[8px] text-slate-600 block mt-0.5">LI-ION SOLID STATE</span>
                </div>

                {/* Communications Signal */}
                <div className="bg-black/40 p-2.5 rounded border border-white/5">
                  <span className="text-[8px] text-slate-500 block uppercase font-bold">SIGNAL STRENGTH</span>
                  <span className="text-[10px] font-bold text-slate-200 mt-1 block">
                    {droneSignal}% RSSI
                  </span>
                  <span className="text-[8px] text-slate-600 block mt-0.5">-62 dBm NOISE</span>
                </div>
              </div>

              {/* Graphic Progress Sliders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-[10px] border-t border-white/5 pt-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-400">
                    <span className="uppercase text-[9px] font-bold">Battery Charge</span>
                    <span className={drone.battery < 30 ? 'text-rose-400' : 'text-slate-300'}>{Math.round(drone.battery)}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className={`h-full rounded transition-all duration-300 ${
                        drone.battery < 30 ? 'bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]' : drone.battery < 60 ? 'bg-amber-400' : 'bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]'
                      }`}
                      style={{ width: `${drone.battery}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-400">
                    <span className="uppercase text-[9px] font-bold">Core ESC Temperature</span>
                    <span className={droneTemp > 39 ? 'text-amber-400' : 'text-slate-300'}>{droneTemp}°C</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full rounded bg-cyan-400 transition-all duration-300"
                      style={{ width: `${(droneTemp / 50) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Bottom auxiliary indicators */}
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 pt-2 border-t border-white/5">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-cyan-400" />
                  <span>MOTORS: {drone.status === 'IDLE' ? '0 RPM' : '6,400 RPM (LOCK)'}</span>
                </div>
                <span>DRONE CAPABILITY: SEARCH & HEAVY MEDIC DELIVERY</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
