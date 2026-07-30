/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Cpu, CloudRain, Sun, Wind, Clock, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isPlaying: boolean;
  elapsedTime: number;
  weatherRisk: boolean;
  windSpeed: number;
}

export default function Header({
  activeTab,
  setActiveTab,
  isPlaying,
  elapsedTime,
  weatherRisk,
  windSpeed,
}: HeaderProps) {
  // Format seconds into HH:MM:SS
  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return [
      hrs.toString().padStart(2, '0'),
      mins.toString().padStart(2, '0'),
      secs.toString().padStart(2, '0'),
    ].join(':');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'phases', label: '7-Phase Lifecycle' },
    { id: 'planning', label: 'Mission Planning' },
    { id: 'monitor', label: 'Swarm Monitor' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <header className="h-16 md:h-14 border-b border-white/5 bg-[#0F172A]/50 backdrop-blur-md flex flex-col md:flex-row items-center justify-between px-4 z-20 shrink-0 gap-3 md:gap-0">
      {/* Brand Logo & Name */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-cyan-500 rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] shrink-0">
          <span className="text-black font-black text-xs">QS</span>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center space-x-2">
            <span className="text-white font-bold tracking-tighter text-sm uppercase">Q-Swarm</span>
            <span className="text-[9px] bg-cyan-500/10 text-cyan-400 px-1 rounded border border-cyan-500/20 font-mono">v4.0 QAOA</span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium tracking-wide">Quantum Swarm Coordination System</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex space-x-1 md:space-x-4 text-[11px] uppercase font-bold tracking-widest pt-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`pb-2 md:pb-1 transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'text-cyan-400 border-b-2 border-cyan-400 font-black'
                  : 'text-slate-400 hover:text-white border-b-2 border-transparent'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Top-Right Mission Status HUD */}
      <div className="flex items-center space-x-4">
        {/* Weather Indicator */}
        <div className="hidden lg:flex items-center space-x-2 text-xs font-medium text-slate-400">
          {windSpeed > 20 ? (
            <Wind className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-emerald-400" />
          )}
          <span>Weather: 24°C / {windSpeed}km/h</span>
        </div>

        {/* Live Timer Card */}
        <div className="text-right">
          <div className="text-[9px] uppercase text-slate-500 font-bold tracking-widest">Timer</div>
          <div className="text-xs font-mono text-white tracking-wider">
            {formatTime(elapsedTime)}.04
          </div>
        </div>

        <div className="w-px h-8 bg-white/10 hidden sm:block"></div>

        {/* Active Status Indicator */}
        <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full bg-emerald-500 ${isPlaying ? 'animate-pulse' : 'opacity-55'}`}></div>
          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
            {isPlaying ? 'Mission Active' : 'Mission Paused'}
          </span>
        </div>
      </div>
    </header>
  );
}
