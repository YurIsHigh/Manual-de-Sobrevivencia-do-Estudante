"use client";

import React, { useMemo, useState } from "react";
import {
  Navigation,
  LocateFixed,
  Footprints,
  MapPin,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from "lucide-react";
import {
  MAP_NODES,
  MAP_EDGES,
  SECTORS,
  findCampusRoute,
  getSectorOpenStatus,
  MapNode,
} from "@/data/campusData";
import { useTheme } from "./ThemeProvider";

interface CampusMapProps {
  destinationNodeId: string;
  destinationLabel: string;
  originNodeId: string;
  onOriginChange: (nodeId: string) => void;
  onSelectDestinationNode?: (node: MapNode) => void;
}

export default function CampusMap({
  destinationNodeId,
  destinationLabel,
  originNodeId,
  onOriginChange,
  onSelectDestinationNode,
}: CampusMapProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsToast, setGpsToast] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  const originOptions = useMemo(
    () => MAP_NODES.filter((n) => n.isOriginOption),
    []
  );

  const route = useMemo(
    () => findCampusRoute(originNodeId, destinationNodeId),
    [originNodeId, destinationNodeId]
  );

  const nodeMap = useMemo(() => {
    const record: Record<string, MapNode> = {};
    for (const n of MAP_NODES) record[n.id] = n;
    return record;
  }, []);

  const sectorStatusMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const s of SECTORS) {
      map[s.id] = getSectorOpenStatus(s.schedule).isOpen;
    }
    return map;
  }, []);

  const routePointsString = useMemo(() => {
    return route.pathIds
      .map((id) => {
        const node = nodeMap[id];
        return node ? `${node.x},${node.y}` : "";
      })
      .filter(Boolean)
      .join(" ");
  }, [route.pathIds, nodeMap]);

  const handleSimulateGPS = () => {
    setGpsLoading(true);
    setGpsToast(null);
    setTimeout(() => {
      const simulatedNode =
        originNodeId === "praca-gratidao"
          ? "entrada-principal"
          : "praca-gratidao";
      onOriginChange(simulatedNode);
      const label = nodeMap[simulatedNode]?.label ?? "Praça da Gratidão";
      setGpsToast(`Localização detectada: ${label}`);
      setGpsLoading(false);
    }, 450);
  };

  const originNode = nodeMap[originNodeId];
  const destNode = nodeMap[destinationNodeId];

  return (
    <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm overflow-hidden transition-colors duration-200">
      {/* Top Controls Header */}
      <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-[#1D4ED8] dark:text-blue-400 border border-blue-100 dark:border-blue-500/30 flex items-center justify-center shrink-0">
              <Navigation className="h-4 w-4 stroke-[2.2]" />
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#0A2463] dark:text-slate-100 leading-tight">
                Planta Baixa Interativa
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Destino:{" "}
                <span className="text-[#1D4ED8] dark:text-blue-400 font-semibold">
                  {destinationLabel}
                </span>
              </p>
            </div>
          </div>

          {/* Route Time & Distance Pill */}
          <div className="inline-flex items-center gap-2 rounded-xl bg-blue-50/80 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/30 px-3 py-1.5">
            <Footprints className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
            <div className="text-xs text-[#0A2463] dark:text-slate-100 font-semibold">
              {route.totalMeters === 0 ? (
                <span className="text-emerald-600 dark:text-emerald-400">
                  Você já está aqui
                </span>
              ) : (
                <span>
                  {route.estimatedMinutes} min • {route.totalMeters} m
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Origin Selector + GPS Button */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1">
            <label
              htmlFor="origin-select"
              className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5"
            >
              Onde você está agora?
            </label>
            <select
              id="origin-select"
              value={originNodeId}
              onChange={(e) => {
                onOriginChange(e.target.value);
                setGpsToast(null);
              }}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900 text-[#0A2463] dark:text-slate-100 text-sm font-medium px-3.5 py-2.5 focus:outline-none focus:border-[#1D4ED8] dark:focus:border-blue-400 transition-colors cursor-pointer"
            >
              {originOptions.map((node) => (
                <option key={node.id} value={node.id}>
                  {node.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:self-end">
            <button
              type="button"
              onClick={handleSimulateGPS}
              disabled={gpsLoading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] active:scale-[0.98] text-white text-sm font-semibold px-4 py-2.5 transition-all duration-200 cursor-pointer disabled:opacity-70"
            >
              <LocateFixed
                className={`h-4 w-4 ${gpsLoading ? "animate-spin" : ""}`}
              />
              <span>
                {gpsLoading ? "Localizando..." : "Usar minha localização"}
              </span>
            </button>
          </div>
        </div>

        {gpsToast && (
          <div className="flex items-center gap-2 text-xs text-[#1D4ED8] dark:text-blue-300 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-xl px-3.5 py-2">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>{gpsToast}</span>
          </div>
        )}
      </div>

      {/* Architectural Floor Plan Viewport */}
      <div className="relative bg-slate-50/70 dark:bg-[#070D19] p-3 sm:p-5 transition-colors duration-200">
        {/* Touch-friendly Zoom & Center Controls */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Campus Renascença • Térreo / Setores
          </span>
          <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
              className="h-7 w-7 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
              aria-label="Diminuir zoom"
              title="Diminuir zoom"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="h-7 px-2 rounded-lg flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
              title="Centralizar mapa"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Centralizar</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
              className="h-7 w-7 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
              aria-label="Aumentar zoom"
              title="Aumentar zoom"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="w-full overflow-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <div
            className="transition-transform duration-200 origin-top-left"
            style={{
              transform: `scale(${zoom})`,
              width: `${100 / 1}%`,
            }}
          >
            <svg
              viewBox="0 0 780 460"
              className="w-full min-w-[540px] h-auto select-none block"
              style={{ background: isDark ? "#0A1120" : "#F8FAFC" }}
              role="img"
              aria-label={`Planta baixa interativa do campus CEUMA mostrando rota de ${originNode?.label} até ${destinationLabel}`}
            >
              <defs>
                <pattern
                  id="blueprintGrid"
                  width="26"
                  height="26"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 26 0 L 0 0 0 26"
                    fill="none"
                    stroke={isDark ? "#1E293B" : "#E2E8F0"}
                    strokeWidth="0.65"
                  />
                </pattern>
              </defs>

              {/* Architectural Grid */}
              <rect width="780" height="460" fill="url(#blueprintGrid)" />

              {/* Outer Campus Structure Walls */}
              <rect
                x="24"
                y="26"
                width="732"
                height="410"
                rx="16"
                fill={isDark ? "#0F172A" : "#FFFFFF"}
                fillOpacity={isDark ? "0.8" : "0.92"}
                stroke={isDark ? "#334155" : "#94A3B8"}
                strokeWidth="2.5"
              />

              {/* Main Indoor Corridors */}
              <path
                d="M 80 350 L 310 250 L 560 250 M 200 110 L 680 110 M 310 250 L 310 195 M 430 110 L 430 185 M 560 155 L 560 355 M 235 355 L 565 355"
                fill="none"
                stroke={isDark ? "#1E293B" : "#F1F5F9"}
                strokeWidth="22"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Academic Blocks (Delimited Rooms) */}
              {[
                { x: 145, y: 66, w: 110, h: 66, title: "BLOCO A" },
                { x: 375, y: 66, w: 110, h: 66, title: "BLOCO B" },
                { x: 625, y: 66, w: 110, h: 66, title: "BLOCO C" },
                { x: 625, y: 336, w: 110, h: 66, title: "BLOCO D" },
              ].map((room) => (
                <g key={room.title}>
                  <rect
                    x={room.x}
                    y={room.y}
                    width={room.w}
                    height={room.h}
                    rx="10"
                    fill={isDark ? "#172554" : "#EFF6FF"}
                    fillOpacity={isDark ? "0.45" : "0.85"}
                    stroke={isDark ? "#3B82F6" : "#93C5FD"}
                    strokeWidth="1.5"
                  />
                  {/* Architectural door gap */}
                  <line
                    x1={room.x + room.w / 2 - 12}
                    y1={room.y + room.h}
                    x2={room.x + room.w / 2 + 12}
                    y2={room.y + room.h}
                    stroke={isDark ? "#0F172A" : "#FFFFFF"}
                    strokeWidth="3"
                  />
                </g>
              ))}

              {/* Plazas (Open Courtyard Areas) */}
              <circle
                cx="310"
                cy="250"
                r="48"
                fill={isDark ? "#064E3B" : "#ECFDF5"}
                fillOpacity={isDark ? "0.35" : "0.8"}
                stroke={isDark ? "#10B981" : "#6EE7B7"}
                strokeWidth="1.25"
                strokeDasharray="4 3"
              />
              <circle
                cx="560"
                cy="250"
                r="44"
                fill={isDark ? "#064E3B" : "#ECFDF5"}
                fillOpacity={isDark ? "0.35" : "0.8"}
                stroke={isDark ? "#10B981" : "#6EE7B7"}
                strokeWidth="1.25"
                strokeDasharray="4 3"
              />

              {/* Stairs / Elevator Waypoint Markers */}
              {[
                { x: 310, y: 110, label: "ESC" },
                { x: 560, y: 110, label: "ELEV" },
              ].map((st) => (
                <g key={st.label} transform={`translate(${st.x}, ${st.y})`}>
                  <rect
                    x="-16"
                    y="-10"
                    width="32"
                    height="20"
                    rx="4"
                    fill={isDark ? "#1E293B" : "#E2E8F0"}
                    stroke={isDark ? "#475569" : "#94A3B8"}
                    strokeWidth="1"
                  />
                  <text
                    textAnchor="middle"
                    y="3"
                    fontSize="8"
                    fontWeight="700"
                    fill={isDark ? "#94A3B8" : "#475569"}
                  >
                    {st.label}
                  </text>
                </g>
              ))}

              {/* Walkways Graph */}
              {MAP_EDGES.map((edge) => {
                const fromNode = nodeMap[edge.from];
                const toNode = nodeMap[edge.to];
                if (!fromNode || !toNode) return null;
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={isDark ? "#334155" : "#CBD5E1"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Active Route Glow Underlay */}
              {route.pathIds.length > 1 && (
                <polyline
                  points={routePointsString}
                  fill="none"
                  stroke={isDark ? "#3B82F6" : "#1D4ED8"}
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.22"
                />
              )}

              {/* Active Animated Route Dashed */}
              {route.pathIds.length > 1 && (
                <polyline
                  points={routePointsString}
                  fill="none"
                  stroke={isDark ? "#60A5FA" : "#2563EB"}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="10 8"
                  className="campus-route-line"
                />
              )}

              {/* Interactive Room & Sector Nodes */}
              {MAP_NODES.map((node) => {
                const isOrigin = node.id === originNodeId;
                const isDest = node.id === destinationNodeId;
                const isInRoute = route.pathIds.includes(node.id);
                const isOpen = node.sectorId
                  ? sectorStatusMap[node.sectorId]
                  : undefined;

                let fill = isDark ? "#1E293B" : "#FFFFFF";
                let stroke = isDark ? "#64748B" : "#64748B";
                let radius = 9;

                if (node.type === "plaza") {
                  fill = isDark ? "#065F46" : "#ECFDF5";
                  stroke = isDark ? "#34D399" : "#10B981";
                  radius = 11;
                } else if (node.type === "block") {
                  fill = isDark ? "#1E3A8A" : "#EFF6FF";
                  stroke = isDark ? "#60A5FA" : "#1D4ED8";
                  radius = 10;
                } else if (node.type === "entrance") {
                  fill = "#0A2463";
                  stroke = isDark ? "#60A5FA" : "#1D4ED8";
                  radius = 11;
                } else if (node.sectorId === "pronto-atendimento") {
                  fill = isDark ? "#4C0519" : "#FFF1F2";
                  stroke = isDark ? "#FB7185" : "#E11D48";
                  radius = 10;
                }

                if (isOrigin) {
                  fill = "#0A2463";
                  stroke = "#FFFFFF";
                  radius = 13;
                }
                if (isDest) {
                  fill = "#2563EB";
                  stroke = "#FFFFFF";
                  radius = 14;
                }

                const clickable = Boolean(
                  onSelectDestinationNode && node.sectorId
                );

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => {
                      if (clickable && onSelectDestinationNode) {
                        onSelectDestinationNode(node);
                      }
                    }}
                    className={clickable ? "cursor-pointer" : ""}
                  >
                    {(isOrigin || isDest) && (
                      <circle
                        r={radius + 7}
                        fill={isDest ? "#2563EB" : "#3B82F6"}
                        opacity="0.24"
                        className="animate-pulse"
                      />
                    )}

                    <circle
                      r={radius}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isDest || isOrigin ? 2.5 : 1.75}
                    />

                    {isOrigin && <circle r="4" fill="#FFFFFF" />}
                    {isDest && <circle r="4.5" fill="#FFFFFF" />}
                    {!isOrigin && !isDest && isInRoute && (
                      <circle r="3" fill="#2563EB" />
                    )}

                    {/* Room Status Indicator Dot on Sectors */}
                    {isOpen !== undefined && !isDest && !isOrigin && (
                      <circle
                        cx={radius - 1}
                        cy={-(radius - 1)}
                        r="3.2"
                        fill={isOpen ? "#10B981" : "#94A3B8"}
                        stroke={isDark ? "#0F172A" : "#FFFFFF"}
                        strokeWidth="1"
                      />
                    )}

                    {/* Label Pill */}
                    <g transform={`translate(0, ${radius + 14})`}>
                      <rect
                        x="-48"
                        y="-10"
                        width="96"
                        height="18"
                        rx="6"
                        fill={
                          isDest
                            ? "#1D4ED8"
                            : isOrigin
                            ? "#0A2463"
                            : isDark
                            ? "#0F172A"
                            : "#FFFFFF"
                        }
                        stroke={
                          isDest
                            ? "#60A5FA"
                            : isOrigin
                            ? "#3B82F6"
                            : isDark
                            ? "#334155"
                            : "#CBD5E1"
                        }
                        strokeWidth="1"
                      />
                      <text
                        textAnchor="middle"
                        y="3"
                        fontSize="9.5"
                        fontWeight={isDest || isOrigin ? "700" : "600"}
                        fill={
                          isDest || isOrigin
                            ? "#FFFFFF"
                            : isDark
                            ? "#E2E8F0"
                            : "#0A2463"
                        }
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Map Legend */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0A2463] ring-2 ring-blue-500/30" />
              Você ({originNode?.shortLabel})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] ring-2 ring-blue-500/30" />
              Destino ({destNode?.shortLabel})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Aberto
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
            Toque em uma sala para traçar rota
          </span>
        </div>
      </div>
    </div>
  );
}
