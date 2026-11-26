"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  GraduationCap,
  DoorOpen,
  LogOut,
  ChevronRight,
  ShieldAlert,
  X,
  Navigation,
  Home,
  Map as MapIcon,
  Camera,
} from "lucide-react";
import {
  Student,
  Sector,
  SECTORS,
  MAP_NODES,
  getSectorOpenStatus,
  MapNode,
} from "@/data/campusData";
import SectorIcon from "./SectorIcon";
import SectorDetail from "./SectorDetail";
import CampusMap from "./CampusMap";
import ThemeToggle from "./ThemeToggle";
import AcademicDoodleBackground from "./AcademicDoodleBackground";

interface DashboardProps {
  student: Student;
  onLogout: () => void;
}

const QUICK_SEARCH_CHIPS = [
  "Crachá",
  "Boletos / Acordos",
  "TCC",
  "Cadastro facial",
  "Salas de estudo",
  "Emergência",
];

export default function Dashboard({ student, onLogout }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [activeTab, setActiveTab] = useState<"inicio" | "mapa">("inicio");
  const [mapDestinationId, setMapDestinationId] = useState(
    student.classroomNodeId
  );
  const [mapDestinationLabel, setMapDestinationLabel] = useState(
    student.classroom
  );
  const [originNodeId, setOriginNodeId] = useState("entrada-principal");

  const filteredSectors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SECTORS;

    return SECTORS.filter((sector) => {
      const inName = sector.name.toLowerCase().includes(q);
      const inDesc = sector.description.toLowerCase().includes(q);
      const inServices = sector.services.some((s) =>
        s.toLowerCase().includes(q)
      );
      const inKeywords = sector.keywords.some((k) =>
        k.toLowerCase().includes(q)
      );
      return inName || inDesc || inServices || inKeywords;
    });
  }, [searchQuery]);

  const firstName = student.name.split(" ")[0];

  const handleOpenSector = (sector: Sector) => {
    setSelectedSector(sector);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenClassroomMap = () => {
    setSelectedSector(null);
    setMapDestinationId(student.classroomNodeId);
    setMapDestinationLabel(student.classroom);
    setActiveTab("mapa");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMapNodeSelect = (node: MapNode) => {
    setMapDestinationId(node.id);
    setMapDestinationLabel(node.label);
  };

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#070D19] flex flex-col transition-colors duration-200">
      <AcademicDoodleBackground />

      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-20 bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-lg border-b border-[#E2E8F0] dark:border-[#1E293B] transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5">
          <div className="flex items-center justify-between gap-3">
            {/* Brand */}
            <button
              type="button"
              onClick={() => {
                setSelectedSector(null);
                setActiveTab("inicio");
              }}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <span className="h-9 w-9 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center shadow-xs group-hover:bg-[#2563EB] transition-colors shrink-0">
                <Navigation className="h-4 w-4 stroke-[2.3]" />
              </span>
              <div>
                <span className="block text-base font-extrabold tracking-tight text-[#0A2463] dark:text-slate-100 leading-none">
                  BoraAli
                </span>
                <span className="block text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  Universidade CEUMA • Campus Renascença
                </span>
              </div>
            </button>

            {/* Minimal Top Navigation: Início | Mapa */}
            <nav
              aria-label="Navegação principal"
              className="hidden sm:inline-flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-1"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedSector(null);
                  setActiveTab("inicio");
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "inicio" && !selectedSector
                    ? "bg-white dark:bg-[#1E293B] text-[#0A2463] dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-[#0A2463] dark:hover:text-slate-200"
                }`}
              >
                <Home className="h-3.5 w-3.5" />
                Início
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedSector(null);
                  setActiveTab("mapa");
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "mapa" && !selectedSector
                    ? "bg-white dark:bg-[#1E293B] text-[#0A2463] dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-[#0A2463] dark:hover:text-slate-200"
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" />
                Mapa
              </button>
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <ThemeToggle />
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 px-3 text-xs font-medium text-slate-700 dark:text-slate-300 transition-all duration-200 cursor-pointer"
                title="Sair / Trocar RA"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>

          {/* Mobile Nav Bar (Início | Mapa) + Student Greeting */}
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#0A2463] dark:text-slate-100 mr-1">
                Olá, {firstName}!
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                <GraduationCap className="h-3 w-3 text-[#1D4ED8] dark:text-blue-400" />
                {student.course}
              </span>
              <button
                type="button"
                onClick={handleOpenClassroomMap}
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-500/15 hover:bg-blue-100 dark:hover:bg-blue-500/25 border border-blue-200/80 dark:border-blue-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8] dark:text-blue-300 transition-colors cursor-pointer"
                title="Ver sala no mapa"
              >
                <DoorOpen className="h-3 w-3" />
                {student.classroom}
              </button>
            </div>

            {/* Mobile-only compact Início | Mapa switcher */}
            <div className="flex sm:hidden items-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-0.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedSector(null);
                  setActiveTab("inicio");
                }}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "inicio" && !selectedSector
                    ? "bg-white dark:bg-[#1E293B] text-[#0A2463] dark:text-white shadow-xs"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                Início
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedSector(null);
                  setActiveTab("mapa");
                }}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "mapa" && !selectedSector
                    ? "bg-white dark:bg-[#1E293B] text-[#0A2463] dark:text-white shadow-xs"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                Mapa
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {selectedSector ? (
          <SectorDetail
            sector={selectedSector}
            originNodeId={originNodeId}
            onOriginChange={setOriginNodeId}
            onBack={() => setSelectedSector(null)}
            onSelectSector={(s) => setSelectedSector(s)}
          />
        ) : activeTab === "mapa" ? (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0A2463] dark:text-slate-100">
                  Mapa do Campus
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Selecione um setor ou bloco para traçar sua rota
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MAP_NODES.filter((n) => n.sectorId).map((node) => {
                  const active = mapDestinationId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleMapNodeSelect(node)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border transition-all active:scale-95 cursor-pointer ${
                        active
                          ? "bg-[#1D4ED8] text-white border-transparent"
                          : "bg-white dark:bg-[#0F172A] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-300"
                      }`}
                    >
                      {node.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <CampusMap
              destinationNodeId={mapDestinationId}
              destinationLabel={mapDestinationLabel}
              originNodeId={originNodeId}
              onOriginChange={setOriginNodeId}
              onSelectDestinationNode={handleMapNodeSelect}
            />
          </div>
        ) : (
          <div className="space-y-7 animate-fadeIn">
            {/* Hero & Direct Search */}
            <section className="space-y-4">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A2463] dark:text-slate-100 leading-tight">
                  Chegue onde precisa.{" "}
                  <span className="text-[#1D4ED8] dark:text-blue-400">
                    Sem complicação.
                  </span>
                </h2>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm p-4 sm:p-5 space-y-3.5">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1D4ED8] dark:text-blue-400" />
                  <input
                    id="campus-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Busque uma sala, setor ou serviço..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-900/70 focus:bg-white dark:focus:bg-slate-900 focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/15 pl-10 pr-10 py-3 text-sm sm:text-base text-[#0A2463] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none transition-all duration-200"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      aria-label="Limpar busca"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Quick Access Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {QUICK_SEARCH_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() =>
                        setSearchQuery(
                          chip === "Boletos / Acordos" ? "boleto" : chip
                        )
                      }
                      className="rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-blue-50 dark:hover:bg-blue-500/15 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-300 dark:hover:border-blue-500/40 active:scale-95 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-blue-300 transition-all duration-150 cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Sectors Grid */}
            <section className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-bold text-[#0A2463] dark:text-slate-100">
                  {searchQuery
                    ? `Resultados (${filteredSectors.length})`
                    : `Setores do Campus (${SECTORS.length})`}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab("mapa")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Abrir planta baixa
                </button>
              </div>

              {filteredSectors.length === 0 ? (
                <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-[#E2E8F0] dark:border-[#1E293B] p-8 text-center space-y-2">
                  <p className="text-sm font-semibold text-[#0A2463] dark:text-slate-100">
                    Nenhum setor encontrado para &ldquo;{searchQuery}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Limpar busca
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                  {filteredSectors.map((sector) => {
                    const status = getSectorOpenStatus(sector.schedule);
                    return (
                      <button
                        key={sector.id}
                        type="button"
                        onClick={() => handleOpenSector(sector)}
                        className={`group text-left bg-white dark:bg-[#0F172A] rounded-2xl border p-4 sm:p-5 shadow-xs hover:shadow-md hover:shadow-blue-500/5 hover:-translate-y-1 active:scale-[0.98] transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                          sector.isUrgent
                            ? "border-rose-200 dark:border-rose-500/40 hover:border-rose-400 dark:hover:border-rose-400/70"
                            : "border-[#E2E8F0] dark:border-[#1E293B] hover:border-blue-300 dark:hover:border-blue-500/60"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div
                              className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-200 group-hover:scale-105 ${
                                sector.isUrgent
                                  ? "bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30"
                                  : "bg-blue-50 dark:bg-blue-500/15 text-[#1D4ED8] dark:text-blue-400 border-blue-100 dark:border-blue-500/30"
                              }`}
                            >
                              <SectorIcon
                                iconName={sector.iconName}
                                className="h-5 w-5"
                              />
                            </div>

                            <div className="flex items-center gap-1.5">
                              {sector.imageUrl && (
                                <span
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                                  title="Possui foto da fachada"
                                >
                                  <Camera className="h-3 w-3" />
                                </span>
                              )}
                              {sector.isUrgent && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
                                  <ShieldAlert className="h-3 w-3" />
                                  Urgência
                                </span>
                              )}
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium border ${
                                  status.isOpen
                                    ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30"
                                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    status.isOpen
                                      ? "bg-emerald-500"
                                      : "bg-slate-400"
                                  }`}
                                />
                                {status.isOpen ? "Aberto" : "Fechado"}
                              </span>
                            </div>
                          </div>

                          <h4 className="text-base font-bold text-[#0A2463] dark:text-slate-100 group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors leading-snug">
                            {sector.name}
                          </h4>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                            {sector.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                          <span className="text-slate-400 dark:text-slate-500 truncate">
                            {sector.locationRef}
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-semibold text-[#1D4ED8] dark:text-blue-400 group-hover:translate-x-0.5 transition-transform shrink-0 ml-2">
                            Ver rota
                            <ChevronRight className="h-4 w-4" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white/70 dark:bg-[#0F172A]/70 py-4 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        BoraAli • Universidade CEUMA — Campus Renascença
      </footer>
    </div>
  );
}
