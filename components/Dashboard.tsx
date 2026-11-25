"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  GraduationCap,
  DoorOpen,
  LogOut,
  ChevronRight,
  Clock,
  Sparkles,
  ShieldAlert,
  X,
  Compass,
} from "lucide-react";
import {
  Student,
  Sector,
  SECTORS,
  getSectorOpenStatus,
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
  "Horas complementares",
  "Cadastro facial",
  "Salas de estudo",
  "Emergência",
];

export default function Dashboard({ student, onLogout }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [showClassroomMap, setShowClassroomMap] = useState(false);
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
    setShowClassroomMap(false);
    setSelectedSector(sector);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenClassroomMap = () => {
    setSelectedSector(null);
    setShowClassroomMap(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090E1A] flex flex-col transition-colors duration-200">
      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-20 bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedSector(null);
                  setShowClassroomMap(false);
                }}
                className="h-10 w-10 rounded-xl bg-[#0F2C59] dark:bg-blue-500/15 text-amber-400 border border-transparent dark:border-blue-500/30 flex items-center justify-center shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                title="Início do Manual"
              >
                <GraduationCap className="h-5 w-5 stroke-[2]" />
              </button>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#1D4ED8] dark:text-blue-400 uppercase tracking-wider truncate">
                  Manual de Sobrevivência • CEUMA
                </p>
                <h1 className="text-lg sm:text-xl font-bold text-[#0F2C59] dark:text-slate-100 leading-tight truncate">
                  Olá, {firstName}!
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <ThemeToggle />
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors duration-200 cursor-pointer"
                title="Trocar RA"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Trocar RA</span>
              </button>
            </div>
          </div>

          {/* Student Context Badges */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300">
              <GraduationCap className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
              <span>{student.course}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300">
              <DoorOpen className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
              <span>{student.classroom}</span>
            </span>

            <button
              type="button"
              onClick={handleOpenClassroomMap}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-[#0F2C59] px-3 py-1 text-xs font-semibold transition-colors duration-200 cursor-pointer"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Ver minha sala no mapa</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9">
        {selectedSector ? (
          <SectorDetail
            sector={selectedSector}
            originNodeId={originNodeId}
            onOriginChange={setOriginNodeId}
            onBack={() => setSelectedSector(null)}
            onSelectSector={(s) => setSelectedSector(s)}
          />
        ) : showClassroomMap ? (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowClassroomMap(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-[#111827] hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 px-3.5 py-2 text-sm font-medium text-[#0F2C59] dark:text-slate-200 transition-colors cursor-pointer"
              >
                <span>← Voltar ao Painel</span>
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Rota para sua sala:{" "}
                <strong className="text-[#0F2C59] dark:text-slate-100">
                  {student.classroom}
                </strong>
              </span>
            </div>

            <CampusMap
              destinationNodeId={student.classroomNodeId}
              destinationLabel={student.classroom}
              originNodeId={originNodeId}
              onOriginChange={setOriginNodeId}
            />
          </div>
        ) : (
          <div className="space-y-8 animate-fadeIn">
            {/* Minimalist Intro + Central Search */}
            <section className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6 transition-colors duration-200">
              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-amber-500/15 dark:bg-amber-400/15 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#0F2C59] dark:text-slate-100">
                    Seu guia rápido no campus CEUMA
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Encontre setores, horários de funcionamento e rotas até onde
                    você precisa ir.
                  </p>
                </div>
              </div>

              {/* Search Bar */}
              <div className="space-y-3">
                <label
                  htmlFor="campus-search"
                  className="block text-sm font-semibold text-[#0F2C59] dark:text-slate-200"
                >
                  Aonde você deseja ir ou o que precisa resolver hoje?
                </label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1D4ED8] dark:text-blue-400" />
                  <input
                    id="campus-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder='Ex: "crachá", "PROUNI", "cadastro facial", "livro", "emergência"...'
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/70 focus:bg-white dark:focus:bg-slate-900 focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/15 pl-11 pr-10 py-3.5 text-sm sm:text-base text-[#0F2C59] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none transition-all duration-200"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      aria-label="Limpar busca"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Quick Search Chips */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-amber-500 dark:text-amber-400" />
                    Buscas comuns:
                  </span>
                  {QUICK_SEARCH_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() =>
                        setSearchQuery(
                          chip === "Boletos / Acordos" ? "boleto" : chip
                        )
                      }
                      className="rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-amber-50 dark:hover:bg-amber-500/15 border border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-500/40 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-[#0F2C59] dark:hover:text-amber-300 transition-colors duration-200 cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Sectors Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-bold text-[#0F2C59] dark:text-slate-100">
                  {searchQuery
                    ? `Resultados encontrados (${filteredSectors.length})`
                    : "Setores do Campus"}
                </h3>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Mostrar todos
                  </button>
                )}
              </div>

              {filteredSectors.length === 0 ? (
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
                  <p className="text-sm font-semibold text-[#0F2C59] dark:text-slate-100">
                    Nenhum setor encontrado para &ldquo;{searchQuery}&rdquo;
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Tente termos como &ldquo;crachá&rdquo;, &ldquo;mensalidade&rdquo;,
                    &ldquo;livro&rdquo;, &ldquo;facial&rdquo; ou limpe a busca.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {filteredSectors.map((sector) => {
                    const status = getSectorOpenStatus(sector.schedule);
                    const q = searchQuery.trim().toLowerCase();
                    const matchedService = q
                      ? sector.services.find((s) =>
                          s.toLowerCase().includes(q)
                        )
                      : null;

                    return (
                      <button
                        key={sector.id}
                        type="button"
                        onClick={() => handleOpenSector(sector)}
                        className={`group text-left bg-white dark:bg-[#111827] rounded-2xl border p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                          sector.isUrgent
                            ? "border-rose-200 dark:border-rose-500/40 hover:border-rose-300 dark:hover:border-rose-400/60"
                            : "border-slate-200/90 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/50"
                        }`}
                      >
                        <div>
                          {/* Card Top Row */}
                          <div className="flex items-start justify-between gap-3 mb-4">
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

                            <div className="flex flex-col items-end gap-1.5">
                              {sector.isUrgent && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 px-2.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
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

                          {/* Title & Description */}
                          <h4 className="text-base font-bold text-[#0F2C59] dark:text-slate-100 group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors leading-snug mb-2">
                            {sector.name}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                            {sector.description}
                          </p>

                          {/* Highlight matched service when searching */}
                          {matchedService && (
                            <div className="mb-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 px-3 py-2 text-[11px] text-[#0F2C59] dark:text-amber-200">
                              <span className="font-semibold text-amber-700 dark:text-amber-400">
                                Serviço:{" "}
                              </span>
                              {matchedService}
                            </div>
                          )}

                          {/* Special badge for Posso Ajudar events */}
                          {sector.hasEventsSection && (
                            <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200/80 dark:border-amber-500/30 px-2.5 py-1 text-[11px] font-semibold text-[#0F2C59] dark:text-amber-300">
                              <Sparkles className="h-3 w-3 text-amber-500 dark:text-amber-400" />
                              Inclui Eventos no Campus
                            </div>
                          )}
                        </div>

                        {/* Card Footer */}
                        <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 truncate">
                            <Clock className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                            <span className="truncate">
                              {sector.schedule.summary.split("|")[0]}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-0.5 font-semibold text-[#1D4ED8] dark:text-blue-400 group-hover:translate-x-0.5 transition-transform shrink-0">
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

      {/* Minimalist Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-[#111827]/60 py-4 px-4 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors duration-200">
        Manual de Sobrevivência do Estudante • Universidade CEUMA
      </footer>
    </div>
  );
}
