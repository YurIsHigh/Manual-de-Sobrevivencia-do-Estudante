"use client";

import React, { useState, useRef } from "react";
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Lightbulb,
  ShieldAlert,
  CalendarClock,
  Expand,
  X,
} from "lucide-react";
import {
  Sector,
  SECTORS,
  CampusEvent,
  MapNode,
  getSectorOpenStatus,
} from "@/data/campusData";
import CampusMap from "./CampusMap";
import EventsList from "./EventsList";
import SectorIcon from "./SectorIcon";

interface SectorDetailProps {
  sector: Sector;
  originNodeId: string;
  onOriginChange: (nodeId: string) => void;
  onBack: () => void;
  onSelectSector: (sector: Sector) => void;
}

export default function SectorDetail({
  sector,
  originNodeId,
  onOriginChange,
  onBack,
  onSelectSector,
}: SectorDetailProps) {
  const [overrideDest, setOverrideDest] = useState<{
    nodeId: string;
    label: string;
  } | null>(null);
  const [photoExpanded, setPhotoExpanded] = useState(false);
  const mapRef = useRef<HTMLDivElement | null>(null);

  const status = getSectorOpenStatus(sector.schedule);

  const activeDestinationNodeId = overrideDest?.nodeId ?? sector.mapNodeId;
  const activeDestinationLabel = overrideDest?.label ?? sector.name;

  const handleViewRouteToEvent = (event: CampusEvent) => {
    setOverrideDest({
      nodeId: event.mapNodeId,
      label: `${event.title} (${event.location})`,
    });
    mapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleMapNodeClick = (node: MapNode) => {
    if (node.sectorId) {
      const targetSector = SECTORS.find((s) => s.id === node.sectorId);
      if (targetSector) {
        setOverrideDest(null);
        setPhotoExpanded(false);
        onSelectSector(targetSector);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Navigation & Quick Sector Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-white dark:bg-[#0F172A] hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98] border border-[#E2E8F0] dark:border-[#1E293B] px-3.5 py-2 text-sm font-medium text-[#0A2463] dark:text-slate-200 transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400" />
          <span>Voltar aos Setores</span>
        </button>

        {/* Horizontal quick tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {SECTORS.map((item) => {
            const active = item.id === sector.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setOverrideDest(null);
                  setPhotoExpanded(false);
                  onSelectSector(item);
                }}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 cursor-pointer border ${
                  active
                    ? "bg-[#1D4ED8] text-white border-transparent shadow-xs"
                    : "bg-white dark:bg-[#0F172A] text-slate-600 dark:text-slate-400 hover:text-[#0A2463] dark:hover:text-slate-200 border-[#E2E8F0] dark:border-[#1E293B]"
                }`}
              >
                {item.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Layout: Info + Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sector Information Card (First on mobile for quick reading & photo) */}
        <div className="lg:col-span-5 lg:order-2 space-y-4">
          <div
            className={`bg-white dark:bg-[#0F172A] rounded-2xl border shadow-sm overflow-hidden transition-colors duration-200 ${
              sector.isUrgent
                ? "border-rose-200 dark:border-rose-500/40"
                : "border-[#E2E8F0] dark:border-[#1E293B]"
            }`}
          >
            {/* Conditional Real Sector Facade Photo */}
            {sector.imageUrl && (
              <div className="p-3 pb-0">
                <button
                  type="button"
                  onClick={() => setPhotoExpanded(true)}
                  className="group relative block w-full overflow-hidden rounded-xl border border-slate-200/80 dark:border-slate-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  aria-label={`Ampliar foto de ${sector.name}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sector.imageUrl}
                    alt={`Fachada do setor ${sector.name}`}
                    className="h-48 sm:h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-3.5 py-2.5 flex items-center justify-between text-white">
                    <span className="text-[11px] font-medium text-slate-100">
                      Fachada do setor no campus
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/15 backdrop-blur-sm px-2 py-1 text-[10px] font-semibold">
                      <Expand className="h-3 w-3" />
                      Ampliar
                    </span>
                  </div>
                </button>
              </div>
            )}

            <div className="p-5 sm:p-6 space-y-5">
              {/* Sector Header */}
              <div className="flex items-start gap-3.5">
                <div
                  className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    sector.isUrgent
                      ? "bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30"
                      : "bg-blue-50 dark:bg-blue-500/15 text-[#1D4ED8] dark:text-blue-400 border-blue-100 dark:border-blue-500/30"
                  }`}
                >
                  <SectorIcon iconName={sector.iconName} className="h-5 w-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    {sector.isUrgent && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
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
                          status.isOpen ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />
                      {status.label}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-[#0A2463] dark:text-slate-100 leading-snug">
                    {sector.name}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{sector.locationRef}</span>
                  </p>
                </div>
              </div>

              {/* Schedule Block */}
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <Clock className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
                  <span>Horário de Funcionamento</span>
                </div>
                <p className="text-sm font-semibold text-[#0A2463] dark:text-slate-100">
                  {sector.schedule.summary}
                </p>

                {sector.schedule.specialNotice && (
                  <div className="mt-2 flex items-start gap-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 px-3 py-2 text-xs text-[#0A2463] dark:text-amber-200">
                    <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <span className="font-medium">
                      {sector.schedule.specialNotice}
                    </span>
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  O que o setor faz
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {sector.description}
                </p>
              </div>

              {/* Services List */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Serviços Disponíveis
                </h3>
                <ul className="space-y-2.5">
                  {sector.services.map((service, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Study Room Slots & Booking Rule (Biblioteca) */}
              {sector.studyRoomInfo && (
                <div className="rounded-xl bg-blue-50/70 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/30 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A2463] dark:text-blue-300 uppercase tracking-wider">
                    <CalendarClock className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
                    <span>{sector.studyRoomInfo.title}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {sector.studyRoomInfo.slots.map((slot) => (
                      <span
                        key={slot}
                        className="rounded-lg bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-[#0A2463] dark:text-slate-200"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-start gap-2 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 px-3 py-2 text-xs text-[#0A2463] dark:text-amber-200">
                    <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <span className="font-medium leading-relaxed">
                      {sector.studyRoomInfo.bookingRule}
                    </span>
                  </div>
                </div>
              )}

              {/* Quick Tip */}
              <div className="rounded-xl bg-blue-50/60 dark:bg-blue-500/10 border border-blue-200/70 dark:border-blue-500/25 p-4 flex items-start gap-2.5">
                <Lightbulb className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400 shrink-0 mt-0.5" />
                <div className="text-xs text-[#0A2463] dark:text-slate-200 leading-relaxed">
                  <span className="font-semibold block mb-0.5">Dica rápida</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {sector.quickTip}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Campus Floor Plan */}
        <div ref={mapRef} className="lg:col-span-7 lg:order-1 space-y-3">
          {overrideDest && (
            <div className="flex items-center justify-between gap-2 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 px-4 py-2.5 text-xs text-[#0A2463] dark:text-blue-200">
              <span>
                Mostrando rota para o evento:{" "}
                <strong>{overrideDest.label}</strong>
              </span>
              <button
                type="button"
                onClick={() => setOverrideDest(null)}
                className="font-semibold underline hover:text-[#1D4ED8] dark:hover:text-blue-100 cursor-pointer shrink-0"
              >
                Voltar ao setor
              </button>
            </div>
          )}

          <CampusMap
            destinationNodeId={activeDestinationNodeId}
            destinationLabel={activeDestinationLabel}
            originNodeId={originNodeId}
            onOriginChange={onOriginChange}
            onSelectDestinationNode={handleMapNodeClick}
          />
        </div>
      </div>

      {/* Exclusive Events Section for "Posso Ajudar?" */}
      {sector.hasEventsSection && (
        <EventsList
          onViewRouteToEvent={handleViewRouteToEvent}
          activeEventNodeId={overrideDest?.nodeId}
        />
      )}

      {/* Mobile-friendly Photo Lightbox Modal */}
      {photoExpanded && sector.imageUrl && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPhotoExpanded(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ampliada de ${sector.name}`}
        >
          <div
            className="relative w-full max-w-2xl bg-[#0F172A] rounded-2xl border border-slate-800 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPhotoExpanded(false)}
              className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full bg-slate-950/70 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Fechar foto"
            >
              <X className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sector.imageUrl}
              alt={`Fachada do setor ${sector.name}`}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="px-4 py-3 text-xs text-slate-300 flex items-center justify-between">
              <span className="font-semibold">{sector.name}</span>
              <span className="text-slate-400">Fachada no campus</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
