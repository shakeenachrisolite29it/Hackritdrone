/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Moon, Sun, Wind } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isPlaying: boolean;
  elapsedTime: number;
  weatherRisk: boolean;
  windSpeed: number;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  isPlaying,
  elapsedTime,
  weatherRisk,
  windSpeed,
  theme,
  setTheme,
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

  const isDark = theme === 'dark';

  return (
    <header className={`h-16 md:h-14 border-b backdrop-blur-md flex flex-col md:flex-row items-center justify-between px-4 z-20 shrink-0 gap-3 md:gap-0 ${isDark ? 'border-white/5 bg-[#0F172A]/60 text-white' : 'border-slate-200 bg-white/80 text-slate-900'}`}>
      {/* Brand Logo & Name */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-cyan-500 rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] shrink-0">
          <span className="text-black font-black text-xs">QS</span>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center space-x-2">
            <span className={`font-bold tracking-tighter text-sm uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>Q-Swarm</span>
            <span className="text-[9px] bg-cyan-500/10 text-cyan-400 px-1 rounded border border-cyan-500/20 font-mono">v4.0 QAOA</span>
          </div>
          <span className={`text-[10px] font-medium tracking-wide ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Quantum Swarm Coordination System</span>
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
                  : isDark
                    ? 'text-slate-400 hover:text-white border-b-2 border-transparent'
                    : 'text-slate-500 hover:text-slate-900 border-b-2 border-transparent'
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
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={`flex items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] transition ${isDark ? 'border-cyan-500/25 bg-cyan-500/10 text-cyan-300' : 'border-slate-300 bg-slate-100 text-slate-700'}`}
        >
          {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          {isDark ? 'Dark' : 'Light'}
        </button>

        <div className={`hidden lg:flex items-center space-x-2 text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          {windSpeed > 20 ? (
            <Wind className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-emerald-400" />
          )}
          <span>Weather: 24°C / {windSpeed}km/h</span>
        </div>

        {/* Live Timer Card */}
        <div className="text-right">
          <div className={`text-[9px] uppercase font-bold tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Timer</div>
          <div className={`text-xs font-mono tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {formatTime(elapsedTime)}.04
          </div>
        </div>

        <div className={`w-px h-8 hidden sm:block ${isDark ? 'bg-white/10' : 'bg-slate-300'}`}></div>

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
