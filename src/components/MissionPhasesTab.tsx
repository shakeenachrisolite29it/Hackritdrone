/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Play, 
  RotateCcw, 
  Activity, 
  Cpu, 
  BrainCircuit, 
  Navigation, 
  ShieldAlert, 
  HeartHandshake, 
  FileText, 
  Sparkles, 
  Layers, 
  Radio, 
  Database,
  ArrowRight,
  Zap,
  Check,
  AlertTriangle
} from 'lucide-react';
import { Drone, Victim, LogEntry, SimulationStats } from '../types';

interface MissionPhasesTabProps {
  drones: Drone[];
  victims: Victim[];
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  onAddLog: (sender: string, message: string, type: 'info' | 'success' | 'warning' | 'error' | 'quantum') => void;
  stats: SimulationStats;
}

export interface PhaseInfo {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  category: 'RECON' | 'TRIAGE' | 'QUANTUM' | 'ROUTING' | 'FLIGHT' | 'RESCUE' | 'ANALYTICS';
  description: string;
  objectives: string[];
  quantumRole: string;
  metrics: { label: string; value: string | number; trend?: string }[];
}

export default function MissionPhasesTab({
  drones,
  victims,
  isPlaying,
  setIsPlaying,
  onAddLog,
  stats,
}: MissionPhasesTabProps) {
  // Track completion status of the 7 phases: 0 = Pending, 1 = In Progress, 2 = Completed
  const [phaseStates, setPhaseStates] = useState<number[]>([2, 2, 2, 1, 0, 0, 0]);
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(3);
  const [isAutoExecuting, setIsAutoExecuting] = useState<boolean>(false);
  const [executionProgress, setExecutionProgress] = useState<number>(0);

  // Calculate live stats
  const resolvedCount = victims.filter(v => v.status === 'RESOLVED').length;
  const criticalCount = victims.filter(v => v.severity === 'CRITICAL').length;
  const activeDrones = drones.filter(d => d.status !== 'IDLE' && d.status !== 'CHARGING').length;

  const phases: PhaseInfo[] = [
    {
      id: 1,
      title: "Phase I: Site Reconnaissance & LiDAR Mapping",
      subtitle: "GIS Terrain Scanning & Dynamic Hazard Obstacle Classification",
      icon: <Radio className="w-5 h-5 text-cyan-400" />,
      category: "RECON",
      description: "Autonomous high-altitude perimeter sweep utilizing synthetic aperture LiDAR and optical IR sensors. Establishes a 3D elevation mesh and maps real-time atmospheric wind shear corridors.",
      objectives: [
        "Synthesize 0.15m high-resolution topographical GIS mesh",
        "Identify structural collapse hazard zones and debris boundaries",
        "Lock dynamic No-Fly Zone coordinates and high-vibration wind pockets"
      ],
      quantumRole: "Deep Convolutional LiDAR point cloud de-noising utilizing quantum-enhanced tensor networks.",
      metrics: [
        { label: "LiDAR Point Density", value: "4.82M pts/sec", trend: "+12%" },
        { label: "Mesh Resolution", value: "0.15m grid", trend: "OPTIMAL" },
        { label: "No-Fly Zones Locked", value: "4 Sectors", trend: "SECURED" }
      ]
    },
    {
      id: 2,
      title: "Phase II: Target Discovery & Threat Triage Matrix",
      subtitle: "Biological Heat Signature Detection & Casualty Survivability Scoring",
      icon: <Activity className="w-5 h-5 text-rose-400" />,
      category: "TRIAGE",
      description: "Biometric thermal profiling and SOS beacon trilateration across disaster debris fields. Assigns dynamic triage severity tiers based on structural collapse risk curves and estimated extraction windows.",
      objectives: [
        "Trilaterate SOS radio transponders and thermal IR biological targets",
        "Classify target severity: Critical, Severe, Moderate, and Minor tiers",
        "Calculate structural collapse decay timers for priority ordering"
      ],
      quantumRole: "Real-time probabilistic survivability decay forecasting using quantum Markov chain monte carlo simulations.",
      metrics: [
        { label: "Active Targets Reg", value: `${victims.length} Nodes`, trend: "LIVE" },
        { label: "Critical Priority Ratio", value: `${Math.round((criticalCount / Math.max(1, victims.length)) * 100)}%`, trend: "HIGH ALERT" },
        { label: "Avg Triage Latency", value: "14.2 ms", trend: "INSTANT" }
      ]
    },
    {
      id: 3,
      title: "Phase III: Quantum Graph Formulation (QAOA QUBO)",
      subtitle: "Quadratic Unconstrained Binary Optimization Hamiltonian Setup",
      icon: <BrainCircuit className="w-5 h-5 text-purple-400" />,
      category: "QUANTUM",
      description: "Translates the multi-target, multi-drone assignment problem into an Ising model Hamiltonian. Prepares 128 superconducting qubits with variational cost and mixing operators.",
      objectives: [
        "Construct Quadratic Unconstrained Binary Optimization (QUBO) matrix",
        "Initialize variational parameters γ (Cost) and β (Mixing) across p=4 layers",
        "Map battery constraints and payload capacities as penalty terms in H_P"
      ],
      quantumRole: "QAOA Gate initialization and quantum state superposition across 128 superconducting qubits.",
      metrics: [
        { label: "Qubits Allocated", value: "128 Cores", trend: "100% COHERENT" },
        { label: "Circuit Depth (p)", value: "4 Layers (8 Gates)", trend: "SHALLOW" },
        { label: "Hamiltonian Rank", value: "Full Matrix", trend: "CONVERGING" }
      ]
    },
    {
      id: 4,
      title: "Phase IV: Swarm Trajectory & Collision Avoidance",
      subtitle: "QAOA Annealing Execution & Dijkstra-Hybrid Corridor Routing",
      icon: <Cpu className="w-5 h-5 text-cyan-300" />,
      category: "ROUTING",
      description: "Executes quantum annealing to find the ground state eigenvalue representing non-intersecting, minimum-energy 3D flight trajectories for the entire drone fleet.",
      objectives: [
        "Solve QUBO Hamiltonian for global optimal drone-to-victim pairing",
        "Synthesize Dijkstra-hybrid 3D flight corridors around obstacle bounding boxes",
        "Maintain 15.0m dynamic collision avoidance safety buffers between units"
      ],
      quantumRole: "Quantum annealing ground-state convergence delivering 94.7% optimality over classical greedy heuristics.",
      metrics: [
        { label: "Path Optimality Index", value: "94.7%", trend: "+35.4% vs Classical" },
        { label: "Collision Risk Factor", value: "0.02%", trend: "SAFE BUFFER" },
        { label: "Solve Latency", value: "12 ms", trend: "12x SPEEDUP" }
      ]
    },
    {
      id: 5,
      title: "Phase V: Autonomous Swarm Flight & Telemetry",
      subtitle: "Multi-Agent Sortie Launch & Real-Time Atmospheric Compensation",
      icon: <Navigation className="w-5 h-5 text-emerald-400" />,
      category: "FLIGHT",
      description: "Simultaneous multi-agent sortie deployment from base station coordinates. Drones autonomously execute optimized waypoints while dynamically adjusting thrust for wind shear.",
      objectives: [
        "Maintain real-time RTK GPS formation lock across all active units",
        "Execute automated counter-thrust compensation for wind gusts > 20 km/h",
        "Stream encrypted telemetry to command center via self-healing mesh network"
      ],
      quantumRole: "Edge-AI sensor fusion and real-time quantum reinforcement learning for wind disturbance rejection.",
      metrics: [
        { label: "Active Drones In-Flight", value: `${activeDrones} / ${drones.length}`, trend: "SORTIE ACTIVE" },
        { label: "Mesh Network Latency", value: "4.1 ms", trend: "ULTRA LOW" },
        { label: "Avg Fleet Battery", value: `${Math.round(drones.reduce((acc, d) => acc + d.battery, 0) / drones.length)}%`, trend: "STABLE" }
      ]
    },
    {
      id: 6,
      title: "Phase VI: On-Site Victim Extraction & Payload Delivery",
      subtitle: "Precision Winching, Medical Triage Kit Deployment & Stabilization",
      icon: <HeartHandshake className="w-5 h-5 text-amber-400" />,
      category: "RESCUE",
      description: "Drones arrive at target grid coordinates, initiate precision optical-flow hovering, deploy emergency medical triage kits, and execute winch extraction sequences.",
      objectives: [
        "Hover within 0.05m tolerance over target grid coordinates",
        "Deploy emergency medical stabilization supplies and thermal blankets",
        "Execute automated harness winching and log extraction completion"
      ],
      quantumRole: "Precision optical-flow stabilization and automated winching tension feedback loop.",
      metrics: [
        { label: "Victims Rescued", value: `${resolvedCount} / ${victims.length}`, trend: `${Math.round((resolvedCount / Math.max(1, victims.length)) * 100)}% COMPLETE` },
        { label: "Avg Extraction Time", value: "5.4 sec", trend: "RAPID WINCH" },
        { label: "Hover Stability Index", value: "99.4%", trend: "LOCKED" }
      ]
    },
    {
      id: 7,
      title: "Phase VII: Mission Debriefing & Quantum Analytics",
      subtitle: "Post-Mission Telemetry Archiving, Benchmarking & Return to Base",
      icon: <FileText className="w-5 h-5 text-cyan-400" />,
      category: "ANALYTICS",
      description: "Comprehensive post-sortie analysis. Drones autonomously return to base charging pads while the system audits quantum speedup gains, energy efficiency differentials, and exports GIS rescue logs.",
      objectives: [
        "Execute autonomous Return to Base (RTB) and initiate wireless fast-charging",
        "Audit classical vs quantum energy consumption and latency differentials",
        "Generate immutable GIS audit report for disaster response command hierarchy"
      ],
      quantumRole: "Post-mission algorithmic benchmarking and automated QUBO Hamiltonian hyperparameter refinement.",
      metrics: [
        { label: "Mission Success Rate", value: `${stats.missionSuccessRate.toFixed(1)}%`, trend: "OPTIMAL" },
        { label: "Energy Consumed", value: `${stats.energyConsumed.toFixed(2)} kWh`, trend: "-35% SAVINGS" },
        { label: "Quantum Speedup Gain", value: "12.4x", trend: "VERIFIED" }
      ]
    }
  ];

  // Auto-execution pipeline loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAutoExecuting) {
      timer = setInterval(() => {
        setExecutionProgress(prev => {
          if (prev >= 100) {
            // Move to next phase
            setActivePhaseIndex(currentIdx => {
              const nextIdx = currentIdx + 1;
              if (nextIdx >= phases.length) {
                setIsAutoExecuting(false);
                onAddLog('SYSTEM', 'All 7 Operational Phases successfully executed and verified!', 'success');
                return currentIdx;
              }
              // Mark previous as completed (2), new as in progress (1)
              setPhaseStates(states => {
                const nextStates = [...states];
                for (let i = 0; i < nextIdx; i++) nextStates[i] = 2;
                nextStates[nextIdx] = 1;
                return nextStates;
              });
              onAddLog('QAOA', `Initiating ${phases[nextIdx].title}...`, 'quantum');
              return nextIdx;
            });
            return 0;
          }
          return prev + 10;
        });
      }, 300);
    }
    return () => clearInterval(timer);
  }, [isAutoExecuting, phases.length, onAddLog]);

  const handleExecutePhase = (index: number) => {
    setActivePhaseIndex(index);
    setPhaseStates(states => {
      const nextStates = [...states];
      nextStates[index] = 1;
      return nextStates;
    });
    onAddLog('SYSTEM', `Manual execution triggered for ${phases[index].title}`, 'info');
    
    // Simulate quick completion
    setTimeout(() => {
      setPhaseStates(states => {
        const nextStates = [...states];
        nextStates[index] = 2;
        if (index + 1 < nextStates.length && nextStates[index + 1] === 0) {
          nextStates[index + 1] = 1;
        }
        return nextStates;
      });
      onAddLog('QAOA', `${phases[index].title} objectives verified and locked.`, 'success');
    }, 1500);
  };

  const handleStartAutoPipeline = () => {
    setIsAutoExecuting(true);
    setExecutionProgress(0);
    setActivePhaseIndex(0);
    setPhaseStates([1, 0, 0, 0, 0, 0, 0]);
    if (!isPlaying) setIsPlaying(true);
    onAddLog('SYSTEM', 'Initiating automated 7-Phase Quantum Swarm Lifecycle Pipeline.', 'quantum');
  };

  const handleResetPipeline = () => {
    setIsAutoExecuting(false);
    setExecutionProgress(0);
    setActivePhaseIndex(0);
    setPhaseStates([2, 2, 2, 1, 0, 0, 0]);
    onAddLog('SYSTEM', 'Phase execution pipeline reset to baseline state.', 'warning');
  };

  const currentPhase = phases[activePhaseIndex];

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-full overflow-hidden p-1">
      
      {/* LEFT COLUMN: 7-PHASE TIMELINE NAVIGATOR */}
      <div className="w-full lg:w-[380px] hud-glass p-4 rounded-sm flex flex-col gap-3 shrink-0 overflow-y-auto max-h-full scrollbar-thin">
        <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <h3 className="text-[11px] uppercase font-black text-slate-200 tracking-[0.15em]">
              Operational Phases
            </h3>
          </div>
          <span className="text-[9px] font-mono font-bold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
            7-STAGE LIFECYCLE
          </span>
        </div>

        {/* Pipeline Control Header */}
        <div className="bg-black/40 p-2.5 rounded border border-white/5 flex items-center justify-between gap-2">
          <button
            onClick={handleStartAutoPipeline}
            disabled={isAutoExecuting}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
              isAutoExecuting 
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse' 
                : 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.15)]'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isAutoExecuting ? 'Executing Pipeline...' : 'Auto-Run 7 Phases'}</span>
          </button>

          <button
            onClick={handleResetPipeline}
            className="p-1.5 bg-slate-800/60 hover:bg-slate-700/60 text-slate-400 hover:text-white rounded border border-white/10 transition-all cursor-pointer"
            title="Reset Pipeline Status"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Phase List Step Items */}
        <div className="space-y-2 relative pt-1">
          {phases.map((phase, idx) => {
            const state = phaseStates[idx]; // 0: pending, 1: in progress, 2: completed
            const isSelected = activePhaseIndex === idx;

            return (
              <div
                key={phase.id}
                onClick={() => setActivePhaseIndex(idx)}
                className={`p-3 rounded-sm border transition-all cursor-pointer relative overflow-hidden flex items-start gap-3 ${
                  isSelected 
                    ? 'bg-cyan-950/30 border-cyan-500/60 shadow-[inset_0_0_15px_rgba(6,182,212,0.1)]' 
                    : state === 2 
                      ? 'bg-black/40 border-white/10 hover:border-white/20' 
                      : state === 1 
                        ? 'bg-amber-950/10 border-amber-500/40' 
                        : 'bg-black/20 border-white/5 opacity-60 hover:opacity-90'
                }`}
              >
                {/* Step number / icon indicator */}
                <div className="mt-0.5 shrink-0">
                  {state === 2 ? (
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.3)]">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  ) : state === 1 ? (
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 animate-pulse font-mono text-[10px] font-black">
                      {phase.id}
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-slate-800/80 border border-white/10 flex items-center justify-center text-slate-500 font-mono text-[10px] font-bold">
                      {phase.id}
                    </div>
                  )}
                </div>

                {/* Phase Title and Short Summary */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className={`text-[10px] font-bold uppercase tracking-wider truncate ${
                      isSelected ? 'text-cyan-300 font-black' : state === 2 ? 'text-slate-200' : 'text-slate-400'
                    }`}>
                      Phase {phase.id}: {phase.title.split(':')[1].trim()}
                    </span>
                  </div>
                  <p className="text-[9px] text-slate-400 font-mono line-clamp-1">
                    {phase.subtitle}
                  </p>
                </div>

                {/* Status Pill */}
                <div className="shrink-0 self-center">
                  <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                    state === 2 
                      ? 'bg-emerald-950/50 text-emerald-400 border-emerald-500/30' 
                      : state === 1 
                        ? 'bg-amber-950/50 text-amber-300 border-amber-500/30 animate-pulse' 
                        : 'bg-slate-900 text-slate-500 border-white/5'
                  }`}>
                    {state === 2 ? 'DONE' : state === 1 ? 'ACTIVE' : 'PENDING'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: DETAILED PHASE INSPECTOR & EXECUTION WORKSPACE */}
      <div className="flex-1 hud-glass p-5 rounded-sm flex flex-col gap-5 overflow-y-auto max-h-full scrollbar-thin">
        
        {/* Phase Header Banner */}
        <div className="border-b border-white/10 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-cyan-950/50 border border-cyan-500/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              {currentPhase.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30 font-black">
                  PHASE {currentPhase.id} OF 7
                </span>
                <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                  [{currentPhase.category} PROTOCOL]
                </span>
              </div>
              <h2 className="text-base md:text-lg font-black text-white uppercase tracking-wide mt-1">
                {currentPhase.title}
              </h2>
              <p className="text-xs text-cyan-400 font-mono font-bold">
                {currentPhase.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleExecutePhase(activePhaseIndex)}
              className="bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold px-4 py-2 rounded text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)] cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Execute Phase {currentPhase.id}</span>
            </button>
          </div>
        </div>

        {/* If Auto executing, show live progress bar */}
        {isAutoExecuting && (
          <div className="bg-cyan-950/20 border border-cyan-500/30 p-3 rounded space-y-1.5 animate-fade-in">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 animate-spin text-cyan-400" />
                AUTOMATED PIPELINE EXECUTION IN PROGRESS...
              </span>
              <span className="text-emerald-400 font-black">{executionProgress}%</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded overflow-hidden border border-white/5">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.8)]" 
                style={{ width: `${executionProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Detailed Section: Overview & Objectives */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-black/40 border border-white/5 p-4 rounded space-y-3">
            <h4 className="text-[10px] font-mono uppercase font-black text-slate-400 tracking-widest border-b border-white/5 pb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              <span>Operational Specification</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {currentPhase.description}
            </p>
            <div className="pt-2 border-t border-white/5 space-y-1.5">
              <span className="text-[9px] font-mono uppercase font-bold text-slate-500 block">
                Primary Phase Objectives:
              </span>
              {currentPhase.objectives.map((obj, i) => (
                <div key={i} className="flex items-start gap-2 text-xs font-mono text-slate-300">
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-purple-950/10 border border-purple-500/20 p-4 rounded space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <h4 className="text-[10px] font-mono uppercase font-black text-purple-300 tracking-widest border-b border-purple-500/20 pb-1.5 flex items-center gap-1.5">
                <BrainCircuit className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                <span>Quantum AI Advantage (QAOA)</span>
              </h4>
              <p className="text-xs text-purple-200 leading-relaxed font-mono">
                {currentPhase.quantumRole}
              </p>
            </div>
            
            <div className="bg-black/50 p-3 rounded border border-purple-500/20 flex items-center justify-between text-[10px] font-mono">
              <span className="text-purple-400 font-bold">QAOA Hamiltonian Status:</span>
              <span className="text-emerald-400 font-extrabold bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/30">
                LOCKED & CONVERGED
              </span>
            </div>
          </div>
        </div>

        {/* Live Metrics Grid for this Phase */}
        <div className="space-y-2.5">
          <h4 className="text-[10px] font-mono uppercase font-black text-slate-400 tracking-widest">
            Real-Time Phase Telemetry & KPIs
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {currentPhase.metrics.map((metric, i) => (
              <div key={i} className="bg-black/50 border border-white/10 p-3.5 rounded flex flex-col justify-between relative overflow-hidden group hover:border-cyan-500/40 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                    {metric.label}
                  </span>
                  {metric.trend && (
                    <span className="text-[8.5px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                      {metric.trend}
                    </span>
                  )}
                </div>
                <div className="text-lg font-black font-mono text-white tracking-tight">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Phase Navigation Bottom Bar */}
        <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
          <button
            onClick={() => setActivePhaseIndex(prev => Math.max(0, prev - 1))}
            disabled={activePhaseIndex === 0}
            className={`px-3 py-1.5 rounded border transition-all cursor-pointer ${
              activePhaseIndex === 0 
                ? 'opacity-30 border-white/5 text-slate-600 cursor-not-allowed' 
                : 'bg-black/40 border-white/10 text-slate-300 hover:bg-white/5 hover:border-white/20'
            }`}
          >
            ← Previous Phase
          </button>

          <div className="text-[10px] text-slate-500 font-bold uppercase">
            Step {activePhaseIndex + 1} of {phases.length}
          </div>

          <button
            onClick={() => setActivePhaseIndex(prev => Math.min(phases.length - 1, prev + 1))}
            disabled={activePhaseIndex === phases.length - 1}
            className={`px-3 py-1.5 rounded border transition-all flex items-center gap-1 cursor-pointer ${
              activePhaseIndex === phases.length - 1 
                ? 'opacity-30 border-white/5 text-slate-600 cursor-not-allowed' 
                : 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/30'
            }`}
          >
            <span>Next Phase</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
}
