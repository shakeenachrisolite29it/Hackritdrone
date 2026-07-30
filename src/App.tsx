/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import SidebarLeft from './components/SidebarLeft';
import SidebarRight from './components/SidebarRight';
import MapSection from './components/MapSection';
import MissionPlanningTab from './components/MissionPlanningTab';
import MissionPhasesTab from './components/MissionPhasesTab';
import SwarmMonitorTab from './components/SwarmMonitorTab';
import AnalyticsTab from './components/AnalyticsTab';
import SettingsTab from './components/SettingsTab';

import { Drone, Victim, Obstacle, NoFlyZone, LogEntry, SimulationStats, Position } from './types';
import { 
  INITIAL_DRONES, 
  INITIAL_VICTIMS, 
  NO_FLY_ZONES, 
  OBSTACLES, 
  INITIAL_LOGS, 
  BASE_STATION, 
  HOSPITAL 
} from './data';

export default function App() {
  // Tabs config
  const [activeTab, setActiveTab] = useState<string>('phases');

  // Core Simulation States
  const [drones, setDrones] = useState<Drone[]>(JSON.parse(JSON.stringify(INITIAL_DRONES)));
  const [victims, setVictims] = useState<Victim[]>(JSON.parse(JSON.stringify(INITIAL_VICTIMS)));
  const [noFlyZones, setNoFlyZones] = useState<NoFlyZone[]>(JSON.parse(JSON.stringify(NO_FLY_ZONES)));
  const [obstacles] = useState<Obstacle[]>(OBSTACLES);
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  
  // Custom environment limits configured on Tab settings
  const [windSpeed, setWindSpeed] = useState<number>(14);
  const [speedFactor, setSpeedFactor] = useState<number>(1.2);
  const [batteryDegradation, setBatteryDegradation] = useState<number>(1.0);
  const [qaoaLayers, setQaoaLayers] = useState<number>(4);
  const [collisionBuffer, setCollisionBuffer] = useState<number>(15);

  const [selectedDroneId, setSelectedDroneId] = useState<string | null>(null);

  // Simulation Controls & Stats
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [totalDistance, setTotalDistance] = useState<number>(0);
  const [energyConsumed, setEnergyConsumed] = useState<number>(0);

  // Helper helper to append logs
  const addLog = (
    sender: string,
    message: string,
    type: 'info' | 'success' | 'warning' | 'error' | 'quantum' = 'info'
  ) => {
    const timeString = new Date().toLocaleTimeString('en-US', { hour12: false });
    const newLog: LogEntry = {
      id: `L-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: timeString,
      sender,
      message,
      type,
    };
    setLogs((prev) => [...prev.slice(-48), newLog]); // Cap history for smooth rendering
  };

  // Reset the mission state
  const handleReset = () => {
    setDrones(JSON.parse(JSON.stringify(INITIAL_DRONES)));
    setVictims(JSON.parse(JSON.stringify(INITIAL_VICTIMS)));
    setLogs(INITIAL_LOGS);
    setElapsedTime(0);
    setTotalDistance(0);
    setEnergyConsumed(0);
    setSelectedDroneId(null);
    setIsPlaying(false);
    addLog('SYSTEM', 'Tactical simulation restarted. Drones docked at hangar.', 'info');
  };

  // Calculates a flight route from 'start' to 'end' avoiding 'NoFlyZone' boundary circles.
  const calculateOptimizedPath = (start: Position, end: Position): Position[] => {
    // Check if the route intersects any NoFlyZones.
    // Standard segment raycast intersection or simple midpoint test:
    const midX = (start.x + end.x) / 2;
    const midY = (start.y + end.y) / 2;

    for (const zone of noFlyZones) {
      const distToMid = Math.hypot(midX - zone.x, midY - zone.y);
      // If path segment midpoint is inside the hazard circle (plus safety buffer)
      if (distToMid < zone.radius + collisionBuffer) {
        // We calculate an offset waypoint detour.
        // Vector from zone center to midpoint
        const dx = midX - zone.x;
        const dy = midY - zone.y;
        const mag = Math.hypot(dx, dy) || 1;

        // Shift midpoint away from center to get clear clearance
        const targetRadius = zone.radius + collisionBuffer + 20;
        const detourX = zone.x + (dx / mag) * targetRadius;
        const detourY = zone.y + (dy / mag) * targetRadius;

        // Return path: [Detour, End Target]
        return [
          { x: Math.round(detourX), y: Math.round(detourY) },
          { x: end.x, y: end.y }
        ];
      }
    }

    // Default straight line path to target
    return [{ x: end.x, y: end.y }];
  };

  // Core Simulation Loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // 1. Ticks elapsed stopwatch timer
      setElapsedTime((prev) => prev + 1);

      // 2. Swarm Telemetry State-Machine Iteration
      setDrones((prevDrones) => {
        let distancesSum = 0;
        let batteryUsedSum = 0;

        const updatedDrones = prevDrones.map((drone) => {
          let updatedDrone = { ...drone };

          // A. IDLE Drone state: find unresolved targets using Quantum Scheduling
          if (updatedDrone.status === 'IDLE') {
            // Find highest priority unresolved victim
            const availableVictims = victims.filter(v => v.status === 'UNRESOLVED');
            if (availableVictims.length > 0) {
              // Sort by triage severity: CRITICAL > SEVERE > MODERATE > MINOR
              const severityWeight = { CRITICAL: 4, SEVERE: 3, MODERATE: 2, MINOR: 1 };
              const target = availableVictims.sort((a, b) => {
                return severityWeight[b.severity] - severityWeight[a.severity];
              })[0];

              // Mark victim as assigned in state hook (we will sync the state after mapping)
              target.status = 'ASSIGNED';
              target.assignedDroneId = drone.id;

              // Generate flight plan detour paths
              const path = calculateOptimizedPath(
                { x: updatedDrone.x, y: updatedDrone.y },
                { x: target.x, y: target.y }
              );

              updatedDrone.status = 'EN_ROUTE';
              updatedDrone.targetId = target.id;
              updatedDrone.path = path;
              updatedDrone.completedPath = [{ x: updatedDrone.x, y: updatedDrone.y }];

              // Add logger entries
              addLog(
                'QAOA', 
                `Solver converged (p=${qaoaLayers}). Route generated for ${drone.id} -> Target ${target.id}.`, 
                'quantum'
              );
            }
          }

          // B. EN_ROUTE Flight state: Fly along computed paths
          else if (updatedDrone.status === 'EN_ROUTE') {
            if (updatedDrone.path.length > 0) {
              const currentWaypoint = updatedDrone.path[0];
              const dx = currentWaypoint.x - updatedDrone.x;
              const dy = currentWaypoint.y - updatedDrone.y;
              const distance = Math.hypot(dx, dy);
              const movementStep = updatedDrone.speed * speedFactor * simSpeed * 0.8;

              if (distance <= movementStep) {
                // Drone has reached current waypoint
                updatedDrone.x = currentWaypoint.x;
                updatedDrone.y = currentWaypoint.y;
                updatedDrone.completedPath.push({ x: currentWaypoint.x, y: currentWaypoint.y });
                updatedDrone.path.shift(); // remove current waypoint

                // Accumulate distance in km (100 px = 1 km)
                const kmGained = (distance * 0.012);
                updatedDrone.totalDistance += kmGained;
                distancesSum += kmGained;

                if (updatedDrone.path.length === 0) {
                  // Reached final target destination (the victim!)
                  updatedDrone.status = 'RESCUING';
                  
                  // Find victim and change status to rescuing
                  const targetVictim = victims.find(v => v.id === updatedDrone.targetId);
                  if (targetVictim) {
                    targetVictim.status = 'RESCUING';
                    updatedDrone.rescueTimer = targetVictim.estimatedExtractionTime * 4; // ticks
                    addLog(
                      updatedDrone.id, 
                      `Reached victim target ${targetVictim.id}. Initiating localized extraction loop.`, 
                      'success'
                    );
                  }
                }
              } else {
                // Move drone closer to waypoint
                updatedDrone.x += (dx / distance) * movementStep;
                updatedDrone.y += (dy / distance) * movementStep;
                
                const kmGained = (movementStep * 0.012);
                updatedDrone.totalDistance += kmGained;
                distancesSum += kmGained;
              }

              // Apply fuel degradation drain
              const drain = 0.08 * batteryDegradation * simSpeed;
              updatedDrone.battery = Math.max(0, updatedDrone.battery - drain);
              batteryUsedSum += drain;
            }
          }

          // C. RESCUING status: Localized hover and packaging search
          else if (updatedDrone.status === 'RESCUING') {
            updatedDrone.rescueTimer -= 1 * simSpeed;
            const drain = 0.12 * batteryDegradation * simSpeed;
            updatedDrone.battery = Math.max(0, updatedDrone.battery - drain);
            batteryUsedSum += drain;

            if (updatedDrone.rescueTimer <= 0) {
              // Successfully rescued victim!
              const targetVictim = victims.find(v => v.id === updatedDrone.targetId);
              if (targetVictim) {
                targetVictim.status = 'RESOLVED';
                addLog(
                  updatedDrone.id, 
                  `Victim ${targetVictim.id} secured. Transporting to safe zone.`, 
                  'success'
                );
              }

              // Route destination (Critical/Severe go to HOSPITAL, minor/mod go to BASE)
              const needsHospital = targetVictim?.severity === 'CRITICAL' || targetVictim?.severity === 'SEVERE';
              const nextDest = needsHospital ? HOSPITAL : BASE_STATION;
              const targetLabel = needsHospital ? 'HOSPITAL' : 'BASE';

              const path = calculateOptimizedPath(
                { x: updatedDrone.x, y: updatedDrone.y },
                nextDest
              );

              updatedDrone.status = 'RETURNING';
              updatedDrone.targetId = targetLabel;
              updatedDrone.path = path;
              updatedDrone.completedPath = [{ x: updatedDrone.x, y: updatedDrone.y }];
            }
          }

          // D. RETURNING Flight status: Fly back to hospital/base
          else if (updatedDrone.status === 'RETURNING') {
            if (updatedDrone.path.length > 0) {
              const currentWaypoint = updatedDrone.path[0];
              const dx = currentWaypoint.x - updatedDrone.x;
              const dy = currentWaypoint.y - updatedDrone.y;
              const distance = Math.hypot(dx, dy);
              const movementStep = updatedDrone.speed * speedFactor * simSpeed * 0.8;

              if (distance <= movementStep) {
                updatedDrone.x = currentWaypoint.x;
                updatedDrone.y = currentWaypoint.y;
                updatedDrone.completedPath.push({ x: currentWaypoint.x, y: currentWaypoint.y });
                updatedDrone.path.shift();

                const kmGained = (distance * 0.012);
                updatedDrone.totalDistance += kmGained;
                distancesSum += kmGained;

                if (updatedDrone.path.length === 0) {
                  // Reached end return point
                  if (updatedDrone.targetId === 'HOSPITAL') {
                    addLog(
                      updatedDrone.id, 
                      `Victim safely delivered to Red Cross Hospital. Rerouting to command base.`, 
                      'success'
                    );

                    // Re-route to base station
                    const path = calculateOptimizedPath(
                      { x: updatedDrone.x, y: updatedDrone.y },
                      BASE_STATION
                    );
                    updatedDrone.targetId = 'BASE';
                    updatedDrone.status = 'RETURNING';
                    updatedDrone.path = path;
                    updatedDrone.completedPath = [{ x: updatedDrone.x, y: updatedDrone.y }];
                  } else {
                    // Reached Base Station
                    updatedDrone.status = 'CHARGING';
                    updatedDrone.targetId = null;
                    addLog(
                      updatedDrone.id, 
                      `Docked at hangar. Commencing induction high-rate recharge.`, 
                      'info'
                    );
                  }
                }
              } else {
                updatedDrone.x += (dx / distance) * movementStep;
                updatedDrone.y += (dy / distance) * movementStep;

                const kmGained = (movementStep * 0.012);
                updatedDrone.totalDistance += kmGained;
                distancesSum += kmGained;
              }

              const drain = 0.08 * batteryDegradation * simSpeed;
              updatedDrone.battery = Math.max(0, updatedDrone.battery - drain);
              batteryUsedSum += drain;
            }
          }

          // E. CHARGING station status: Rapid induction battery recharge
          else if (updatedDrone.status === 'CHARGING') {
            updatedDrone.battery = Math.min(100, updatedDrone.battery + 1.2 * simSpeed);
            if (updatedDrone.battery >= 100) {
              updatedDrone.status = 'IDLE';
              addLog(updatedDrone.id, 'Fuel cell charged to 100%. Standing by for dispatch.', 'success');
            }
          }

          // Format float numbers cleanly
          updatedDrone.battery = Number(updatedDrone.battery.toFixed(1));
          return updatedDrone;
        });

        // 3. Accumulate stats totals
        if (distancesSum > 0) {
          setTotalDistance((prev) => prev + distancesSum);
          // Energy consumption ratio: e.g. 0.04 kWh per km flown
          setEnergyConsumed((prev) => prev + (distancesSum * 0.04));
        }

        return updatedDrones;
      });

      // Synchronize changes back to victims hook
      setVictims((prevVictims) => [...prevVictims]);

    }, 200 / simSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, simSpeed, victims, noFlyZones, speedFactor, batteryDegradation, collisionBuffer]);

  // Handle weather warnings
  useEffect(() => {
    if (windSpeed > 24) {
      addLog('SYSTEM', `Wind velocities exceeded threshold limit [${windSpeed} km/h]. Gyroscopic drift expected.`, 'warning');
    }
  }, [windSpeed]);

  // Calculated Stats block
  const rescuedCount = victims.filter((v) => v.status === 'RESOLVED').length;
  const totalVictims = victims.length;

  const simStats: SimulationStats = {
    isPlaying,
    speed: simSpeed,
    elapsedTime,
    totalDistance,
    energyConsumed,
    victimsRescued: rescuedCount,
    totalVictims,
    droneEfficiency: 94.2,
    missionSuccessRate: totalVictims > 0 ? Math.round((rescuedCount / totalVictims) * 100) : 100,
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#03060f] text-slate-100 overflow-hidden font-sans">
      
      {/* HUD Top Navigation Bar */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isPlaying={isPlaying}
        elapsedTime={elapsedTime}
        weatherRisk={windSpeed > 20}
        windSpeed={windSpeed}
      />

      {/* Main Mission Workspace layout */}
      <main className="flex-1 flex flex-col lg:flex-row p-3 gap-3 overflow-hidden">
        
        {/* Render Tab Screens dynamically */}
        {activeTab === 'dashboard' && (
          <div className="flex-1 flex flex-col lg:flex-row gap-3 overflow-hidden">
            {/* Left Sidebar HUD */}
            <SidebarLeft 
              drones={drones} 
              victims={victims} 
              elapsedTime={elapsedTime}
              selectedDroneId={selectedDroneId}
              setSelectedDroneId={setSelectedDroneId}
            />

            {/* Central Map Workspace */}
            <MapSection 
              drones={drones}
              victims={victims}
              obstacles={obstacles}
              noFlyZones={noFlyZones}
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
              speed={simSpeed}
              setSpeed={setSimSpeed}
              onReset={handleReset}
              selectedDroneId={selectedDroneId}
              setSelectedDroneId={setSelectedDroneId}
            />

            {/* Right Sidebar HUD */}
            <SidebarRight 
              drones={drones} 
              victims={victims} 
              logs={logs} 
              stats={simStats}
              selectedDroneId={selectedDroneId}
            />
          </div>
        )}

        {activeTab === 'phases' && (
          <div className="flex-1 overflow-hidden">
            <MissionPhasesTab 
              drones={drones}
              victims={victims}
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
              onAddLog={addLog}
              stats={simStats}
            />
          </div>
        )}

        {activeTab === 'planning' && (
          <div className="flex-1 overflow-hidden">
            <MissionPlanningTab 
              victims={victims}
              setVictims={setVictims}
              noFlyZones={noFlyZones}
              setNoFlyZones={setNoFlyZones}
              windSpeed={windSpeed}
              setWindSpeed={setWindSpeed}
              onAddLog={addLog}
            />
          </div>
        )}

        {activeTab === 'monitor' && (
          <div className="flex-1 overflow-hidden">
            <SwarmMonitorTab drones={drones} />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="flex-1 overflow-hidden">
            <AnalyticsTab />
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="flex-1 overflow-hidden">
            <SettingsTab 
              speedFactor={speedFactor}
              setSpeedFactor={setSpeedFactor}
              batteryDegradation={batteryDegradation}
              setBatteryDegradation={setBatteryDegradation}
              qaoaLayers={qaoaLayers}
              setQaoaLayers={setQaoaLayers}
              collisionBuffer={collisionBuffer}
              setCollisionBuffer={setCollisionBuffer}
              onAddLog={addLog}
            />
          </div>
        )}

      </main>
    </div>
  );
}
