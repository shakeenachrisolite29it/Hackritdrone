/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Zap, 
  Compass, 
  HelpCircle, 
  MapPin, 
  Eye, 
  EyeOff, 
  ShieldAlert,
  Flame,
  Wind,
  Biohazard,
  AlertCircle
} from 'lucide-react';
import { Drone, Victim, Obstacle, NoFlyZone, Position } from '../types';
import { MAP_WIDTH, MAP_HEIGHT, BASE_STATION, HOSPITAL } from '../data';

interface MapSectionProps {
  drones: Drone[];
  victims: Victim[];
  obstacles: Obstacle[];
  noFlyZones: NoFlyZone[];
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  onReset: () => void;
  selectedDroneId: string | null;
  setSelectedDroneId: (id: string | null) => void;
}

export default function MapSection({
  drones,
  victims,
  obstacles,
  noFlyZones,
  isPlaying,
  setIsPlaying,
  speed,
  setSpeed,
  onReset,
  selectedDroneId,
  setSelectedDroneId,
}: MapSectionProps) {
  const [showRoutes, setShowRoutes] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [hoveredEntity, setHoveredEntity] = useState<string | null>(null);

  // Return specific hazard icon for no fly zones
  const getZoneIcon = (id: string) => {
    switch (id) {
      case 'NFZ-01': return <Flame className="w-3.5 h-3.5 text-rose-500 animate-pulse" />;
      case 'NFZ-02': return <Biohazard className="w-3.5 h-3.5 text-rose-500 animate-pulse" />;
      case 'NFZ-03': return <Wind className="w-3.5 h-3.5 text-rose-500 animate-pulse" />;
      default: return <ShieldAlert className="w-3.5 h-3.5 text-rose-500 animate-pulse" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#0B0F19] border border-white/5 rounded-sm overflow-hidden relative">
      {/* Background radar map grid */}
      <div className={`absolute inset-0 radar-grid pointer-events-none transition-opacity duration-300 ${showGrid ? 'opacity-100' : 'opacity-0'}`} />
      
      {/* HUD scanline effect */}
      <div className="absolute inset-0 crt-scanlines pointer-events-none z-10 opacity-30" />
 
      {/* Map Header Indicators */}
      <div className="bg-slate-950/40 border-b border-white/5 px-4 py-2 flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-cyan-500 animate-spin" style={{ animationDuration: '25s' }} />
          <span className="text-[10px] font-mono text-slate-400 tracking-[0.1em] uppercase">
            GRID LOCATION: UTM Zone 18N — 4,498,300m N / 586,100m E
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRoutes(!showRoutes)}
            className={`p-1 rounded-sm cursor-pointer border transition-all text-[9px] uppercase font-bold px-2 ${showRoutes ? 'border-cyan-500/30 text-cyan-400 bg-cyan-950/20' : 'border-white/5 text-slate-500 bg-black/20'} hover:border-cyan-400/40`}
            title="Toggle Routing Vectors"
          >
            VECTORS
          </button>
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-1 rounded-sm cursor-pointer border transition-all text-[9px] uppercase font-bold px-2 ${showGrid ? 'border-cyan-500/30 text-cyan-400 bg-cyan-950/20' : 'border-white/5 text-slate-500 bg-black/20'} hover:border-cyan-400/40`}
            title="Toggle Radar Grid"
          >
            GRID
          </button>
        </div>
      </div>
 
      {/* Main Interactive Map (SVG-Based Vector Canvas) */}
      <div className="flex-1 relative cursor-crosshair overflow-hidden flex items-center justify-center min-h-0 h-full">
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="w-full h-full max-h-full text-slate-600 select-none"
        >
          {/* 1. MAP BACKGROUND DECORATIONS (Rivers, Coastlines, Highway routes) */}
          {/* River Glow */}
          <path
            d="M -50 400 Q 300 350 450 250 T 1050 50"
            fill="none"
            stroke="#00f0ff"
            strokeWidth="14"
            strokeOpacity="0.04"
          />
          <path
            d="M -50 400 Q 300 350 450 250 T 1050 50"
            fill="none"
            stroke="#00f0ff"
            strokeWidth="2"
            strokeOpacity="0.3"
            strokeDasharray="10 5"
          />

          {/* Flooded Plain boundaries */}
          <path
            d="M 120 420 Q 300 480 350 520 L 250 580 L 100 580 Z"
            fill="#00f0ff"
            fillOpacity="0.05"
            stroke="#00f0ff"
            strokeWidth="1"
            strokeDasharray="4 4"
            strokeOpacity="0.2"
          />
          <text
            x="180"
            y="550"
            className="fill-cyan-400 font-mono text-[10px] uppercase tracking-wider font-extrabold"
            paintOrder="stroke fill"
            stroke="#03060f"
            strokeWidth="3"
            strokeLinejoin="round"
          >
            FLOOD RISK AREA BETA
          </text>

          {/* High-voltage electrical lines (Critical Danger) */}
          <path
            d="M 680 0 L 720 280 L 780 600"
            fill="none"
            stroke="#ffaa00"
            strokeWidth="1"
            strokeDasharray="10 12"
            strokeOpacity="0.2"
          />
          <text
            x="730"
            y="400"
            transform="rotate(78, 730, 400)"
            className="fill-amber-400 font-mono text-[9.5px] uppercase font-black tracking-widest"
            paintOrder="stroke fill"
            stroke="#03060f"
            strokeWidth="3"
            strokeLinejoin="round"
          >
            HIGH TENSION POWER LINE CORRIDOR
          </text>

          {/* Major Grid Lines */}
          <line x1="100" y1="0" x2="100" y2={MAP_HEIGHT} stroke="rgba(0, 240, 255, 0.01)" strokeWidth="1" />
          <line x1="300" y1="0" x2="300" y2={MAP_HEIGHT} stroke="rgba(0, 240, 255, 0.01)" strokeWidth="1" />
          <line x1="500" y1="0" x2="500" y2={MAP_HEIGHT} stroke="rgba(0, 240, 255, 0.01)" strokeWidth="1" />
          <line x1="700" y1="0" x2="700" y2={MAP_HEIGHT} stroke="rgba(0, 240, 255, 0.01)" strokeWidth="1" />
          <line x1="900" y1="0" x2="900" y2={MAP_HEIGHT} stroke="rgba(0, 240, 255, 0.01)" strokeWidth="1" />

          {/* 2. NO-FLY ZONES */}
          {noFlyZones.map((zone) => (
            <g key={zone.id} className="cursor-pointer">
              {/* Pulse glow background */}
              <circle
                cx={zone.x}
                cy={zone.y}
                r={zone.radius}
                fill="url(#danger-grad)"
                className="animate-pulse-slow"
              />
              {/* Outer boundary */}
              <circle
                cx={zone.x}
                cy={zone.y}
                r={zone.radius}
                fill="none"
                stroke="#ff0055"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                strokeOpacity="0.6"
              />
              {/* Core Warning label */}
              <text
                x={zone.x}
                y={zone.y - 10}
                textAnchor="middle"
                className="fill-rose-400 font-mono text-[11px] font-black uppercase tracking-widest"
                paintOrder="stroke fill"
                stroke="#03060f"
                strokeWidth="3.5"
                strokeLinejoin="round"
              >
                {zone.id}
              </text>
              <text
                x={zone.x}
                y={zone.y + 14}
                textAnchor="middle"
                className="fill-rose-500 font-mono text-[9px] font-extrabold tracking-wider"
                paintOrder="stroke fill"
                stroke="#03060f"
                strokeWidth="2.5"
                strokeLinejoin="round"
              >
                NO-FLY AREA
              </text>
            </g>
          ))}

          {/* Gradients Definitions */}
          <defs>
            <radialGradient id="danger-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff0055" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#ff0055" stopOpacity="0.0" />
            </radialGradient>
            <radialGradient id="drone-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.0" />
            </radialGradient>
            <radialGradient id="hospital-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00ff66" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#00ff66" stopOpacity="0.0" />
            </radialGradient>
          </defs>

          {/* 3. COLLAPSED OBSTACLES & RUINS */}
          {obstacles.map((obs) => (
            <g
              key={obs.id}
              className="cursor-pointer transition-opacity"
              onMouseEnter={() => setHoveredEntity(obs.id)}
              onMouseLeave={() => setHoveredEntity(null)}
            >
              <rect
                x={obs.x}
                y={obs.y}
                width={obs.width}
                height={obs.height}
                fill="#1e293b"
                fillOpacity="0.65"
                stroke="#475569"
                strokeWidth="1.5"
                className="transition-all"
              />
              {/* Cross hatch overlay */}
              <line x1={obs.x} y1={obs.y} x2={obs.x + obs.width} y2={obs.y + obs.height} stroke="#334155" strokeWidth="1" />
              <line x1={obs.x + obs.width} y1={obs.y} x2={obs.x} y2={obs.y + obs.height} stroke="#334155" strokeWidth="1" />
              
              <text
                x={obs.x + obs.width / 2}
                y={obs.y + obs.height / 2 + 3.5}
                textAnchor="middle"
                className="fill-slate-200 font-mono text-[9px] font-black tracking-wider"
                paintOrder="stroke fill"
                stroke="#03060f"
                strokeWidth="2.5"
                strokeLinejoin="round"
              >
                OBSTACLE
              </text>
            </g>
          ))}

          {/* 4. EMERGENCY HANGAR & BASE STATION */}
          <g className="cursor-pointer">
            <circle cx={BASE_STATION.x} cy={BASE_STATION.y} r="35" fill="none" stroke="#00ff66" strokeWidth="0.5" strokeDasharray="3 3" strokeOpacity="0.3" />
            <circle cx={BASE_STATION.x} cy={BASE_STATION.y} r="25" fill="rgba(0, 255, 102, 0.03)" />
            <circle cx={BASE_STATION.x} cy={BASE_STATION.y} r="10" fill="none" stroke="#00ff66" strokeWidth="1.5" strokeOpacity="0.6" />
            <circle cx={BASE_STATION.x} cy={BASE_STATION.y} r="3" fill="#00ff66" />
            
            <text
              x={BASE_STATION.x}
              y={BASE_STATION.y + 24}
              textAnchor="middle"
              className="fill-emerald-400 font-mono text-[10px] font-black tracking-wider uppercase"
              paintOrder="stroke fill"
              stroke="#03060f"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              BASE STATION
            </text>
            <text
              x={BASE_STATION.x}
              y={BASE_STATION.y + 34}
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[8px] font-bold tracking-wider uppercase"
              paintOrder="stroke fill"
              stroke="#03060f"
              strokeWidth="2.5"
              strokeLinejoin="round"
            >
              SWARM ORIGIN
            </text>
          </g>

          {/* 5. RED CROSS MEDICAL HOSPITAL */}
          <g className="cursor-pointer">
            <circle cx={HOSPITAL.x} cy={HOSPITAL.y} r="35" fill="none" stroke="#00f0ff" strokeWidth="0.5" strokeDasharray="3 3" strokeOpacity="0.3" />
            <circle cx={HOSPITAL.x} cy={HOSPITAL.y} r="25" fill="url(#hospital-glow)" />
            
            {/* Draw Red-Cross Hangar Box */}
            <rect x={HOSPITAL.x - 8} y={HOSPITAL.y - 8} width="16" height="16" fill="rgba(7, 12, 27, 0.9)" stroke="#00ff66" strokeWidth="1" />
            <path d={`M ${HOSPITAL.x - 4} ${HOSPITAL.y} L ${HOSPITAL.x + 4} ${HOSPITAL.y} M ${HOSPITAL.x} ${HOSPITAL.y - 4} L ${HOSPITAL.x} ${HOSPITAL.y + 4}`} stroke="#00ff66" strokeWidth="2" />

            <text
              x={HOSPITAL.x}
              y={HOSPITAL.y - 22}
              textAnchor="middle"
              className="fill-emerald-400 font-mono text-[10px] font-black tracking-wider uppercase"
              paintOrder="stroke fill"
              stroke="#03060f"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              RESCUE HOSP.
            </text>
            <text
              x={HOSPITAL.x}
              y={HOSPITAL.y - 11}
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[8px] font-bold tracking-wider uppercase"
              paintOrder="stroke fill"
              stroke="#03060f"
              strokeWidth="2.5"
              strokeLinejoin="round"
            >
              MED-VAC DEPOT
            </text>
          </g>

          {/* 6. PLANNED & COMPLETED FLIGHT FLIGHT LINES */}
          {showRoutes && drones.map((drone) => {
            const isSelected = selectedDroneId === drone.id;
            const flightOpacity = isSelected ? 0.9 : 0.35;
            const flightWidth = isSelected ? 2 : 1.2;

            // Draw Completed Route segment (green)
            let completedRoutePointsStr = '';
            if (drone.completedPath.length > 0) {
              completedRoutePointsStr = drone.completedPath.map(p => `${p.x},${p.y}`).join(' ');
              // Add current position to make seamless
              completedRoutePointsStr += ` ${drone.x},${drone.y}`;
            }

            // Draw Future Planned Route segment (blue)
            let plannedRoutePointsStr = `${drone.x},${drone.y}`;
            if (drone.path.length > 0) {
              plannedRoutePointsStr += ' ' + drone.path.map(p => `${p.x},${p.y}`).join(' ');
            }

            return (
              <g key={`routes-${drone.id}`}>
                {/* Completed Route Link (Emerald) */}
                {completedRoutePointsStr && (
                  <polyline
                    points={completedRoutePointsStr}
                    fill="none"
                    stroke="#00ff66"
                    strokeWidth={flightWidth}
                    strokeOpacity={flightOpacity}
                    strokeDasharray="4 2"
                  />
                )}
                {/* Planned Future Route Link (Cyan) */}
                {plannedRoutePointsStr && (
                  <polyline
                    points={plannedRoutePointsStr}
                    fill="none"
                    stroke="#00f0ff"
                    strokeWidth={flightWidth}
                    strokeOpacity={flightOpacity}
                  />
                )}
              </g>
            );
          })}

          {/* 7. VICTIM TARGET RESCUE BEACON PULSES */}
          {victims.map((vic) => {
            if (vic.status === 'RESOLVED') {
              // Draw small elegant green tick
              return (
                <g key={`vic-${vic.id}`}>
                  <circle cx={vic.x} cy={vic.y} r="5" fill="#00ff66" fillOpacity="0.4" />
                  <path d={`M ${vic.x - 3} ${vic.y} L ${vic.x - 1} ${vic.y + 2} L ${vic.x + 3} ${vic.y - 2}`} stroke="#00ff66" strokeWidth="1.5" fill="none" />
                  <text
                    x={vic.x}
                    y={vic.y - 9}
                    textAnchor="middle"
                    className="fill-emerald-400 font-mono text-[9px] font-black tracking-widest"
                    paintOrder="stroke fill"
                    stroke="#03060f"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  >
                    SECURED
                  </text>
                </g>
              );
            }

            const isAssigned = vic.status === 'ASSIGNED' || vic.status === 'RESCUING';
            const isRescuing = vic.status === 'RESCUING';

            return (
              <g
                key={`vic-${vic.id}`}
                className="cursor-pointer"
                onClick={() => {
                  if (vic.assignedDroneId) setSelectedDroneId(vic.assignedDroneId);
                }}
                onMouseEnter={() => setHoveredEntity(vic.id)}
                onMouseLeave={() => setHoveredEntity(null)}
              >
                {/* Outward warning pulse */}
                <circle
                  cx={vic.x}
                  cy={vic.y}
                  r={isRescuing ? 18 : 10}
                  fill="none"
                  stroke={isRescuing ? '#00f0ff' : '#ff0055'}
                  strokeWidth="1"
                  className={isRescuing ? "animate-pulse-fast" : "animate-pulse-slow"}
                  strokeOpacity={isRescuing ? "0.9" : "0.5"}
                />

                <circle
                  cx={vic.x}
                  cy={vic.y}
                  r="4"
                  fill={isRescuing ? '#00f0ff' : '#ff0055'}
                />

                {/* Target label display */}
                <text
                  x={vic.x}
                  y={vic.y - 11}
                  textAnchor="middle"
                  className={`${
                    isRescuing ? 'fill-cyan-400 font-black' : isAssigned ? 'fill-amber-400 font-bold' : 'fill-rose-400 font-black'
                  } font-mono text-[10px] tracking-wide`}
                  paintOrder="stroke fill"
                  stroke="#03060f"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                >
                  {vic.id} {isRescuing ? 'RESCUING' : ''}
                </text>
              </g>
            );
          })}

          {/* 8. ACTIVE DRONES FLYING */}
          {drones.map((drone) => {
            const isSelected = selectedDroneId === drone.id;
            
            // Calculate drone rotation angle based on next waypoint
            let rotation = 0;
            if (drone.path.length > 0) {
              const next = drone.path[0];
              rotation = Math.atan2(next.y - drone.y, next.x - drone.x) * (180 / Math.PI);
            }

            return (
              <g
                key={`drone-${drone.id}`}
                transform={`translate(${drone.x}, ${drone.y})`}
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDroneId(isSelected ? null : drone.id);
                }}
                onMouseEnter={() => setHoveredEntity(drone.id)}
                onMouseLeave={() => setHoveredEntity(null)}
              >
                {/* Highlight selector circle */}
                {isSelected && (
                  <g>
                    <circle cx="0" cy="0" r="18" fill="none" stroke="#00f0ff" strokeWidth="0.75" strokeDasharray="3 2" className="animate-pulse-slow" />
                    <line x1="-22" y1="0" x2="-14" y2="0" stroke="#00f0ff" strokeWidth="0.5" />
                    <line x1="14" y1="0" x2="22" y2="0" stroke="#00f0ff" strokeWidth="0.5" />
                    <line x1="0" y1="-22" x2="0" y2="-14" stroke="#00f0ff" strokeWidth="0.5" />
                    <line x1="0" y1="14" x2="0" y2="22" stroke="#00f0ff" strokeWidth="0.5" />
                  </g>
                )}

                {/* Drone indicator pointer */}
                <g transform={`rotate(${rotation})`}>
                  {/* Drone triangular body wings */}
                  <polygon
                    points="0,-8 -7,6 0,2 7,6"
                    fill={isSelected ? '#00f0ff' : '#00ff66'}
                    stroke={isSelected ? '#ffffff' : '#009933'}
                    strokeWidth="1.2"
                  />
                  {/* Mini Directional Arrow head */}
                  <line x1="0" y1="-6" x2="0" y2="-12" stroke={isSelected ? '#ffffff' : '#00ff66'} strokeWidth="1" />
                </g>

                {/* Laser rescue cone if active */}
                {drone.status === 'RESCUING' && (
                  <g className="animate-pulse">
                    <circle cx="0" cy="0" r="12" fill="none" stroke="#00ff66" strokeWidth="1" strokeDasharray="2 1" />
                    <circle cx="0" cy="0" r="2" fill="#00ff66" />
                  </g>
                )}

                {/* Hover drone text card */}
                {(isSelected || hoveredEntity === drone.id) && (
                  <g transform="translate(12, -15)">
                    <rect x="0" y="0" width="115" height="46" fill="rgba(3, 6, 15, 0.95)" stroke="#00f0ff" strokeWidth="1" rx="2" />
                    <text x="6" y="12" className="fill-white font-mono text-[9px] font-black tracking-wider uppercase">{drone.name}</text>
                    <text x="6" y="24" className="fill-slate-200 font-mono text-[8px] font-bold">BATTERY: {Math.round(drone.battery)}%</text>
                    <text x="6" y="34" className="fill-cyan-400 font-mono text-[8px] font-extrabold">STATUS: {drone.status}</text>
                  </g>
                )}

                {/* Standard ID Text tag on map */}
                {!isSelected && hoveredEntity !== drone.id && (
                  <text
                    x="11"
                    y="4"
                    className="fill-cyan-400 font-mono text-[10px] font-black"
                    paintOrder="stroke fill"
                    stroke="#03060f"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  >
                    {drone.id}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Hover info panel for obstacles or custom elements */}
        {hoveredEntity && hoveredEntity.startsWith('OBS-') && (
          <div className="absolute top-12 left-4 bg-slate-950/95 border border-slate-700/60 p-3 rounded-lg text-[10px] font-mono text-slate-300 z-20 max-w-xs shadow-xl">
            <div className="text-amber-500 font-bold mb-1 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>COLLAPSED URBAN DEBRIS</span>
            </div>
            <p className="text-slate-400 text-[9px] leading-relaxed">
              {obstacles.find(o => o.id === hoveredEntity)?.label}. 
              Quantum route optimization calculated a complete avoidance vector buffer of 15 meters around this barrier boundary.
            </p>
          </div>
        )}

        {hoveredEntity && hoveredEntity.startsWith('T-') && (
          <div className="absolute top-12 left-4 bg-slate-950/95 border border-slate-700/60 p-3 rounded-lg text-[10px] font-mono text-slate-300 z-20 max-w-xs shadow-xl">
            {(() => {
              const vic = victims.find(v => v.id === hoveredEntity);
              if (!vic) return null;
              return (
                <>
                  <div className="text-cyan-400 font-bold mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>TARGET {vic.id} PROFILE</span>
                  </div>
                  <div className="space-y-1 text-[9px] text-slate-400 mt-1.5">
                    <div>SEVERITY: <span className="text-rose-400 font-bold">{vic.severity}</span></div>
                    <div>THREAT RATIO: <span className="text-white">{vic.threatLevel}%</span></div>
                    <div>STRUCTURAL RISK: <span className="text-white">{vic.structuralCollapseRisk}%</span></div>
                    <div>EST. EXTRACT: <span className="text-white">{vic.estimatedExtractionTime}s</span></div>
                    <div>ASSIGNED TO: <span className="text-cyan-400">{vic.assignedDroneId || 'PENDING CORES'}</span></div>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>

      {/* 9. TACTICAL SIMULATION CONTROLS BAR (Bottom-Left overlay) */}
      <div className="absolute bottom-4 left-4 bg-[#0B0F19]/90 border border-white/5 p-2 rounded-sm flex items-center gap-3 z-10 shadow-2xl backdrop-blur-md shrink-0">
        <div className="flex items-center gap-1">
          {/* Pause / Play button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`w-7 h-7 rounded-sm cursor-pointer flex items-center justify-center border transition-all duration-200 ${
              isPlaying
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20 shadow-[0_0_8px_rgba(245,158,11,0.2)]'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-amber-400" /> : <Play className="w-3.5 h-3.5 fill-emerald-400 ml-0.5" />}
          </button>

          {/* Reset button */}
          <button
            onClick={onReset}
            className="w-7 h-7 rounded-sm cursor-pointer flex items-center justify-center border border-white/5 bg-black/40 text-slate-400 hover:bg-black/80 hover:text-white transition-all duration-200"
            title="Reset Drone Mission Simulation"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>

        {/* Speed multiplier selection */}
        <div className="flex items-center bg-black/40 px-2 py-0.5 rounded-sm border border-white/5 h-7">
          <span className="text-[8px] font-bold text-slate-500 mr-2 uppercase tracking-wider">SPEED:</span>
          <div className="flex gap-1">
            {[1, 2, 4].map((s) => {
              const active = speed === s;
              return (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-1.5 py-0.5 rounded-sm font-mono text-[9px] font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {s}x
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected target info tag */}
        {selectedDroneId && (
          <div className="text-[10px] font-mono border-l border-white/5 pl-3 h-7 flex items-center">
            <div>
              <span className="text-slate-500 uppercase text-[7px] block leading-none font-bold">LOCK ON:</span>
              <span className="text-cyan-400 font-bold leading-none">{selectedDroneId}</span>
            </div>
            <button
              onClick={() => setSelectedDroneId(null)}
              className="text-slate-500 hover:text-slate-300 text-[8px] underline ml-2 cursor-pointer uppercase font-bold"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Floating hazard legend warning box top left */}
      <div className="absolute top-14 left-4 flex flex-col gap-1.5 z-10 pointer-events-none">
        {noFlyZones.map((zone) => (
          <div key={`toast-${zone.id}`} className="bg-slate-950/70 border border-rose-500/20 px-2 py-1 rounded-sm flex items-center gap-2 max-w-[200px] backdrop-blur-md">
            {getZoneIcon(zone.id)}
            <span className="text-[8px] font-bold text-rose-400 uppercase tracking-wider font-mono">
              {zone.id}: HAZARD ACTIVE
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
