/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DroneStatus = 'IDLE' | 'EN_ROUTE' | 'RESCUING' | 'RETURNING' | 'CHARGING';

export type SeverityLevel = 'MINOR' | 'MODERATE' | 'SEVERE' | 'CRITICAL';

export type VictimStatus = 'UNRESOLVED' | 'ASSIGNED' | 'RESCUING' | 'RESOLVED';

export interface Position {
  x: number;
  y: number;
}

export interface Drone {
  id: string;
  name: string;
  x: number;
  y: number;
  battery: number;
  status: DroneStatus;
  targetId: string | null;
  path: Position[];
  completedPath: Position[];
  totalDistance: number; // in km
  rescueTimer: number; // counter in seconds
  speed: number;
}

export interface Victim {
  id: string;
  name: string;
  x: number;
  y: number;
  severity: SeverityLevel;
  status: VictimStatus;
  assignedDroneId: string | null;
  threatLevel: number; // 0-100%
  structuralCollapseRisk: number; // 0-100%
  estimatedExtractionTime: number; // in seconds
}

export interface Obstacle {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}

export interface NoFlyZone {
  id: string;
  x: number;
  y: number;
  radius: number;
  name: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  sender: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'quantum';
}

export interface SimulationStats {
  isPlaying: boolean;
  speed: number;
  elapsedTime: number; // in seconds
  totalDistance: number; // km
  energyConsumed: number; // kWh
  victimsRescued: number;
  totalVictims: number;
  droneEfficiency: number; // %
  missionSuccessRate: number; // %
}
