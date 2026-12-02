"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Navigation,
  LocateFixed,
  Footprints,
  MapPin,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Box,
  ArrowUpRight,
  Move,
  RotateCcw,
  RotateCw,
  Compass,
  X,
} from "lucide-react";
import {
  MAP_NODES,
  MAP_EDGES,
  SECTORS,
  Sector,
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
  onOpenSectorDetails?: (sector: Sector) => void;
}

/**
 * Projects 2D Campus Renascença coordinates into a 2.5D isometric view.
 */
function toIso(x: number, y: number): { sx: number; sy: number } {
  const dx = x - 390;
  const dy = y - 260;
  return {
    sx: 460 + (dx - dy * 1.1) * 0.72,
    sy: 270 + (dx * 0.36 + dy * 0.56) * 0.88,
  };
}

interface IsoPrismProps {
  footprint: [number, number][]; // [TL, TR, BR, BL]
  h: number;
  roofColor: string;
  leftColor: string;
  rightColor: string;
  strokeColor: string;
  isHighlighted?: boolean;
  highlightColor?: string;
  label?: string;
  labelColor?: string;
  glassFacade?: boolean;
  windows?: boolean;
  onClick?: () => void;
}

function IsoPrism({
  footprint,
  h,
  roofColor,
  leftColor,
  rightColor,
  strokeColor,
  isHighlighted,
  highlightColor = "#F59E0B",
  label,
  labelColor = "#FFFFFF",
  glassFacade = false,
  windows = true,
  onClick,
}: IsoPrismProps) {
  const base = footprint.map(([x, y]) => toIso(x, y));
  const roof = base.map((p) => ({ sx: p.sx, sy: p.sy - h }));
  const center = {
    sx: (roof[0].sx + roof[2].sx) / 2,
    sy: (roof[0].sy + roof[2].sy) / 2,
  };

  const frontLeftPts = `${base[3].sx},${base[3].sy} ${base[2].sx},${base[2].sy} ${roof[2].sx},${roof[2].sy} ${roof[3].sx},${roof[3].sy}`;
  const frontRightPts = `${base[2].sx},${base[2].sy} ${base[1].sx},${base[1].sy} ${roof[1].sx},${roof[1].sy} ${roof[2].sx},${roof[2].sy}`;
  const roofPts = roof.map((p) => `${p.sx},${p.sy}`).join(" ");
  const shadowPts = base.map((p) => `${p.sx + 5},${p.sy + 6}`).join(" ");

  return (
    <g onClick={onClick} className={onClick ? "cursor-pointer" : ""}>
      <polygon points={shadowPts} fill="#020617" opacity="0.14" />

      <polygon
        points={frontLeftPts}
        fill={leftColor}
        stroke={isHighlighted ? highlightColor : strokeColor}
        strokeWidth={isHighlighted ? "1.6" : "0.9"}
        strokeLinejoin="round"
      />

      <polygon
        points={frontRightPts}
        fill={rightColor}
        stroke={isHighlighted ? highlightColor : strokeColor}
        strokeWidth={isHighlighted ? "1.6" : "0.9"}
        strokeLinejoin="round"
      />

      {glassFacade && (
        <g opacity="0.65">
          {[0.25, 0.5, 0.75].map((t, i) => {
            const lx = base[3].sx + (base[2].sx - base[3].sx) * t;
            const ly = base[3].sy + (base[2].sy - base[3].sy) * t;
            return (
              <line
                key={i}
                x1={lx}
                y1={ly - 2}
                x2={lx}
                y2={ly - h + 2}
                stroke="#E0F2FE"
                strokeWidth="1.2"
              />
            );
          })}
          <line
            x1={base[3].sx + 3}
            y1={base[3].sy - h * 0.5}
            x2={base[2].sx - 3}
            y2={base[2].sy - h * 0.5}
            stroke="#BAE6FD"
            strokeWidth="1.4"
          />
        </g>
      )}

      {windows && !glassFacade && h >= 18 && (
        <g opacity="0.6">
          {[0.28, 0.55, 0.8].map((t, idx) => {
            const wx = base[3].sx + (base[2].sx - base[3].sx) * t;
            const wy = base[3].sy + (base[2].sy - base[3].sy) * t - h * 0.52;
            const dx = (base[2].sx - base[3].sx) * 0.08;
            const dy = (base[2].sy - base[3].sy) * 0.08;
            return (
              <line
                key={idx}
                x1={wx - dx}
                y1={wy - dy}
                x2={wx + dx}
                y2={wy + dy}
                stroke="#BAE6FD"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      )}

      <polygon
        points={roofPts}
        fill={roofColor}
        stroke={isHighlighted ? highlightColor : strokeColor}
        strokeWidth={isHighlighted ? "2" : "1"}
        strokeLinejoin="round"
      />

      {label && (
        <text
          x={center.sx}
          y={center.sy + 3}
          textAnchor="middle"
          fontSize="8"
          fontWeight="800"
          letterSpacing="0.06em"
          fill={labelColor}
          opacity="0.92"
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * External sidewalk tree (only used outside the building on Rua Josué Montello).
 */
function SidewalkTree({
  x,
  y,
  isDark,
}: {
  x: number;
  y: number;
  isDark: boolean;
}) {
  const { sx, sy } = toIso(x, y);
  return (
    <g transform={`translate(${sx}, ${sy})`}>
      <ellipse cx="2" cy="2" rx="6.5" ry="3.5" fill="#020617" opacity="0.16" />
      <rect x="-1.4" y="-6" width="2.8" height="6.5" fill="#78350F" rx="1" />
      <circle
        cx="0"
        cy="-10"
        r="6.5"
        fill={isDark ? "#059669" : "#22C55E"}
        stroke={isDark ? "#047857" : "#16A34A"}
        strokeWidth="0.9"
      />
      <circle
        cx="-1.8"
        cy="-12"
        r="3.2"
        fill={isDark ? "#10B981" : "#4ADE80"}
        opacity="0.7"
      />
    </g>
  );
}

/**
 * Minimalist indoor seating bench/table for covered plazas.
 */
function IndoorBench({
  x,
  y,
  isDark,
}: {
  x: number;
  y: number;
  isDark: boolean;
}) {
  const { sx, sy } = toIso(x, y);
  return (
    <g transform={`translate(${sx}, ${sy})`} opacity="0.88">
      <ellipse cx="0" cy="1.5" rx="7" ry="3.5" fill="#020617" opacity="0.12" />
      <rect
        x="-5.5"
        y="-3"
        width="11"
        height="4.5"
        rx="1.5"
        fill={isDark ? "#475569" : "#CBD5E1"}
        stroke={isDark ? "#94A3B8" : "#64748B"}
        strokeWidth="0.7"
      />
      <rect
        x="-3.5"
        y="-5"
        width="7"
        height="2.5"
        rx="1"
        fill={isDark ? "#64748B" : "#94A3B8"}
      />
    </g>
  );
}

/**
 * Discreet structural pillar inside the covered courtyard.
 */
function IndoorPillar({
  x,
  y,
  isDark,
}: {
  x: number;
  y: number;
  isDark: boolean;
}) {
  const { sx, sy } = toIso(x, y);
  return (
    <g transform={`translate(${sx}, ${sy})`}>
      <ellipse cx="0" cy="1" rx="3.5" ry="2" fill="#020617" opacity="0.15" />
      <rect
        x="-2"
        y="-24"
        width="4"
        height="24"
        rx="1"
        fill={isDark ? "#475569" : "#E2E8F0"}
        stroke={isDark ? "#64748B" : "#94A3B8"}
        strokeWidth="0.6"
      />
    </g>
  );
}

export default function CampusMap({
  destinationNodeId,
  destinationLabel,
  originNodeId,
  onOriginChange,
  onSelectDestinationNode,
  onOpenSectorDetails,
}: CampusMapProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsToast, setGpsToast] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showFloatingCard, setShowFloatingCard] = useState(true);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    moved: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
    moved: 0,
  });

  // Two-finger twist gesture tracking for mobile rotation
  const twistRef = useRef<{
    active: boolean;
    startAngle: number;
    origRotation: number;
  }>({
    active: false,
    startAngle: 0,
    origRotation: 0,
  });

  const originOptions = useMemo(
    () => MAP_NODES.filter((n) => n.isOriginOption),
    []
  );

  const route = useMemo(
    () => findCampusRoute(originNodeId, destinationNodeId),
    [originNodeId, destinationNodeId]
  );

  const nodeMap = useMemo(() => {
    const record: Record<string, MapNode & { sx: number; sy: number }> = {};
    for (const n of MAP_NODES) {
      const iso = toIso(n.x, n.y);
      record[n.id] = { ...n, ...iso };
    }
    return record;
  }, []);

  const sectorById = useMemo(() => {
    const map: Record<string, Sector> = {};
    for (const s of SECTORS) map[s.id] = s;
    return map;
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
        return node ? `${node.sx},${node.sy - 3}` : "";
      })
      .filter(Boolean)
      .join(" ");
  }, [route.pathIds, nodeMap]);

  const visiblePinNodes = useMemo(() => {
    return Object.values(nodeMap)
      .filter((n) => n.type !== "waypoint")
      .sort((a, b) => a.sy - b.sy);
  }, [nodeMap]);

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

  // Single-pointer Pan (mouse & single touch)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    if (twistRef.current.active) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
      moved: 0,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || twistRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    dragRef.current.moved = Math.hypot(dx, dy);
    setPan({
      x: Math.max(-240, Math.min(240, dragRef.current.origPanX + dx)),
      y: Math.max(-180, Math.min(180, dragRef.current.origPanY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  // Two-finger twist gesture for 360° mobile rotation
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      dragRef.current.active = false;
      setIsDragging(false);
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const angle =
        (Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * 180) /
        Math.PI;
      twistRef.current = {
        active: true,
        startAngle: angle,
        origRotation: rotationAngle,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (twistRef.current.active && e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const angle =
        (Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * 180) /
        Math.PI;
      const delta = angle - twistRef.current.startAngle;
      const normalized = (((twistRef.current.origRotation + delta) % 360) + 360) % 360;
      setRotationAngle(Math.round(normalized));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      twistRef.current.active = false;
    }
  };

  const handleNodeTap = (node: MapNode) => {
    if (dragRef.current.moved > 6) return;
    if (onSelectDestinationNode) {
      onSelectDestinationNode(node);
      setShowFloatingCard(true);
    }
  };

  const handleRotateBy = (delta: number) => {
    setRotationAngle((prev) => (((prev + delta) % 360) + 360) % 360);
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setRotationAngle(0);
  };

  const originNode = nodeMap[originNodeId];
  const destNode = nodeMap[destinationNodeId];
  const destSector = destNode?.sectorId
    ? sectorById[destNode.sectorId]
    : undefined;
  const destIsOpen = destNode?.sectorId
    ? sectorStatusMap[destNode.sectorId]
    : undefined;
  const isIndoorPlazaDest =
    destNode?.id === "praca-gratidao" || destNode?.id === "praca-pensador";

  // Isometric base campus slab & urban street corners
  const slabTL = toIso(55, 50);
  const slabTR = toIso(735, 50);
  const slabBR = toIso(735, 430);
  const slabBL = toIso(55, 430);
  const slabDepth = 16;

  // Rua Josué Montello (front urban strip outside the building)
  const streetTL = toIso(55, 432);
  const streetTR = toIso(540, 432);
  const streetBR = toIso(540, 478);
  const streetBL = toIso(55, 478);
  const streetMidL = toIso(65, 455);
  const streetMidR = toIso(530, 455);

  // Calçada Frontal
  const walkTL = toIso(60, 412);
  const walkTR = toIso(535, 412);
  const walkBR = toIso(535, 432);
  const walkBL = toIso(60, 432);

  // Indoor Continuous Ground Floor (Piso Interno Contínuo) covering courtyard & corridors
  const indoorFloorPoly = [
    toIso(115, 130),
    toIso(670, 130),
    toIso(670, 368),
    toIso(115, 368),
  ];

  // Praça da Gratidão & Praça do Pensador indoor zones
  const gratidaoPoly = [
    toIso(220, 200),
    toIso(480, 200),
    toIso(480, 298),
    toIso(220, 298),
  ];
  const pensadorPoly = [
    toIso(505, 195),
    toIso(620, 195),
    toIso(620, 295),
    toIso(505, 295),
  ];

  // Translucent Skylight / Glass Roof covering the indoor plazas & connecting frontal building to Blocks A–D
  const skylightPoly = [
    toIso(180, 145),
    toIso(635, 145),
    toIso(635, 320),
    toIso(180, 320),
  ];
  const skylightRoofH = 38;
  const skylightRoofPts = skylightPoly.map((p) => ({
    sx: p.sx,
    sy: p.sy - skylightRoofH,
  }));

  // Skylight structural beam grid lines (beams across X and Y)
  const skylightBeams = [0.25, 0.5, 0.75].map((t) => {
    const x = 180 + (635 - 180) * t;
    const p1 = toIso(x, 145);
    const p2 = toIso(x, 320);
    return {
      x1: p1.sx,
      y1: p1.sy - skylightRoofH,
      x2: p2.sx,
      y2: p2.sy - skylightRoofH,
    };
  });
  const skylightCrossBeams = [0.33, 0.66].map((t) => {
    const y = 145 + (320 - 145) * t;
    const p1 = toIso(180, y);
    const p2 = toIso(635, y);
    return {
      x1: p1.sx,
      y1: p1.sy - skylightRoofH,
      x2: p2.sx,
      y2: p2.sy - skylightRoofH,
    };
  });

  // Parking lot stalls (external front-right)
  const parkingSlots = [0, 1, 2, 3, 4].map((i) => {
    const x1 = 220 + i * 28;
    const p1 = toIso(x1, 388);
    const p2 = toIso(x1, 408);
    return { p1, p2 };
  });

  // Architectural 3D Buildings (Campus Renascença layout, sorted back-to-front)
  const architecturalBuildings = useMemo(() => {
    const blueRoof = isDark ? "#1E40AF" : "#0A2463";
    const blueLeft = isDark ? "#1E3A8A" : "#1D4ED8";
    const blueRight = isDark ? "#172554" : "#0F2C59";
    const blueStroke = isDark ? "#60A5FA" : "#1E40AF";

    const whiteRoof = isDark ? "#1E293B" : "#FFFFFF";
    const whiteLeft = isDark ? "#334155" : "#E2E8F0";
    const whiteRight = isDark ? "#0F172A" : "#CBD5E1";
    const whiteStroke = isDark ? "#475569" : "#94A3B8";

    const items: (IsoPrismProps & {
      id: string;
      sortY: number;
      targetNodeId?: string;
    })[] = [
      {
        id: "bloco-a",
        footprint: [
          [115, 85],
          [225, 85],
          [225, 155],
          [115, 155],
        ],
        h: 34,
        roofColor: blueRoof,
        leftColor: whiteLeft,
        rightColor: blueRight,
        strokeColor: blueStroke,
        label: "BLOCO A",
        isHighlighted: destinationNodeId === "bloco-a",
        sortY: toIso(170, 155).sy,
      },
      {
        id: "passarela-ab",
        footprint: [
          [225, 108],
          [325, 108],
          [325, 128],
          [225, 128],
        ],
        h: 14,
        roofColor: isDark ? "#334155" : "#CBD5E1",
        leftColor: isDark ? "#1E293B" : "#94A3B8",
        rightColor: isDark ? "#0F172A" : "#64748B",
        strokeColor: whiteStroke,
        windows: false,
        sortY: toIso(275, 128).sy,
      },
      {
        id: "bloco-b",
        footprint: [
          [325, 80],
          [445, 80],
          [445, 145],
          [325, 145],
        ],
        h: 36,
        roofColor: blueRoof,
        leftColor: whiteLeft,
        rightColor: blueRight,
        strokeColor: blueStroke,
        label: "BLOCO B",
        isHighlighted: destinationNodeId === "bloco-b",
        sortY: toIso(385, 145).sy,
      },
      {
        id: "sector-coordenacao",
        targetNodeId: "sector-coordenacao",
        footprint: [
          [450, 105],
          [540, 105],
          [540, 150],
          [450, 150],
        ],
        h: 22,
        roofColor: isDark ? "#0369A1" : "#0284C7",
        leftColor: isDark ? "#0EA5E9" : "#38BDF8",
        rightColor: isDark ? "#075985" : "#0284C7",
        strokeColor: isDark ? "#7DD3FC" : "#0369A1",
        glassFacade: true,
        label: "COORDENAÇÃO",
        isHighlighted: destinationNodeId === "sector-coordenacao",
        sortY: toIso(495, 150).sy,
      },
      {
        id: "bloco-c",
        footprint: [
          [548, 80],
          [670, 80],
          [670, 150],
          [548, 150],
        ],
        h: 38,
        roofColor: blueRoof,
        leftColor: whiteLeft,
        rightColor: blueRight,
        strokeColor: blueStroke,
        label: "BLOCO C",
        isHighlighted: destinationNodeId === "bloco-c",
        sortY: toIso(609, 150).sy,
      },
      {
        id: "bloco-d",
        footprint: [
          [635, 165],
          [715, 165],
          [715, 265],
          [635, 265],
        ],
        h: 32,
        roofColor: blueRoof,
        leftColor: whiteLeft,
        rightColor: blueRight,
        strokeColor: blueStroke,
        label: "BLOCO D",
        isHighlighted: destinationNodeId === "bloco-d",
        sortY: toIso(675, 265).sy,
      },
      {
        id: "sector-nadd",
        targetNodeId: "sector-nadd",
        footprint: [
          [305, 165],
          [390, 165],
          [390, 198],
          [305, 198],
        ],
        h: 16,
        roofColor: isDark ? "#4338CA" : "#4F46E5",
        leftColor: isDark ? "#3730A3" : "#6366F1",
        rightColor: isDark ? "#312E81" : "#4338CA",
        strokeColor: isDark ? "#A5B4FC" : "#3730A3",
        label: "NADD",
        isHighlighted: destinationNodeId === "sector-nadd",
        sortY: toIso(347, 198).sy,
      },
      {
        id: "sector-achados",
        targetNodeId: "sector-achados",
        footprint: [
          [125, 200],
          [192, 200],
          [192, 245],
          [125, 245],
        ],
        h: 16,
        roofColor: whiteRoof,
        leftColor: whiteLeft,
        rightColor: whiteRight,
        strokeColor: whiteStroke,
        label: "ACHADOS",
        labelColor: isDark ? "#E2E8F0" : "#0F2C59",
        isHighlighted: destinationNodeId === "sector-achados",
        sortY: toIso(158, 245).sy,
      },
      {
        id: "sector-pronto",
        targetNodeId: "sector-pronto",
        footprint: [
          [130, 265],
          [195, 265],
          [195, 305],
          [130, 305],
        ],
        h: 18,
        roofColor: isDark ? "#BE123C" : "#E11D48",
        leftColor: isDark ? "#9F1239" : "#F43F5E",
        rightColor: isDark ? "#881337" : "#BE123C",
        strokeColor: isDark ? "#FDA4AF" : "#9F1239",
        label: "SAÚDE",
        isHighlighted: destinationNodeId === "sector-pronto",
        sortY: toIso(162, 305).sy,
      },
      {
        id: "sector-biblioteca",
        targetNodeId: "sector-biblioteca",
        footprint: [
          [575, 285],
          [700, 285],
          [700, 365],
          [575, 365],
        ],
        h: 32,
        roofColor: isDark ? "#0F766E" : "#0D9488",
        leftColor: isDark ? "#115E59" : "#14B8A6",
        rightColor: isDark ? "#134E4A" : "#0F766E",
        strokeColor: isDark ? "#5EEAD4" : "#115E59",
        label: "BIBLIOTECA",
        isHighlighted: destinationNodeId === "sector-biblioteca",
        sortY: toIso(637, 365).sy,
      },
      {
        id: "edificio-frontal",
        footprint: [
          [185, 316],
          [525, 316],
          [525, 368],
          [185, 368],
        ],
        h: 28,
        roofColor: whiteRoof,
        leftColor: blueLeft,
        rightColor: blueRight,
        strokeColor: blueStroke,
        label: "EDIFÍCIO FRONTAL • ATENDIMENTO",
        labelColor: isDark ? "#E2E8F0" : "#0A2463",
        isHighlighted:
          destinationNodeId === "sector-posso-ajudar" ||
          destinationNodeId === "sector-matricula" ||
          destinationNodeId === "sector-cae" ||
          destinationNodeId === "sector-financeiro",
        sortY: toIso(355, 368).sy,
      },
    ];

    return items.sort((a, b) => a.sortY - b.sortY);
  }, [isDark, destinationNodeId]);

  // Tactile floor lines inside corridors & plazas
  const tactileMainA = toIso(450, 154);
  const tactileMainB = toIso(540, 154);
  const tactilePlazaA = toIso(235, 250);
  const tactilePlazaB = toIso(595, 250);

  // Indoor structural pillars around Praça da Gratidão & Praça do Pensador
  const indoorPillars = [
    { x: 225, y: 205 },
    { x: 350, y: 205 },
    { x: 475, y: 205 },
    { x: 225, y: 295 },
    { x: 475, y: 295 },
    { x: 565, y: 200 },
    { x: 565, y: 290 },
  ];

  // Minimalist indoor benches/tables inside the covered plazas
  const indoorBenches = [
    { x: 290, y: 235 },
    { x: 405, y: 235 },
    { x: 290, y: 270 },
    { x: 405, y: 270 },
    { x: 545, y: 235 },
    { x: 585, y: 265 },
  ];

  // External trees ONLY along the front sidewalk of Rua Josué Montello
  const sidewalkTrees = [
    { x: 85, y: 422 },
    { x: 115, y: 422 },
    { x: 215, y: 422 },
    { x: 455, y: 422 },
    { x: 515, y: 422 },
  ];

  const porticoPos = toIso(145, 405);

  return (
    <div className="bg-white dark:bg-[#0B1120] rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-sm overflow-hidden transition-colors duration-200">
      {/* Top Controls Header */}
      <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-white/10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-2xl bg-blue-50 dark:bg-blue-500/15 text-[#1D4ED8] dark:text-blue-400 border border-blue-100 dark:border-blue-500/30 flex items-center justify-center shrink-0">
              <Navigation className="h-4 w-4 stroke-[2.2]" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-tight">
                  Maquete 3D • Campus Renascença
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8] dark:text-blue-300">
                  <Box className="h-2.5 w-2.5" />
                  360°
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Destino:{" "}
                <span className="text-[#1D4ED8] dark:text-blue-400 font-semibold">
                  {destinationLabel}
                </span>
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 px-3.5 py-1.5">
            <Footprints className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <div className="text-xs text-slate-900 dark:text-white font-semibold">
              {route.totalMeters === 0 ? (
                <span className="text-emerald-700 dark:text-emerald-400">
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
              className="w-full rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm font-medium px-4 py-2.5 focus:outline-none focus:border-[#1D4ED8] dark:focus:border-blue-400 transition-colors cursor-pointer"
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
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1D4ED8] hover:bg-[#2563EB] active:scale-[0.98] text-white text-sm font-semibold px-5 py-2.5 transition-all duration-200 cursor-pointer disabled:opacity-70"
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
          <div className="flex items-center gap-2 text-xs text-[#1D4ED8] dark:text-blue-300 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-full px-4 py-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>{gpsToast}</span>
          </div>
        )}
      </div>

      {/* 3D Isometric Cutaway Viewport */}
      <div className="relative bg-[#F1F5F9] dark:bg-[#050811] p-3 sm:p-5 transition-colors duration-200">
        {/* Camera Controls: Rotate Left/Right, Reset, Zoom */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <Move className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
            Arraste ou gire com 2 dedos • Visão Raio-X
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Rotation Controls */}
            <div className="inline-flex items-center gap-0.5 rounded-full bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/10 p-1 shadow-xs">
              <button
                type="button"
                onClick={() => handleRotateBy(-45)}
                className="h-7 px-2 rounded-full flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
                aria-label="Girar mapa 45° para a esquerda"
                title="Girar Esquerda (-45°)"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">-45°</span>
              </button>
              <span className="px-1.5 text-[10px] font-bold text-[#1D4ED8] dark:text-blue-400 tabular-nums">
                {rotationAngle}°
              </span>
              <button
                type="button"
                onClick={() => handleRotateBy(45)}
                className="h-7 px-2 rounded-full flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
                aria-label="Girar mapa 45° para a direita"
                title="Girar Direita (+45°)"
              >
                <span className="hidden sm:inline">+45°</span>
                <RotateCw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Zoom & Center Controls */}
            <div className="inline-flex items-center gap-1 rounded-full bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/10 p-1 shadow-xs">
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))
                }
                className="h-7 w-7 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
                aria-label="Diminuir zoom"
                title="Diminuir zoom"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleResetView}
                className="h-7 px-2.5 rounded-full flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
                title="Resetar ângulo e centralizar"
              >
                <Maximize2 className="h-3 w-3" />
                <span>Centralizar</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.min(1.7, +(z + 0.15).toFixed(2)))
                }
                className="h-7 w-7 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
                aria-label="Aumentar zoom"
                title="Aumentar zoom"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* GPU-accelerated Pan, Zoom & 360° Rotate Viewport */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`relative w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 touch-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            background: isDark
              ? "radial-gradient(circle at 50% 45%, #0F172A 0%, #0B1120 100%)"
              : "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F1F5F9 100%)",
          }}
        >
          {/* Synchronized Compass / Orientation Indicator */}
          <div className="absolute top-3 left-3 z-10 flex items-center gap-2 rounded-full bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-md border border-slate-200 dark:border-white/15 px-2.5 py-1.5 shadow-sm pointer-events-none">
            <div
              className="h-6 w-6 rounded-full bg-blue-50 dark:bg-blue-500/15 text-[#0A2463] dark:text-blue-400 flex items-center justify-center transition-transform duration-200"
              style={{ transform: `rotate(${rotationAngle}deg)` }}
            >
              <Compass className="h-4 w-4" />
            </div>
            <div className="leading-none pr-1">
              <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Frente
              </span>
              <span className="block text-[10px] font-semibold text-slate-700 dark:text-slate-200">
                Josué Montello
              </span>
            </div>
          </div>

          <div
            className="transition-transform duration-150 ease-out origin-center will-change-transform"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom}) rotate(${rotationAngle}deg)`,
            }}
          >
            <svg
              viewBox="0 0 920 540"
              className="w-full h-auto min-h-[340px] sm:min-h-[430px] select-none block"
              role="img"
              aria-label={`Maquete 3D da Universidade CEUMA Campus Renascença mostrando rota de ${originNode?.label} até ${destinationLabel}`}
            >
              <defs>
                <filter
                  id="ceumaShadow"
                  x="-15%"
                  y="-15%"
                  width="130%"
                  height="130%"
                >
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="8"
                    floodColor="#020617"
                    floodOpacity={isDark ? "0.55" : "0.18"}
                  />
                </filter>
                <filter
                  id="ceumaRouteGlow"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                {/* Subtle porcelain/slate architectural tile grid for indoor floor */}
                <pattern
                  id="indoorTileGrid"
                  width="18"
                  height="18"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 18 0 L 0 0 0 18"
                    fill="none"
                    stroke={isDark ? "#334155" : "#CBD5E1"}
                    strokeWidth="0.55"
                    opacity="0.55"
                  />
                </pattern>
              </defs>

              {/* Rua Josué Montello (External Urban Frontage) */}
              <g>
                <polygon
                  points={`${streetTL.sx},${streetTL.sy} ${streetTR.sx},${streetTR.sy} ${streetBR.sx},${streetBR.sy} ${streetBL.sx},${streetBL.sy}`}
                  fill={isDark ? "#1E293B" : "#475569"}
                />
                <line
                  x1={streetMidL.sx}
                  y1={streetMidL.sy}
                  x2={streetMidR.sx}
                  y2={streetMidR.sy}
                  stroke="#F59E0B"
                  strokeWidth="1.6"
                  strokeDasharray="10 8"
                  opacity="0.75"
                />
                <text
                  x={(streetMidL.sx + streetMidR.sx) / 2 - 15}
                  y={(streetMidL.sy + streetMidR.sy) / 2 + 12}
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="0.08em"
                  fill={isDark ? "#94A3B8" : "#E2E8F0"}
                  transform={`rotate(20, ${(streetMidL.sx + streetMidR.sx) / 2}, ${
                    (streetMidL.sy + streetMidR.sy) / 2
                  })`}
                >
                  RUA JOSUÉ MONTELLO
                </text>
              </g>

              {/* 3D Campus Base Slab */}
              <g filter="url(#ceumaShadow)">
                <polygon
                  points={`${slabBL.sx},${slabBL.sy} ${slabBR.sx},${slabBR.sy} ${
                    slabBR.sx
                  },${slabBR.sy + slabDepth} ${slabBL.sx},${
                    slabBL.sy + slabDepth
                  }`}
                  fill={isDark ? "#1E293B" : "#CBD5E1"}
                />
                <polygon
                  points={`${slabBR.sx},${slabBR.sy} ${slabTR.sx},${slabTR.sy} ${
                    slabTR.sx
                  },${slabTR.sy + slabDepth} ${slabBR.sx},${
                    slabBR.sy + slabDepth
                  }`}
                  fill={isDark ? "#0F172A" : "#94A3B8"}
                />
                <polygon
                  points={`${slabTL.sx},${slabTL.sy} ${slabTR.sx},${slabTR.sy} ${slabBR.sx},${slabBR.sy} ${slabBL.sx},${slabBL.sy}`}
                  fill={isDark ? "#0F172A" : "#F8FAFC"}
                  stroke={isDark ? "#334155" : "#CBD5E1"}
                  strokeWidth="1.5"
                />
              </g>

              {/* External Front Sidewalk & Fence */}
              <polygon
                points={`${walkTL.sx},${walkTL.sy} ${walkTR.sx},${walkTR.sy} ${walkBR.sx},${walkBR.sy} ${walkBL.sx},${walkBL.sy}`}
                fill={isDark ? "#1E293B" : "#E2E8F0"}
                stroke={isDark ? "#475569" : "#94A3B8"}
                strokeWidth="1"
              />
              <line
                x1={walkBL.sx}
                y1={walkBL.sy}
                x2={walkBR.sx}
                y2={walkBR.sy}
                stroke="#0A2463"
                strokeWidth="2"
                strokeDasharray="4 3"
                opacity="0.6"
              />

              {/* External Parking Stalls */}
              <g opacity="0.75">
                {parkingSlots.map((slot, idx) => (
                  <line
                    key={idx}
                    x1={slot.p1.sx}
                    y1={slot.p1.sy}
                    x2={slot.p2.sx}
                    y2={slot.p2.sy}
                    stroke={isDark ? "#64748B" : "#94A3B8"}
                    strokeWidth="1.4"
                  />
                ))}
                <text
                  x={toIso(365, 398).sx}
                  y={toIso(365, 398).sy + 4}
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#64748B"
                >
                  P • ESTACIONAMENTO
                </text>
              </g>

              {/* Continuous Indoor Ground Floor (Porcelain/Slate + Architectural Tile Grid) */}
              <polygon
                points={indoorFloorPoly.map((p) => `${p.sx},${p.sy}`).join(" ")}
                fill={isDark ? "#0F172A" : "#F1F5F9"}
              />
              <polygon
                points={indoorFloorPoly.map((p) => `${p.sx},${p.sy}`).join(" ")}
                fill="url(#indoorTileGrid)"
              />

              {/* Praça da Gratidão (Indoor Covered Plaza Floor) */}
              <polygon
                points={gratidaoPoly.map((p) => `${p.sx},${p.sy}`).join(" ")}
                fill={isDark ? "#1E293B" : "#E2E8F0"}
                fillOpacity={isDark ? "0.7" : "0.75"}
                stroke={isDark ? "#475569" : "#CBD5E1"}
                strokeWidth="1.1"
              />

              {/* Praça do Pensador (Indoor Covered Plaza Floor) */}
              <polygon
                points={pensadorPoly.map((p) => `${p.sx},${p.sy}`).join(" ")}
                fill={isDark ? "#1E293B" : "#E2E8F0"}
                fillOpacity={isDark ? "0.6" : "0.65"}
                stroke={isDark ? "#475569" : "#CBD5E1"}
                strokeWidth="1.1"
              />

              {/* Realistic Indoor Corridors & Paved Walkways */}
              {MAP_EDGES.map((edge) => {
                const fromNode = nodeMap[edge.from];
                const toNode = nodeMap[edge.to];
                if (!fromNode || !toNode) return null;
                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <line
                      x1={fromNode.sx}
                      y1={fromNode.sy + 1.5}
                      x2={toNode.sx}
                      y2={toNode.sy + 1.5}
                      stroke={isDark ? "#0B1120" : "#CBD5E1"}
                      strokeWidth="7.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1={fromNode.sx}
                      y1={fromNode.sy}
                      x2={toNode.sx}
                      y2={toNode.sy}
                      stroke={isDark ? "#334155" : "#FFFFFF"}
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}

              {/* Tactile Floor Guide Lines (Coordenação + Praça Central) */}
              <line
                x1={tactileMainA.sx}
                y1={tactileMainA.sy}
                x2={tactileMainB.sx}
                y2={tactileMainB.sy}
                stroke="#F59E0B"
                strokeWidth="2.2"
                strokeDasharray="3 2"
                opacity="0.85"
              />
              <line
                x1={tactilePlazaA.sx}
                y1={tactilePlazaA.sy}
                x2={tactilePlazaB.sx}
                y2={tactilePlazaB.sy}
                stroke="#F59E0B"
                strokeWidth="1.6"
                strokeDasharray="3 3"
                opacity="0.6"
              />

              {/* Indoor Benches/Tables inside Plazas */}
              {indoorBenches.map((b, i) => (
                <IndoorBench key={i} x={b.x} y={b.y} isDark={isDark} />
              ))}

              {/* Animated 3D Route Along Real Indoor Corridors */}
              {route.pathIds.length > 1 && (
                <g filter="url(#ceumaRouteGlow)">
                  <polyline
                    points={routePointsString}
                    fill="none"
                    stroke={isDark ? "#F59E0B" : "#2563EB"}
                    strokeWidth="8.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.3"
                  />
                  <polyline
                    points={routePointsString}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="10 8"
                    className="campus-route-line"
                  />
                </g>
              )}

              {/* Discreet Structural Pillars Supporting the Glass Skylight */}
              {indoorPillars.map((p, i) => (
                <IndoorPillar key={i} x={p.x} y={p.y} isDark={isDark} />
              ))}

              {/* 3D Architectural Buildings (Painter's Order) */}
              {architecturalBuildings.map((b) => {
                const { id, targetNodeId, ...prismProps } = b;
                // Exclude sortY safely without unused-vars warning
                const cleanProps = {
                  footprint: prismProps.footprint,
                  h: prismProps.h,
                  roofColor: prismProps.roofColor,
                  leftColor: prismProps.leftColor,
                  rightColor: prismProps.rightColor,
                  strokeColor: prismProps.strokeColor,
                  isHighlighted: prismProps.isHighlighted,
                  label: prismProps.label,
                  labelColor: prismProps.labelColor,
                  glassFacade: prismProps.glassFacade,
                  windows: prismProps.windows,
                };
                return (
                  <IsoPrism
                    key={id}
                    {...cleanProps}
                    onClick={
                      targetNodeId
                        ? () => {
                            const n = nodeMap[targetNodeId];
                            if (n) handleNodeTap(n);
                          }
                        : undefined
                    }
                  />
                );
              })}

              {/* Translucent Skylight / Glass Roof over Praça da Gratidão & Praça do Pensador (Cutaway X-Ray) */}
              <g pointerEvents="none">
                <polygon
                  points={skylightRoofPts.map((p) => `${p.sx},${p.sy}`).join(" ")}
                  fill={
                    isDark
                      ? "rgba(59, 130, 246, 0.10)"
                      : "rgba(255, 255, 255, 0.22)"
                  }
                  stroke="rgba(148, 163, 184, 0.45)"
                  strokeWidth="1.2"
                />
                {skylightBeams.map((beam, i) => (
                  <line
                    key={`sb-${i}`}
                    x1={beam.x1}
                    y1={beam.y1}
                    x2={beam.x2}
                    y2={beam.y2}
                    stroke="rgba(148, 163, 184, 0.45)"
                    strokeWidth="0.9"
                    strokeDasharray="4 3"
                  />
                ))}
                {skylightCrossBeams.map((beam, i) => (
                  <line
                    key={`scb-${i}`}
                    x1={beam.x1}
                    y1={beam.y1}
                    x2={beam.x2}
                    y2={beam.y2}
                    stroke="rgba(148, 163, 184, 0.45)"
                    strokeWidth="0.9"
                  />
                ))}
              </g>

              {/* External Trees ONLY on Rua Josué Montello Sidewalk */}
              {sidewalkTrees.map((t, i) => (
                <SidewalkTree key={i} x={t.x} y={t.y} isDark={isDark} />
              ))}

              {/* Pórtico Clássico Branco de Entrada Principal */}
              <g
                transform={`translate(${porticoPos.sx}, ${porticoPos.sy})`}
                onClick={() => {
                  const n = nodeMap["entrada-principal"];
                  if (n) handleNodeTap(n);
                }}
                className="cursor-pointer"
              >
                <ellipse
                  cx="0"
                  cy="2"
                  rx="24"
                  ry="10"
                  fill="#020617"
                  opacity="0.2"
                />
                {[-15, -7, 7, 15].map((cx) => (
                  <rect
                    key={cx}
                    x={cx - 1.5}
                    y="-20"
                    width="3"
                    height="20"
                    fill="#FFFFFF"
                    stroke="#94A3B8"
                    strokeWidth="0.6"
                  />
                ))}
                <rect
                  x="-19"
                  y="-24"
                  width="38"
                  height="5"
                  fill="#0A2463"
                  stroke="#FFFFFF"
                  strokeWidth="0.6"
                />
                <polygon
                  points="-21,-24 0,-36 21,-24"
                  fill="#FFFFFF"
                  stroke="#0A2463"
                  strokeWidth="1.2"
                />
                <circle cx="0" cy="-28" r="2.2" fill="#F59E0B" />
              </g>

              {/* Interactive Pins & Counter-Rotated Billboard Labels */}
              {visiblePinNodes.map((node) => {
                const isOrigin = node.id === originNodeId;
                const isDest = node.id === destinationNodeId;
                const isInRoute = route.pathIds.includes(node.id);
                const isOpen = node.sectorId
                  ? sectorStatusMap[node.sectorId]
                  : undefined;

                const clickable = Boolean(onSelectDestinationNode);

                // Staggered heights on the frontal wing to prevent label overlap on 375px–430px screens
                let lift = 18;
                if (node.type === "block") lift = 48;
                else if (node.id === "sector-biblioteca") lift = 44;
                else if (node.id === "sector-posso-ajudar") lift = 34;
                else if (node.id === "sector-matricula") lift = 54;
                else if (node.id === "sector-cae") lift = 34;
                else if (node.id === "sector-financeiro") lift = 54;
                else if (node.id === "sector-coordenacao") lift = 34;
                else if (
                  node.id === "sector-nadd" ||
                  node.id === "sector-pronto" ||
                  node.id === "sector-achados"
                ) {
                  lift = 28;
                } else if (node.id === "entrada-principal") {
                  lift = 44;
                }

                let pinFill = isDark ? "#1E293B" : "#FFFFFF";
                let pinStroke = isDark ? "#94A3B8" : "#0A2463";

                if (node.type === "plaza") {
                  pinFill = isDark ? "#1E293B" : "#F8FAFC";
                  pinStroke = "#1D4ED8";
                } else if (node.type === "block") {
                  pinFill = isDark ? "#1E3A8A" : "#EFF6FF";
                  pinStroke = "#2563EB";
                } else if (node.type === "entrance") {
                  pinFill = "#0A2463";
                  pinStroke = "#FFFFFF";
                } else if (node.sectorId === "pronto-atendimento") {
                  pinFill = isDark ? "#881337" : "#FFF1F2";
                  pinStroke = "#E11D48";
                }

                if (isOrigin) {
                  pinFill = "#2563EB";
                  pinStroke = "#FFFFFF";
                }
                if (isDest) {
                  pinFill = "#F59E0B";
                  pinStroke = "#0A2463";
                }

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.sx}, ${node.sy - lift})`}
                    onClick={() => handleNodeTap(node)}
                    className={clickable ? "cursor-pointer" : ""}
                  >
                    {/* Vertical stem (stays anchored to building/floor) */}
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2={lift - 6}
                      stroke={
                        isDest
                          ? "#F59E0B"
                          : isOrigin
                          ? "#2563EB"
                          : isDark
                          ? "#64748B"
                          : "#94A3B8"
                      }
                      strokeWidth={isDest || isOrigin ? "2" : "1.1"}
                      strokeDasharray={isDest || isOrigin ? undefined : "2 2"}
                      opacity="0.8"
                    />

                    {/* Billboarded Pin + Label (always horizontal regardless of map rotation) */}
                    <g transform={`rotate(${-rotationAngle})`}>
                      {(isOrigin || isDest) && (
                        <circle
                          r="15"
                          fill={isDest ? "#F59E0B" : "#2563EB"}
                          opacity="0.3"
                          className="animate-pulse"
                        />
                      )}

                      <circle
                        r={isDest ? 9.5 : isOrigin ? 8.5 : 6}
                        fill={pinFill}
                        stroke={pinStroke}
                        strokeWidth={isDest || isOrigin ? 2.2 : 1.5}
                      />

                      {isOrigin && <circle r="3" fill="#FFFFFF" />}
                      {isDest && <circle r="3.5" fill="#0A2463" />}
                      {!isOrigin && !isDest && isInRoute && (
                        <circle r="2.2" fill="#F59E0B" />
                      )}

                      {isOpen !== undefined && !isDest && !isOrigin && (
                        <circle
                          cx="5"
                          cy="-5"
                          r="2.6"
                          fill={isOpen ? "#10B981" : "#94A3B8"}
                          stroke={isDark ? "#0B1120" : "#FFFFFF"}
                          strokeWidth="1"
                        />
                      )}

                      <g transform="translate(0, -14)">
                        <rect
                          x="-41"
                          y="-9.5"
                          width="82"
                          height="16.5"
                          rx="8"
                          fill={
                            isDest
                              ? "#F59E0B"
                              : isOrigin
                              ? "#0A2463"
                              : isDark
                              ? "#0F172A"
                              : "#FFFFFF"
                          }
                          fillOpacity="0.96"
                          stroke={
                            isDest
                              ? "#0A2463"
                              : isOrigin
                              ? "#60A5FA"
                              : isDark
                              ? "#334155"
                              : "#CBD5E1"
                          }
                          strokeWidth="1"
                        />
                        <text
                          textAnchor="middle"
                          y="2"
                          fontSize="8.2"
                          fontWeight={isDest || isOrigin ? "700" : "600"}
                          fill={
                            isDest
                              ? "#0A2463"
                              : isOrigin
                              ? "#FFFFFF"
                              : isDark
                              ? "#E2E8F0"
                              : "#0F172A"
                          }
                        >
                          {node.shortLabel}
                        </text>
                      </g>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Compact Floating Bottom Card */}
          {showFloatingCard && destNode && (
            <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 sm:w-80 z-10 rounded-2xl bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-md border border-slate-200 dark:border-white/15 shadow-xl p-3.5 animate-fadeIn">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                    {destIsOpen !== undefined && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                          destIsOpen
                            ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            destIsOpen ? "bg-emerald-500" : "bg-slate-400"
                          }`}
                        />
                        {destIsOpen ? "Aberto" : "Fechado"}
                      </span>
                    )}

                    {isIndoorPlazaDest && (
                      <span className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 px-2 py-0.5 text-[10px] font-semibold text-[#1D4ED8] dark:text-blue-300">
                        Área interna de convivência • Térreo
                      </span>
                    )}

                    <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      {route.totalMeters === 0
                        ? "Local atual"
                        : `${route.estimatedMinutes} min • ${route.totalMeters} m`}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {destSector ? destSector.name : destNode.label}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFloatingCard(false)}
                  className="h-6 w-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Ocultar cartão"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {destSector && onOpenSectorDetails && (
                <button
                  type="button"
                  onClick={() => onOpenSectorDetails(destSector)}
                  className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0A2463] hover:bg-[#2563EB] text-white text-xs font-semibold px-3.5 py-2 transition-colors cursor-pointer"
                >
                  <span>Ver detalhes e serviços</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Map Legend */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] ring-2 ring-blue-500/30" />
              Você ({originNode?.shortLabel})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B] ring-2 ring-amber-500/30" />
              Destino ({destNode?.shortLabel})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Aberto
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
            Toque em um setor ou praça interna
          </span>
        </div>
      </div>
    </div>
  );
}
