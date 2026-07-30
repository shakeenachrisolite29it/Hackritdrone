/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Sliders, 
  MapPin, 
  Activity, 
  AlertTriangle, 
  ShieldAlert,
  Save,
  HelpCircle,
  Wind
} from 'lucide-react';
import { Victim, NoFlyZone, SeverityLevel } from '../types';

interface MissionPlanningTabProps {
  victims: Victim[];
  setVictims: React.Dispatch<React.SetStateAction<Victim[]>>;
  noFlyZones: NoFlyZone[];
  setNoFlyZones: React.Dispatch<React.SetStateAction<NoFlyZone[]>>;
  windSpeed: number;
  setWindSpeed: (speed: number) => void;
  onAddLog: (sender: string, message: string, type: 'info' | 'success' | 'warning' | 'error' | 'quantum') => void;
}

export default function MissionPlanningTab({
  victims,
  setVictims,
  noFlyZones,
  setNoFlyZones,
  windSpeed,
  setWindSpeed,
  onAddLog,
}: MissionPlanningTabProps) {
  // Local state for new victim form
  const [newVictimName, setNewVictimName] = useState('');
  const [newVictimSeverity, setNewVictimSeverity] = useState<SeverityLevel>('MODERATE');
  const [newX, setNewX] = useState(400);
  const [newY, setNewY] = useState(300);

  const handleAddVictim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVictimName) return;

    const id = `T-${String(victims.length + 1).padStart(2, '0')}`;
    const threatValues = {
      CRITICAL: 90,
      SEVERE: 75,
      MODERATE: 50,
      MINOR: 25,
    };
    
    const collapseValues = {
      CRITICAL: 85,
      SEVERE: 70,
      MODERATE: 40,
      MINOR: 15,
    };

    const extractionTimes = {
      CRITICAL: 6,
      SEVERE: 7,
      MODERATE: 5,
      MINOR: 4,
    };

    const newVic: Victim = {
      id,
      name: newVictimName,
      x: Number(newX),
      y: Number(newY),
      severity: newVictimSeverity,
      status: 'UNRESOLVED',
      assignedDroneId: null,
      threatLevel: threatValues[newVictimSeverity],
      structuralCollapseRisk: collapseValues[newVictimSeverity],
      estimatedExtractionTime: extractionTimes[newVictimSeverity],
    };

    setVictims([...victims, newVic]);
    onAddLog('SYSTEM', `New Victim ${id} (${newVictimName}) registered at grid location [${newX}, ${newY}].`, 'info');
    onAddLog('QAOA', `Recalculating optimization graph for victim target matrix...`, 'quantum');

    // Reset fields
    setNewVictimName('');
    setNewX(Math.floor(Math.random() * 600) + 200);
    setNewY(Math.floor(Math.random() * 400) + 100);
  };

  const handleDeleteVictim = (id: string) => {
    setVictims(victims.filter(v => v.id !== id));
    onAddLog('SYSTEM', `Victim target ${id} removed from GIS database registry.`, 'warning');
    onAddLog('QAOA', `Recalculating QAOA hamiltonians with reduced target nodes.`, 'quantum');
  };

  const handleZoneRadiusChange = (id: string, radius: number) => {
    setNoFlyZones(noFlyZones.map(zone => {
      if (zone.id === id) {
        return { ...zone, radius: Number(radius) };
      }
      return zone;
    }));
  };

  const handleSavePlanning = () => {
    onAddLog('SYSTEM', 'GIS Tactical Mission Planning configurations applied.', 'success');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 overflow-y-auto max-h-full pr-1 p-1">
      {/* Top Banner indicating 7-Phase QAOA Integration */}
      <div className="col-span-1 xl:col-span-3 bg-gradient-to-r from-cyan-950/40 via-black/40 to-purple-950/40 border border-cyan-500/30 p-3 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
          <span className="text-slate-200 font-bold uppercase tracking-wider text-[11px]">
            QAOA 7-Phase Swarm Pipeline Integrated
          </span>
          <span className="text-[9px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30 font-black">
            PHASE II: TARGET TRIAGE ACTIVE
          </span>
        </div>
        <div className="text-[10px] text-slate-400">
          Targets configured here feed directly into <span className="text-purple-400 font-bold">Phase III (QUBO Hamiltonian)</span> and <span className="text-cyan-400 font-bold">Phase IV (Trajectory Synthesis)</span>.
        </div>
      </div>
      
      {/* COLUMN 1: NEW VICTIM DISPATCH FORM */}
      <div className="hud-glass p-4 rounded-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em]">Dispatch Target</h3>
        </div>

        <form onSubmit={handleAddVictim} className="space-y-4 text-xs font-mono">
          <div className="space-y-1.5">
            <label className="text-slate-500 uppercase block text-[9px] font-bold">Target Label / Name</label>
            <input
              type="text"
              required
              value={newVictimName}
              onChange={(e) => setNewVictimName(e.target.value)}
              placeholder="e.g. Building 4 Corridor"
              className="w-full bg-black/40 border border-white/5 p-2 rounded-sm text-slate-100 placeholder-slate-700 focus:outline-none focus:border-cyan-500 font-mono text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase block text-[9px] font-bold">Triage Severity</label>
              <select
                value={newVictimSeverity}
                onChange={(e) => setNewVictimSeverity(e.target.value as SeverityLevel)}
                className="w-full bg-black/40 border border-white/5 p-2 rounded-sm text-slate-100 focus:outline-none focus:border-cyan-500 cursor-pointer font-mono text-xs"
              >
                <option value="CRITICAL">Critical (Red)</option>
                <option value="SEVERE">Severe (Orange)</option>
                <option value="MODERATE">Moderate (Yellow)</option>
                <option value="MINOR">Minor (Blue)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase block text-[9px] font-bold">Wind Limits</label>
              <div className="w-full bg-black/40 border border-white/5 p-2 rounded-sm text-slate-400 font-mono text-xs">
                &lt; 25 km/h
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase block text-[9px] font-bold">X Coordinate</label>
              <input
                type="number"
                min="100"
                max="900"
                value={newX}
                onChange={(e) => setNewX(Number(e.target.value))}
                className="w-full bg-black/40 border border-white/5 p-2 rounded-sm text-slate-100 focus:outline-none focus:border-cyan-500 font-mono text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase block text-[9px] font-bold">Y Coordinate</label>
              <input
                type="number"
                min="50"
                max="550"
                value={newY}
                onChange={(e) => setNewY(Number(e.target.value))}
                className="w-full bg-black/40 border border-white/5 p-2 rounded-sm text-slate-100 focus:outline-none focus:border-cyan-500 font-mono text-xs"
              />
            </div>
          </div>

          <div className="bg-black/40 p-3 rounded-sm border border-white/5 text-[9px] uppercase font-bold text-slate-500 leading-relaxed">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 inline mr-1.5 align-text-bottom" />
            Adding targets compiles a new optimization graph. Drones will re-evaluate priority sequences.
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 py-2.5 rounded-sm font-bold text-xs transition-all uppercase tracking-wider shadow-[0_0_10px_rgba(6,182,212,0.05)]"
          >
            Add Target Node
          </button>
        </form>
      </div>

      {/* COLUMN 2: ACTIVE TARGET REGISTRY MANAGER */}
      <div className="hud-glass p-4 rounded-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em]">Target Registry DB</h3>
          <span className="text-[9px] font-mono text-slate-500">
            {victims.length.toString().padStart(2, '0')} ACTIVE NODES
          </span>
        </div>

        {/* Scrollable list of active victims with deletes */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[360px]">
          {victims.map((vic) => (
            <div
              key={vic.id}
              className="bg-black/40 border border-white/5 rounded-sm p-2.5 flex items-center justify-between gap-3 font-mono text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100">{vic.id}</span>
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-sm border ${
                    vic.severity === 'CRITICAL' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                    vic.severity === 'SEVERE' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                  }`}>
                    {vic.severity}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 mt-1 truncate max-w-[150px]">
                  {vic.name} – Grid [{vic.x}, {vic.y}]
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold ${
                  vic.status === 'RESOLVED' ? 'text-emerald-400' :
                  vic.status === 'RESCUING' ? 'text-cyan-400 animate-pulse' :
                  'text-slate-400'
                }`}>
                  {vic.status}
                </span>
                
                <button
                  onClick={() => handleDeleteVictim(vic.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-sm border border-transparent hover:border-rose-500/20 transition-all cursor-pointer"
                  title="Remove Target"
                  disabled={vic.status === 'RESCUING'}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* COLUMN 3: ENVIRONMENTAL LIMITS & NO-FLY RADIUS */}
      <div className="hud-glass p-4 rounded-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="text-[10px] uppercase font-black text-slate-500 tracking-[0.2em]">Hazards Config</h3>
        </div>

        <div className="space-y-5 text-xs font-mono flex-1">
          {/* No fly zone slider configs */}
          <div className="space-y-3">
            <h4 className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">
              NO-FLY ZONE SIZES (METERS)
            </h4>

            {noFlyZones.map((zone) => (
              <div key={zone.id} className="space-y-1.5 bg-black/40 p-2.5 rounded-sm border border-white/5">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-slate-300 font-bold">{zone.id} – {zone.name.split(' ')[2]}</span>
                  <span className="text-cyan-400 font-bold">{zone.radius}m</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="120"
                  value={zone.radius}
                  onChange={(e) => handleZoneRadiusChange(zone.id, Number(e.target.value))}
                  className="w-full accent-cyan-400 h-1 bg-slate-800 rounded cursor-pointer"
                />
              </div>
            ))}
          </div>

          {/* Weather hazards configuration */}
          <div className="space-y-2.5 border-t border-white/5 pt-3">
            <h4 className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">
              CRITICAL ATMOSPHERICS
            </h4>

            <div className="bg-black/40 p-3 rounded-sm border border-white/5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 uppercase text-[9px] font-bold">WIND VELOCITY LIMIT</span>
                <span className="text-white font-bold">{windSpeed} km/h</span>
              </div>
              <input
                type="range"
                min="5"
                max="35"
                value={windSpeed}
                onChange={(e) => setWindSpeed(Number(e.target.value))}
                className="w-full accent-cyan-400 h-1 bg-slate-800 rounded cursor-pointer"
              />
              <span className="text-[9px] text-slate-600 block leading-tight">
                Wind speeds above 24 km/h initiate high vibration drift warning logs.
              </span>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleSavePlanning}
              className="w-full cursor-pointer bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 py-2 rounded-sm font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wider text-xs"
            >
              <Save className="w-3.5 h-3.5" />
              Apply Tactical Settings
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
