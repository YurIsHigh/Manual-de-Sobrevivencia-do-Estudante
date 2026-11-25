"use client";

import React, { useMemo, useState } from "react";
import {
  Navigation,
  LocateFixed,
  Footprints,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import {
  MAP_NODES,
  MAP_EDGES,
  findCampusRoute,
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
    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden transition-colors duration-200">
      {/* Minimalist Controls Header */}
      <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-xl bg-amber-500/15 dark:bg-amber-400/15 text-amber-600 dark:text-amber-400 border border-amber-500/25 flex items-center justify-center shrink-0">
              <Navigation className="h-4 w-4 stroke-[2.2]" />
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#0F2C59] dark:text-slate-100 leading-tight">
                Mapa do Campus & Rota
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Destino:{" "}
                <span className="text-[#1D4ED8] dark:text-blue-400 font-semibold">
                  {destinationLabel}
                </span>
              </p>
            </div>
          </div>

          {/* Distance & Time Pill */}
          <div className="inline-flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1.5">
            <Footprints className="h-4 w-4 text-amber-500 dark:text-amber-400 shrink-0" />
            <div className="text-xs text-[#0F2C59] dark:text-slate-200">
              {route.totalMeters === 0 ? (
                <span className="font-semibold text-amber-600 dark:text-amber-400">
                  Você já está aqui
                </span>
              ) : (
                <span className="font-semibold">
                  {route.estimatedMinutes} min a pé{" "}
                  <span className="text-slate-500 dark:text-slate-400 font-normal">
                    • aprox. {route.totalMeters}m
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Origin Selector + Simulated GPS Button */}
        <div className="flex flex-col sm:flex-row gap-3">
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
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 text-[#0F2C59] dark:text-slate-100 text-sm font-medium px-3.5 py-2.5 focus:outline-none focus:border-[#1D4ED8] dark:focus:border-blue-400 transition-colors cursor-pointer"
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
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0F2C59] text-sm font-semibold px-4 py-2.5 transition-all duration-200 cursor-pointer disabled:opacity-70"
            >
              <LocateFixed
                className={`h-4 w-4 ${gpsLoading ? "animate-spin" : ""}`}
              />
              <span>
                {gpsLoading
                  ? "Localizando..."
                  : "Usar minha localização atual"}
              </span>
            </button>
          </div>
        </div>

        {gpsToast && (
          <div className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-xl px-3.5 py-2">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>{gpsToast} (GPS Simulado)</span>
          </div>
        )}
      </div>

      {/* Interactive SVG Campus Map */}
      <div className="bg-slate-50/60 dark:bg-[#0B1120] p-3 sm:p-5 transition-colors duration-200">
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 780 460"
            className="w-full min-w-[520px] h-auto rounded-xl border border-slate-200/80 dark:border-slate-800 select-none"
            style={{ background: isDark ? "#0D1526" : "#F8FAFC" }}
            role="img"
            aria-label={`Mapa interativo do campus CEUMA mostrando rota de ${originNode?.label} até ${destinationLabel}`}
          >
            <defs>
              <pattern
                id="campusGrid"
                width="30"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 30 0 L 0 0 0 30"
                  fill="none"
                  stroke={isDark ? "#1E293B" : "#E2E8F0"}
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>

            {/* Background Grid */}
            <rect width="780" height="460" fill="url(#campusGrid)" />

            {/* Campus Perimeter */}
            <rect
              x="25"
              y="30"
              width="730"
              height="405"
              rx="20"
              fill={isDark ? "#111827" : "#FFFFFF"}
              fillOpacity={isDark ? "0.65" : "0.8"}
              stroke={isDark ? "#1E293B" : "#CBD5E1"}
              strokeWidth="1.25"
              strokeDasharray="6 4"
            />

            {/* Campus Plazas (Greenery) */}
            <circle
              cx="310"
              cy="250"
              r="52"
              fill={isDark ? "#064E3B" : "#DCFCE7"}
              opacity={isDark ? "0.45" : "0.7"}
            />
            <circle
              cx="560"
              cy="250"
              r="48"
              fill={isDark ? "#064E3B" : "#DCFCE7"}
              opacity={isDark ? "0.45" : "0.7"}
            />

            {/* Academic Blocks */}
            {[
              { x: 145, y: 68 },
              { x: 375, y: 68 },
              { x: 625, y: 68 },
              { x: 625, y: 335 },
            ].map((rect, i) => (
              <rect
                key={i}
                x={rect.x}
                y={rect.y}
                width="110"
                height="68"
                rx="12"
                fill={isDark ? "#1E293B" : "#EFF6FF"}
                stroke={isDark ? "#334155" : "#BFDBFE"}
                strokeWidth="1.25"
              />
            ))}

            {/* Campus Walkways (Edges) */}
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
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
              );
            })}

            {/* Active Route Underlay (Blue) */}
            {route.pathIds.length > 1 && (
              <polyline
                points={routePointsString}
                fill="none"
                stroke={isDark ? "#60A5FA" : "#1D4ED8"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.28"
              />
            )}

            {/* Active Animated Route (Amber/Gold Dashed) */}
            {route.pathIds.length > 1 && (
              <polyline
                points={routePointsString}
                fill="none"
                stroke={isDark ? "#FBBF24" : "#F59E0B"}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="10 8"
                className="campus-route-line"
              />
            )}

            {/* Nodes */}
            {MAP_NODES.map((node) => {
              const isOrigin = node.id === originNodeId;
              const isDest = node.id === destinationNodeId;
              const isInRoute = route.pathIds.includes(node.id);

              let fill = isDark ? "#1E293B" : "#FFFFFF";
              let stroke = isDark ? "#64748B" : "#64748B";
              let radius = 9.5;

              if (node.type === "plaza") {
                fill = isDark ? "#065F46" : "#ECFDF5";
                stroke = isDark ? "#34D399" : "#10B981";
                radius = 12;
              } else if (node.type === "block") {
                fill = isDark ? "#1E3A8A" : "#EFF6FF";
                stroke = isDark ? "#60A5FA" : "#1D4ED8";
                radius = 10.5;
              } else if (node.type === "entrance") {
                fill = isDark ? "#3B82F6" : "#0F2C59";
                stroke = isDark ? "#93C5FD" : "#0F2C59";
                radius = 11.5;
              } else if (node.sectorId === "pronto-atendimento") {
                fill = isDark ? "#4C0519" : "#FFF1F2";
                stroke = isDark ? "#FB7185" : "#E11D48";
                radius = 10.5;
              }

              if (isOrigin) {
                fill = isDark ? "#3B82F6" : "#1D4ED8";
                stroke = isDark ? "#0F172A" : "#FFFFFF";
                radius = 13.5;
              }
              if (isDest) {
                fill = isDark ? "#FBBF24" : "#F59E0B";
                stroke = "#0F2C59";
                radius = 14.5;
              }

              const clickable = Boolean(onSelectDestinationNode && node.sectorId);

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
                      fill={isDest ? "#F59E0B" : "#3B82F6"}
                      opacity="0.22"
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
                  {isDest && <circle r="4.5" fill="#0F2C59" />}
                  {!isOrigin && !isDest && isInRoute && (
                    <circle r="3" fill="#F59E0B" />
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
                          ? "#F59E0B"
                          : isOrigin
                          ? isDark
                            ? "#2563EB"
                            : "#1D4ED8"
                          : isDark
                          ? "#0F172A"
                          : "#FFFFFF"
                      }
                      stroke={
                        isDest
                          ? "#0F2C59"
                          : isOrigin
                          ? isDark
                            ? "#60A5FA"
                            : "#1D4ED8"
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
                        isDest
                          ? "#0F2C59"
                          : isOrigin
                          ? "#FFFFFF"
                          : isDark
                          ? "#E2E8F0"
                          : "#0F2C59"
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

        {/* Map Legend */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1D4ED8] dark:bg-blue-500 ring-2 ring-blue-500/25" />
              Origem ({originNode?.shortLabel})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500 dark:bg-amber-400 ring-2 ring-amber-500/25" />
              Destino ({destNode?.shortLabel})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-1 rounded-full bg-amber-500 dark:bg-amber-400" />
              Rota sugerida
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
            Clique nos setores do mapa para alternar destino
          </span>
        </div>
      </div>
    </div>
  );
}
