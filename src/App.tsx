import React, { useEffect, useState } from "react";
import MapSection from "./components/MapSection";
import Header from "./components/Header";
import SidebarLeft from "./components/SidebarLeft";
import SidebarRight from "./components/SidebarRight";

import {
  INITIAL_DRONES,
  INITIAL_VICTIMS,
  NO_FLY_ZONES,
  OBSTACLES,
} from "./data";
import { LogEntry, SimulationStats } from "./types";

export default function App() {
  const [drones] = useState(INITIAL_DRONES);
  const [victims] = useState(INITIAL_VICTIMS);
  const [obstacles] = useState(OBSTACLES);
  const [noFlyZones] = useState(NO_FLY_ZONES);

  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [selectedDrone, setSelectedDrone] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [elapsedTime, setElapsedTime] = useState(0);
  const [weatherRisk] = useState(false);
  const [windSpeed] = useState(22);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const [logs] = useState<LogEntry[]>([
    {
      id: "log-1",
      timestamp: "00:00",
      sender: "OPS",
      message: "Quantum swarm initialization complete.",
      type: "quantum",
    },
    {
      id: "log-2",
      timestamp: "00:06",
      sender: "AI",
      message: "Priority targets synchronized across 6 drones.",
      type: "success",
    },
    {
      id: "log-3",
      timestamp: "00:12",
      sender: "SYS",
      message: "Weather corridor stable for current pathing window.",
      type: "info",
    },
  ]);

  useEffect(() => {
    if (!playing) return;

    const interval = window.setInterval(() => {
      setElapsedTime((value) => value + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [playing]);

  const stats: SimulationStats = {
    isPlaying: playing,
    speed,
    elapsedTime,
    totalDistance: 18.4 + elapsedTime / 40,
    energyConsumed: 4.2 + elapsedTime / 25,
    victimsRescued: victims.filter((victim) => victim.status === "RESOLVED").length,
    totalVictims: victims.length,
    droneEfficiency: 94,
    missionSuccessRate: 97,
  };

  const renderMainContent = () => {
    if (activeTab !== "dashboard") {
      const titles: Record<string, string> = {
        phases: "7-Phase Lifecycle",
        planning: "Mission Planning",
        monitor: "Swarm Monitor",
        analytics: "Analytics",
        settings: "Settings",
      };

      const descriptions: Record<string, string> = {
        phases: "Mission sequencing and rescue lifecycle controls are now available in this view.",
        planning: "Route planning, allocation strategy, and mission constraints are ready for review.",
        monitor: "Live swarm telemetry and drone health are being streamed to this panel.",
        analytics: "Performance analytics and quantum solver benchmarks appear here.",
        settings: "Mission preferences, telemetry alerts, and interface tuning are managed here.",
      };

      return (
        <div className={`h-full w-full p-6 overflow-auto ${theme === "dark" ? "text-slate-100" : "text-slate-800"}`}>
          <div className={`rounded-2xl border p-6 shadow-lg ${theme === "dark" ? "border-cyan-500/20 bg-slate-900/70" : "border-slate-200 bg-white/80"}`}>
            <p className={`mb-2 text-xs uppercase tracking-[0.3em] ${theme === "dark" ? "text-cyan-400" : "text-cyan-700"}`}>
              {titles[activeTab]}
            </p>
            <h2 className="text-2xl font-semibold">{titles[activeTab]}</h2>
            <p className={`mt-3 max-w-2xl text-sm leading-6 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
              {descriptions[activeTab]}
            </p>
            <div className={`mt-6 grid gap-4 md:grid-cols-2 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
              <div className={`rounded-xl p-4 ${theme === "dark" ? "bg-slate-800/80" : "bg-slate-100"}`}>
                <p className="text-sm font-semibold">Mission status</p>
                <p className="mt-2 text-sm">{playing ? "Active" : "Paused"} • {elapsedTime}s elapsed</p>
              </div>
              <div className={`rounded-xl p-4 ${theme === "dark" ? "bg-slate-800/80" : "bg-slate-100"}`}>
                <p className="text-sm font-semibold">Swarm readiness</p>
                <p className="mt-2 text-sm">{drones.length} drones • {victims.length} targets</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <MapSection
        drones={drones}
        victims={victims}
        obstacles={obstacles}
        noFlyZones={noFlyZones}
        isPlaying={playing}
        setIsPlaying={setPlaying}
        speed={speed}
        setSpeed={setSpeed}
        onReset={() => window.location.reload()}
        selectedDroneId={selectedDrone}
        setSelectedDroneId={setSelectedDrone}
        theme={theme}
      />
    );
  };

  return (
    <div className={`min-h-screen h-screen overflow-hidden flex flex-col ${theme === "dark" ? "bg-[#05070B] text-white" : "bg-[#f5f8ff] text-slate-900"}`}>
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isPlaying={playing}
        elapsedTime={elapsedTime}
        weatherRisk={weatherRisk}
        windSpeed={windSpeed}
        theme={theme}
        setTheme={setTheme}
      />

      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-3 p-3 overflow-hidden">
        <aside className="w-full lg:w-[260px] shrink-0 overflow-y-auto">
          <SidebarLeft
            drones={drones}
            victims={victims}
            elapsedTime={elapsedTime}
            selectedDroneId={selectedDrone}
            setSelectedDroneId={setSelectedDrone}
          />
        </aside>

        <main className={`flex-1 min-h-[420px] overflow-hidden rounded-xl border ${theme === "dark" ? "border-cyan-500/10 bg-[#07111d]/70" : "border-slate-200 bg-white/80"}`}>
          {renderMainContent()}
        </main>

        <aside className="w-full lg:w-[280px] shrink-0 overflow-y-auto">
          <SidebarRight
            drones={drones}
            victims={victims}
            logs={logs}
            stats={stats}
            selectedDroneId={selectedDrone}
          />
        </aside>
      </div>
    </div>
  );
}