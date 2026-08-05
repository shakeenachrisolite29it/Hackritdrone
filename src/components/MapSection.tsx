/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

import {
  Play,
  Pause,
  RotateCcw,
} from "lucide-react";

import {
  Drone,
  Victim,
  Obstacle,
  NoFlyZone,
} from "../types";

import {
  MAP_WIDTH,
  MAP_HEIGHT,
  BASE_STATION,
  HOSPITAL,
} from "../data";

interface MapSectionProps {
  drones: Drone[];
  victims: Victim[];
  obstacles: Obstacle[];
  noFlyZones: NoFlyZone[];
  theme: "dark" | "light";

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
  theme,
}: MapSectionProps) {
  const [showGrid, setShowGrid] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);

  const isDark = theme === "dark";

  return (
    <div className={`w-full h-full relative overflow-hidden ${isDark ? "bg-[#06111d]" : "bg-[#f1f6ff]"}`}>

      {/* =======================
          TOP CONTROL PANEL
      ======================= */}

      <div className={`absolute top-4 left-4 z-50 backdrop-blur-xl border rounded-xl p-3 flex gap-2 ${isDark ? "bg-black/60 border-cyan-500/30" : "bg-white/80 border-slate-300"}`}>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-cyan-600 hover:bg-cyan-500 p-2 rounded-lg"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <button
          onClick={onReset}
          className="bg-gray-700 hover:bg-gray-600 p-2 rounded-lg"
        >
          <RotateCcw size={18} />
        </button>

        <button
          onClick={() => setShowGrid(!showGrid)}
          className={`px-3 rounded-lg ${isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-slate-200 hover:bg-slate-300"}`}
        >
          GRID
        </button>

        <button
          onClick={() => setShowRoutes(!showRoutes)}
          className={`px-3 rounded-lg ${isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-slate-200 hover:bg-slate-300"}`}
        >
          ROUTES
        </button>

      </div>

      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="w-full h-full"
      >

        <defs>

          <linearGradient
            id="bg"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#03101d" />
            <stop offset="100%" stopColor="#081b2f" />
          </linearGradient>

          <linearGradient id="river">
            <stop offset="0%" stopColor="#16d9ff" />
            <stop offset="100%" stopColor="#004cff" />
          </linearGradient>

          <radialGradient id="forest">
            <stop offset="0%" stopColor="#27ae60" />
            <stop offset="100%" stopColor="#14532d" />
          </radialGradient>

          <linearGradient id="mountain">
            <stop offset="0%" stopColor="#9ca3af" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>

          <radialGradient id="danger">
            <stop
              offset="0%"
              stopColor="#ff0033"
              stopOpacity=".35"
            />
            <stop
              offset="100%"
              stopColor="#ff0033"
              stopOpacity="0"
            />
          </radialGradient>

          <radialGradient id="droneGlow">
            <stop
              offset="0%"
              stopColor="#00ffff"
            />
            <stop
              offset="100%"
              stopColor="transparent"
            />
          </radialGradient>

        </defs>

        {/* =======================
            MAP BACKGROUND
        ======================= */}

        <rect
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          fill="url(#bg)"
        />

        {/* =======================
                GRID
        ======================= */}

        {showGrid &&
          Array.from({ length: 25 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i * 60}
              y1={0}
              x2={i * 60}
              y2={MAP_HEIGHT}
              stroke="#12334d"
              strokeWidth="1"
            />
          ))}

        {showGrid &&
          Array.from({ length: 15 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1={0}
              y1={i * 60}
              x2={MAP_WIDTH}
              y2={i * 60}
              stroke="#12334d"
              strokeWidth="1"
            />
          ))}

        {showGrid &&
          Array.from({ length: 90 }).map((_, i) => (
            <line
              key={`sv-${i}`}
              x1={i * 15}
              y1={0}
              x2={i * 15}
              y2={MAP_HEIGHT}
              stroke="#0a2234"
              strokeWidth=".35"
            />
          ))}

        {showGrid &&
          Array.from({ length: 55 }).map((_, i) => (
            <line
              key={`sh-${i}`}
              x1={0}
              y1={i * 15}
              x2={MAP_WIDTH}
              y2={i * 15}
              stroke="#0a2234"
              strokeWidth=".35"
            />
          ))}

        {/* =======================
              RIVER
        ======================= */}

        <path
          d="
          M-100 430
          Q180 340 320 420
          T620 260
          T950 380
          T1400 280
          "
          fill="none"
          stroke="url(#river)"
          strokeWidth="22"
          opacity=".15"
        />

        <path
          d="
          M-100 430
          Q180 340 320 420
          T620 260
          T950 380
          T1400 280
          "
          fill="none"
          stroke="#00d4ff"
          strokeWidth="3"
        />
                {/* =======================
              MAIN ROAD
        ======================= */}

        <path
          d="
          M0 120
          L220 170
          L460 160
          L700 240
          L1000 190
          "
          stroke="#666"
          strokeWidth="12"
          fill="none"
        />

        <path
          d="
          M0 120
          L220 170
          L460 160
          L700 240
          L1000 190
          "
          stroke="#ffffff"
          strokeDasharray="8 8"
          strokeWidth="2"
          fill="none"
        />

        {/* =======================
              FOREST
        ======================= */}

        {Array.from({ length: 180 }).map((_, i) => (
          <circle
            key={`forest-${i}`}
            cx={Math.random() * MAP_WIDTH}
            cy={Math.random() * MAP_HEIGHT}
            r={2 + Math.random() * 4}
            fill="url(#forest)"
            opacity=".45"
          />
        ))}

        {/* =======================
              BUILDINGS
        ======================= */}

        <rect
          x="180"
          y="140"
          width="100"
          height="70"
          fill="#4b5563"
        />

        <rect
          x="360"
          y="250"
          width="120"
          height="80"
          fill="#374151"
        />

        <rect
          x="650"
          y="430"
          width="110"
          height="90"
          fill="#4b5563"
        />

        <rect
          x="820"
          y="180"
          width="140"
          height="100"
          fill="#52525b"
        />

        <rect
          x="960"
          y="420"
          width="80"
          height="60"
          fill="#374151"
        />

        {/* =======================
              MOUNTAINS
        ======================= */}

        <polygon
          points="820,520 900,390 980,520"
          fill="url(#mountain)"
        />

        <polygon
          points="900,540 1000,360 1090,540"
          fill="url(#mountain)"
        />

        <polygon
          points="1020,520 1110,410 1190,520"
          fill="url(#mountain)"
        />

        {/* =======================
            MAP COORDINATES
        ======================= */}

        {Array.from({ length: 10 }).map((_, i) => (
          <text
            key={`x-${i}`}
            x={i * 100 + 5}
            y={18}
            fill="#00ffff"
            fontSize="10"
            fontFamily="monospace"
          >
            X{i}
          </text>
        ))}

        {Array.from({ length: 6 }).map((_, i) => (
          <text
            key={`y-${i}`}
            x={5}
            y={i * 100 + 40}
            fill="#00ffff"
            fontSize="10"
            fontFamily="monospace"
          >
            Y{i}
          </text>
        ))}

        {/* =======================
              NO FLY ZONES
        ======================= */}

        {noFlyZones.map((zone) => (

          <g key={zone.id}>

            <circle
              cx={zone.x}
              cy={zone.y}
              r={zone.radius}
              fill="url(#danger)"
            />

            <circle
              cx={zone.x}
              cy={zone.y}
              r={zone.radius}
              fill="none"
              stroke="#ff0033"
              strokeWidth="2"
              strokeDasharray="10 6"
            />

            <circle
              cx={zone.x}
              cy={zone.y}
              r={zone.radius * 0.65}
              fill="none"
              stroke="#ff0033"
              strokeWidth="1"
              opacity=".6"
            />

            <text
              x={zone.x}
              y={zone.y}
              textAnchor="middle"
              fill="#ff3355"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="bold"
            >
              {zone.id}
            </text>

            <text
              x={zone.x}
              y={zone.y + 16}
              textAnchor="middle"
              fill="#ff6666"
              fontSize="8"
              fontFamily="monospace"
            >
              NO FLY
            </text>

          </g>

        ))}

        {/* =======================
              OBSTACLES
        ======================= */}

        {obstacles.map((obs) => (

          <g key={obs.id}>

            <rect
              x={obs.x}
              y={obs.y}
              width={obs.width}
              height={obs.height}
              fill="#444"
              stroke="#999"
              strokeWidth="1.5"
            />

            <line
              x1={obs.x}
              y1={obs.y}
              x2={obs.x + obs.width}
              y2={obs.y + obs.height}
              stroke="#888"
            />

            <line
              x1={obs.x + obs.width}
              y1={obs.y}
              x2={obs.x}
              y2={obs.y + obs.height}
              stroke="#888"
            />

            <text
              x={obs.x + obs.width / 2}
              y={obs.y + obs.height / 2}
              textAnchor="middle"
              fill="white"
              fontSize="8"
              fontFamily="monospace"
            >
              BLOCK
            </text>

          </g>

        ))}
                {/* =======================
              BASE STATION
        ======================= */}

        <g>

          <circle
            cx={BASE_STATION.x}
            cy={BASE_STATION.y}
            r="28"
            fill="none"
            stroke="#00ff66"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          <circle
            cx={BASE_STATION.x}
            cy={BASE_STATION.y}
            r="6"
            fill="#00ff66"
          />

          <text
            x={BASE_STATION.x}
            y={BASE_STATION.y + 40}
            textAnchor="middle"
            fill="#00ff66"
            fontFamily="monospace"
            fontSize="10"
            fontWeight="bold"
          >
            BASE STATION
          </text>

        </g>

        {/* =======================
              HOSPITAL
        ======================= */}

        <g>

          <circle
            cx={HOSPITAL.x}
            cy={HOSPITAL.y}
            r="26"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="2"
            strokeDasharray="5 5"
          />

          <rect
            x={HOSPITAL.x - 10}
            y={HOSPITAL.y - 10}
            width="20"
            height="20"
            fill="#06111d"
            stroke="#00d4ff"
          />

          <line
            x1={HOSPITAL.x}
            y1={HOSPITAL.y - 6}
            x2={HOSPITAL.x}
            y2={HOSPITAL.y + 6}
            stroke="#00ff66"
            strokeWidth="2"
          />

          <line
            x1={HOSPITAL.x - 6}
            y1={HOSPITAL.y}
            x2={HOSPITAL.x + 6}
            y2={HOSPITAL.y}
            stroke="#00ff66"
            strokeWidth="2"
          />

          <text
            x={HOSPITAL.x}
            y={HOSPITAL.y - 22}
            textAnchor="middle"
            fill="#00d4ff"
            fontFamily="monospace"
            fontWeight="bold"
            fontSize="10"
          >
            HOSPITAL
          </text>

        </g>

        {/* =======================
              ROUTE VECTORS
        ======================= */}

        {showRoutes &&
          drones.map((drone) => {

            const completed =
              drone.completedPath.length > 0
                ? drone.completedPath
                    .map((p) => `${p.x},${p.y}`)
                    .join(" ") +
                  ` ${drone.x},${drone.y}`
                : "";

            const future =
              `${drone.x},${drone.y} ` +
              drone.path
                .map((p) => `${p.x},${p.y}`)
                .join(" ");

            return (

              <g key={drone.id}>

                {completed && (
                  <polyline
                    points={completed}
                    fill="none"
                    stroke="#00ff66"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                )}

                {future && (
                  <polyline
                    points={future}
                    fill="none"
                    stroke="#00d4ff"
                    strokeWidth="2"
                  />
                )}

              </g>

            );

          })}

        {/* =======================
              VICTIMS
        ======================= */}

        {victims.map((victim) => (

          <g
            key={victim.id}
            onClick={() => {
              if (victim.assignedDroneId)
                setSelectedDroneId(victim.assignedDroneId);
            }}
            className="cursor-pointer"
          >

            <circle
              cx={victim.x}
              cy={victim.y}
              r="12"
              fill="none"
              stroke="#ff0033"
              strokeWidth="1.5"
            />

            <circle
              cx={victim.x}
              cy={victim.y}
              r="4"
              fill="#ff0033"
            />

            <text
              x={victim.x}
              y={victim.y - 14}
              textAnchor="middle"
              fill="#ffaaaa"
              fontFamily="monospace"
              fontSize="10"
            >
              {victim.id}
            </text>

          </g>

        ))}

        {/* =======================
              DRONES
        ======================= */}

        {drones.map((drone) => {

          const selected =
            selectedDroneId === drone.id;

          let angle = 0;

          if (drone.path.length) {

            const next = drone.path[0];

            angle =
              Math.atan2(
                next.y - drone.y,
                next.x - drone.x
              ) * 180 / Math.PI;

          }

          return (

            <g
              key={drone.id}
              transform={`translate(${drone.x},${drone.y})`}
              onClick={() =>
                setSelectedDroneId(
                  selected ? null : drone.id
                )
              }
              className="cursor-pointer"
            >

              {selected && (

                <circle
                  r="18"
                  fill="none"
                  stroke="#00ffff"
                  strokeWidth="1"
                  strokeDasharray="5 4"
                />

              )}

              <circle
                r="18"
                fill="url(#droneGlow)"
              />

              <g transform={`rotate(${angle})`}>
                                <polygon
                  points="0,-10 -7,7 0,2 7,7"
                  fill={
                    selected
                      ? "#00ffff"
                      : "#00ff66"
                  }
                  stroke="white"
                  strokeWidth="1"
                />

                <line
                  x1="0"
                  y1="-10"
                  x2="0"
                  y2="-18"
                  stroke="white"
                  strokeWidth="1"
                />

              </g>

              <text
                x="12"
                y="5"
                fill="#00ffff"
                fontFamily="monospace"
                fontSize="10"
              >
                {drone.id}
              </text>

              <text
                x="12"
                y="18"
                fill="white"
                fontFamily="monospace"
                fontSize="8"
              >
                {Math.round(drone.battery)}%
              </text>

            </g>

          );

        })}

        {/* =======================
              COMPASS
        ======================= */}

        <g transform="translate(1130,70)">

          <circle
            r="35"
            fill="#081b2f"
            stroke="#00ffff"
            strokeWidth="2"
          />

          <circle
            r="28"
            fill="none"
            stroke="#00ffff"
            strokeDasharray="4 4"
          />

          <line
            x1="0"
            y1="-25"
            x2="0"
            y2="25"
            stroke="#00ffff"
          />

          <line
            x1="-25"
            y1="0"
            x2="25"
            y2="0"
            stroke="#00ffff"
          />

          <polygon
            points="0,-28 -5,-12 5,-12"
            fill="#ff3333"
          />

          <text
            x="0"
            y="-38"
            textAnchor="middle"
            fill="white"
            fontSize="10"
            fontFamily="monospace"
          >
            N
          </text>

        </g>

        {/* =======================
              LEGEND
        ======================= */}

        <g transform="translate(20,520)">

          <rect
            width="220"
            height="120"
            rx="8"
            fill="#06111d"
            stroke="#00ffff"
            opacity=".95"
          />

          <text
            x="15"
            y="20"
            fill="#00ffff"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            MAP LEGEND
          </text>

          <circle
            cx="20"
            cy="40"
            r="5"
            fill="#00ff66"
          />

          <text
            x="35"
            y="44"
            fill="white"
            fontSize="10"
          >
            Drone
          </text>

          <circle
            cx="20"
            cy="60"
            r="5"
            fill="#ff0033"
          />

          <text
            x="35"
            y="64"
            fill="white"
            fontSize="10"
          >
            Victim
          </text>

          <circle
            cx="20"
            cy="80"
            r="6"
            fill="none"
            stroke="#ff0033"
          />

          <text
            x="35"
            y="84"
            fill="white"
            fontSize="10"
          >
            No Fly Zone
          </text>

          <rect
            x="15"
            y="95"
            width="10"
            height="10"
            fill="#666"
          />

          <text
            x="35"
            y="104"
            fill="white"
            fontSize="10"
          >
            Obstacle
          </text>

        </g>

      </svg>

      {/* =======================
          BOTTOM CONTROL BAR
      ======================= */}

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-lg border border-cyan-500/30 rounded-xl px-5 py-3 flex items-center gap-5">
              <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-cyan-600 hover:bg-cyan-500 p-2 rounded-lg"
        >
          {isPlaying ? (
            <Pause size={18} />
          ) : (
            <Play size={18} />
          )}
        </button>

        <button
          onClick={onReset}
          className="bg-gray-700 hover:bg-gray-600 p-2 rounded-lg"
        >
          <RotateCcw size={18} />
        </button>

        <div className="flex items-center gap-2">

          <span className="text-white text-sm">
            Speed
          </span>

          {[1, 2, 4].map((s) => (

            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-3 py-1 rounded ${
                speed === s
                  ? "bg-cyan-600"
                  : "bg-gray-700"
              }`}
            >
              {s}x
            </button>

          ))}

        </div>

      </div>

    </div>

  );

}