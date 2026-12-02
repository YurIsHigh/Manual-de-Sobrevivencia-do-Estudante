"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Search,
  MapPin,
  GraduationCap,
  DoorOpen,
  LogOut,
  ArrowUpRight,
  ShieldAlert,
  X,
  Navigation,
  Camera,
  Sparkles,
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

function getBentoSpan(sectorId: string): string {
  switch (sectorId) {
    case "cae":
      return "md:col-span-4";
    case "central-matricula":
    case "financeiro":
    case "coordenacao-curso":
    case "nadd":
      return "md:col-span-2";
    case "posso-ajudar":
    case "biblioteca":
    case "achados-perdidos":
    case "pronto-atendimento":
      return "md:col-span-3";
    default:
      return "md:col-span-2";
  }
}

export default function Dashboard({ student, onLogout }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [mapDestinationId, setMapDestinationId] = useState(
    student.classroomNodeId
  );
  const [mapDestinationLabel, setMapDestinationLabel] = useState(
    student.classroom
  );
  const [originNodeId, setOriginNodeId] = useState("entrada-principal");

  const sectorsRef = useRef<HTMLElement | null>(null);
  const mapRef = useRef<HTMLElement | null>(null);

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

  const scrollToSection = (section: "top" | "setores" | "mapa") => {
    if (section === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (section === "setores") {
      sectorsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (section === "mapa") {
      mapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleRouteToNode = (nodeId: string, label: string) => {
    setSelectedSector(null);
    setMapDestinationId(nodeId);
    setMapDestinationLabel(label);
    setTimeout(() => {
      mapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleMapNodeSelect = (node: MapNode) => {
    setMapDestinationId(node.id);
    setMapDestinationLabel(node.label);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToSection("setores");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050811] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-3 sm:pt-5 pb-12 space-y-8 sm:space-y-12">
        {/* Atmospheric Rounded Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0A369D] via-[#1E62D0] to-[#60A5FA] dark:from-[#0B1120] dark:via-[#0B1120] dark:to-[#070C18] border border-blue-400/20 dark:border-white/10 shadow-xl shadow-blue-950/15 dark:shadow-none px-4 sm:px-8 pt-4 sm:pt-6 pb-10 sm:pb-14">
          {/* Light mode cloud/sky diffused glow */}
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/30 blur-3xl dark:hidden"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 right-0 h-72 w-80 rounded-full bg-sky-200/35 blur-3xl dark:hidden"
            aria-hidden="true"
          />

          {/* Dark mode radial blue spotlight beam from top */}
          <div
            className="pointer-events-none absolute inset-0 hidden dark:block"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(59, 130, 246, 0.28), transparent 72%)",
            }}
            aria-hidden="true"
          />

          {/* Centered Floating Pill Navbar */}
          <header className="relative z-10 flex justify-center mb-8 sm:mb-10">
            <div className="w-full max-w-2xl flex items-center justify-between gap-2 rounded-full backdrop-blur-md bg-white/15 dark:bg-slate-900/80 border border-white/25 dark:border-white/10 pl-3 pr-1.5 py-1.5 shadow-lg shadow-slate-950/15">
              {/* Brand */}
              <button
                type="button"
                onClick={() => scrollToSection("top")}
                className="flex items-center gap-2 cursor-pointer shrink-0"
              >
                <span className="h-7 w-7 rounded-full bg-white text-[#0A369D] flex items-center justify-center shadow-xs">
                  <Navigation className="h-3.5 w-3.5 stroke-[2.4]" />
                </span>
                <span className="text-sm font-bold tracking-tight text-white">
                  BoraAli
                </span>
              </button>

              {/* Center Tabs */}
              <nav
                aria-label="Navegação rápida"
                className="flex items-center gap-0.5 sm:gap-1"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection("top")}
                  className="rounded-full px-2.5 sm:px-3.5 py-1 text-xs font-medium text-white bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
                >
                  Início
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("setores")}
                  className="rounded-full px-2.5 sm:px-3.5 py-1 text-xs font-medium text-blue-100 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  Setores
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("mapa")}
                  className="rounded-full px-2.5 sm:px-3.5 py-1 text-xs font-medium text-blue-100 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  Mapa
                </button>
              </nav>

              {/* Theme Toggle & Logout */}
              <div className="flex items-center gap-1.5 shrink-0">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex h-9 w-9 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-medium transition-colors cursor-pointer"
                  title="Sair / Trocar RA"
                  aria-label="Sair"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            </div>
          </header>

          {/* Hero Student Greeting & Search */}
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-5">
            {/* Student Context Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 px-3.5 py-1 text-xs font-medium text-white">
                <GraduationCap className="h-3.5 w-3.5 text-[#FACC15]" />
                {student.course}
              </span>
              <button
                type="button"
                onClick={() =>
                  handleRouteToNode(student.classroomNodeId, student.classroom)
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 px-3.5 py-1 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                <DoorOpen className="h-3.5 w-3.5 text-[#FACC15]" />
                <span>{student.classroom}</span>
              </button>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
              Olá, {firstName}!{" "}
              <span className="block text-blue-100/95 font-medium text-2xl sm:text-4xl mt-1">
                Para onde vamos hoje?
              </span>
            </h1>

            {/* Pill Smart Search Bar with Integrated Yellow Pill CTA */}
            <form onSubmit={handleSearchSubmit} className="pt-1">
              <div className="rounded-3xl sm:rounded-full bg-white/15 backdrop-blur-xl border border-white/25 p-1.5 shadow-xl shadow-slate-950/20">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      id="campus-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Qual setor ou serviço você procura hoje?"
                      className="w-full rounded-2xl sm:rounded-full bg-white dark:bg-slate-950/90 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 pl-10 pr-9 py-3 text-sm sm:text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                        aria-label="Limpar busca"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl sm:rounded-full bg-[#FACC15] hover:bg-[#fde047] active:scale-[0.98] text-[#050811] font-bold text-sm pl-5 pr-2 py-2 shadow-sm transition-all duration-200 cursor-pointer shrink-0"
                  >
                    <span>Buscar</span>
                    <span className="h-7 w-7 rounded-full bg-[#0A2463] text-white flex items-center justify-center">
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                  </button>
                </div>
              </div>
            </form>

            {/* Quick Search Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
              {QUICK_SEARCH_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setSearchQuery(
                      chip === "Boletos / Acordos" ? "boleto" : chip
                    );
                    scrollToSection("setores");
                  }}
                  className="rounded-full bg-white/12 hover:bg-white/25 border border-white/20 backdrop-blur-sm active:scale-95 px-3 py-1 text-xs font-medium text-white transition-all duration-150 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Minimal Metrics / Quick Status Strip */}
        <section
          aria-label="Resumo do campus"
          className="grid grid-cols-3 gap-3 sm:gap-6 px-2 py-2 border-b border-slate-100 dark:border-white/10 pb-6"
        >
          <div className="text-center sm:text-left">
            <p className="text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              12 <span className="text-[#1D4ED8] dark:text-blue-400">Setores</span>
            </p>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Mapeados no campus
            </p>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Tempo <span className="text-[#1D4ED8] dark:text-blue-400">Real</span>
            </p>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Rotas e distâncias
            </p>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Campus <span className="text-[#1D4ED8] dark:text-blue-400">CEUMA</span>
            </p>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Renascença • Guia 2026
            </p>
          </div>
        </section>

        {/* Bento Grid of Sectors */}
        <section ref={sectorsRef} className="space-y-6 scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 uppercase tracking-wider mb-1">
                <Sparkles className="h-3.5 w-3.5" />
                Explore o Campus
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {searchQuery
                  ? `Resultados para "${searchQuery}"`
                  : "Setores essenciais em um toque"}
              </h2>
            </div>

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="self-start sm:self-auto rounded-full border border-slate-200 dark:border-white/15 px-4 py-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
              >
                Mostrar todos os 12
              </button>
            )}
          </div>

          {filteredSectors.length === 0 ? (
            <div className="rounded-3xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-white/10 p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Nenhum setor encontrado para &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
              >
                Limpar filtro
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              {filteredSectors.map((sector) => {
                const status = getSectorOpenStatus(sector.schedule);
                const isBlueHighlight = sector.id === "cae" && !searchQuery;
                const isYellowHighlight =
                  sector.id === "biblioteca" && !searchQuery;

                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className={`${
                      searchQuery ? "md:col-span-2" : getBentoSpan(sector.id)
                    } group text-left rounded-3xl border p-5 sm:p-6 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                      isBlueHighlight
                        ? "bg-gradient-to-br from-[#0A369D] to-[#1D4ED8] text-white border-transparent shadow-lg shadow-blue-950/15"
                        : isYellowHighlight
                        ? "bg-[#FEF9C3]/80 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 hover:border-amber-400"
                        : sector.isUrgent
                        ? "bg-white dark:bg-[#0B1120] border-rose-200 dark:border-rose-500/40 hover:border-rose-400"
                        : "bg-[#F8FAFC] dark:bg-[#0B1120] border-slate-200/80 dark:border-white/10 hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div
                          className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                            isBlueHighlight
                              ? "bg-white/15 text-[#FACC15] border border-white/20"
                              : isYellowHighlight
                              ? "bg-[#FACC15] text-[#050811]"
                              : sector.isUrgent
                              ? "bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30"
                              : "bg-blue-50 dark:bg-blue-500/15 text-[#1D4ED8] dark:text-blue-400 border border-blue-100 dark:border-blue-500/30"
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
                              className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
                                isBlueHighlight
                                  ? "bg-white/15 text-white"
                                  : "bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-white/10"
                              }`}
                              title="Foto da fachada disponível"
                            >
                              <Camera className="h-3 w-3" />
                            </span>
                          )}
                          {sector.isUrgent && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 px-2.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
                              <ShieldAlert className="h-3 w-3" />
                              Urgência
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium border ${
                              isBlueHighlight
                                ? "bg-white/15 text-white border-white/20"
                                : status.isOpen
                                ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30"
                                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                status.isOpen
                                  ? "bg-emerald-400 animate-pulse"
                                  : "bg-slate-400"
                              }`}
                            />
                            {status.isOpen ? "Aberto" : "Fechado"}
                          </span>
                        </div>
                      </div>

                      <h3
                        className={`text-lg font-semibold tracking-tight leading-snug ${
                          isBlueHighlight
                            ? "text-white"
                            : "text-slate-900 dark:text-white group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors"
                        }`}
                      >
                        {sector.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs line-clamp-2 leading-relaxed ${
                          isBlueHighlight
                            ? "text-blue-100/90"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {sector.description}
                      </p>
                    </div>

                    <div
                      className={`mt-5 pt-3.5 border-t flex items-center justify-between text-xs ${
                        isBlueHighlight
                          ? "border-white/15 text-blue-100"
                          : "border-slate-200/70 dark:border-white/10 text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      <span className="truncate">{sector.locationRef}</span>
                      <span
                        className={`inline-flex items-center justify-center h-7 w-7 rounded-full shrink-0 ml-2 transition-transform duration-200 group-hover:translate-x-0.5 ${
                          isBlueHighlight
                            ? "bg-[#FACC15] text-[#050811]"
                            : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10"
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.2]" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Interactive Floor Plan Section */}
        <section ref={mapRef} className="space-y-4 scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 uppercase tracking-wider mb-1">
                <MapPin className="h-3.5 w-3.5" />
                Navegação Indoor
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Mapa Interativo do Campus
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {MAP_NODES.filter((n) => n.sectorId).map((node) => {
                const active = mapDestinationId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleMapNodeSelect(node)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold border transition-all active:scale-95 cursor-pointer ${
                      active
                        ? "bg-[#1D4ED8] text-white border-transparent"
                        : "bg-white dark:bg-[#0B1120] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-blue-300"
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
            onOpenSectorDetails={(sector) => setSelectedSector(sector)}
          />
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-white/10 py-6 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        BoraAli • Guia Inteligente do Campus CEUMA — Campus Renascença
      </footer>

      {/* Sector Detail Bottom Sheet / Modal */}
      {selectedSector && (
        <SectorDetail
          sector={selectedSector}
          onClose={() => setSelectedSector(null)}
          onRouteToSector={handleRouteToNode}
        />
      )}
    </div>
  );
}
