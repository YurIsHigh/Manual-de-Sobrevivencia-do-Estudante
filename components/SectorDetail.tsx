"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Clock,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Lightbulb,
  ShieldAlert,
  CalendarClock,
  Expand,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Mail,
} from "lucide-react";
import {
  Sector,
  CampusEvent,
  getSectorOpenStatus,
} from "@/data/campusData";
import EventsList from "./EventsList";
import SectorIcon from "./SectorIcon";

interface SectorDetailProps {
  sector: Sector;
  onClose: () => void;
  onRouteToSector: (nodeId: string, label: string) => void;
}

export default function SectorDetail({
  sector,
  onClose,
  onRouteToSector,
}: SectorDetailProps) {
  const [photoExpanded, setPhotoExpanded] = useState(false);
  const status = getSectorOpenStatus(sector.schedule);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (photoExpanded) setPhotoExpanded(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [photoExpanded, onClose]);

  const handleViewRouteToEvent = (event: CampusEvent) => {
    onRouteToSector(
      event.mapNodeId,
      `${event.title} (${event.location})`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes de ${sector.name}`}
    >
      {/* Bottom Sheet (mobile) / Centered Modal (desktop) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0B1120] rounded-t-3xl sm:rounded-3xl border-t sm:border border-slate-200/80 dark:border-white/10 shadow-2xl animate-sheetUp"
      >
        {/* Mobile Drag Handle & Close Row */}
        <div className="sticky top-0 z-20 bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-md px-5 pt-3 pb-2.5 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
          <div className="w-8 sm:hidden" />
          <div className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" />
          <span className="hidden sm:inline-flex text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Detalhes do Setor
          </span>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Fechar detalhes"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Conditional Real Sector Facade Photo (ONLY for the 4 specified sectors) */}
          {sector.imageUrl && (
            <button
              type="button"
              onClick={() => setPhotoExpanded(true)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
              aria-label={`Ampliar foto de ${sector.name}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sector.imageUrl}
                alt={`Fachada do setor ${sector.name}`}
                className="h-48 sm:h-60 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-4 py-3 flex items-center justify-between text-white">
                <span className="text-xs font-medium text-slate-100">
                  Fachada do setor no campus
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold">
                  <Expand className="h-3 w-3" />
                  Ampliar
                </span>
              </div>
            </button>
          )}

          {/* Header Info */}
          <div className="flex items-start gap-4">
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                sector.isUrgent
                  ? "bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30"
                  : "bg-blue-50 dark:bg-blue-500/15 text-[#1D4ED8] dark:text-blue-400 border-blue-100 dark:border-blue-500/30"
              }`}
            >
              <SectorIcon iconName={sector.iconName} className="h-6 w-6" />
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
                      status.isOpen
                        ? "bg-emerald-500 animate-pulse"
                        : "bg-slate-400"
                    }`}
                  />
                  {status.label}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white leading-snug">
                {sector.name}
              </h2>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400 shrink-0 mt-0.5" />
                <span>{sector.locationRef}</span>
              </p>
            </div>
          </div>

          {/* Primary Yellow Pill CTA */}
          <button
            type="button"
            onClick={() => onRouteToSector(sector.mapNodeId, sector.name)}
            className="w-full inline-flex items-center justify-between rounded-full bg-[#FACC15] hover:bg-[#fde047] active:scale-[0.98] text-[#050811] font-bold text-sm sm:text-base pl-6 pr-2.5 py-2.5 shadow-sm transition-all duration-200 cursor-pointer"
          >
            <span>Traçar rota até aqui</span>
            <span className="h-9 w-9 rounded-full bg-[#0A2463] text-white flex items-center justify-center">
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </span>
          </button>

          {/* Schedule Block */}
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/10 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <Clock className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
              <span>Horário de Funcionamento</span>
            </div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {sector.schedule.summary}
            </p>

            {sector.schedule.specialNotice && (
              <div className="mt-2 flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 px-3 py-2.5 text-xs text-slate-900 dark:text-amber-200">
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
            <div className="rounded-2xl bg-blue-50/70 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/30 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0A2463] dark:text-blue-300 uppercase tracking-wider">
                <CalendarClock className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400 shrink-0" />
                <span>{sector.studyRoomInfo.title}</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {sector.studyRoomInfo.slots.map((slot) => (
                  <span
                    key={slot}
                    className="rounded-full bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-700 px-3 py-1 text-xs font-semibold text-slate-900 dark:text-slate-200"
                  >
                    {slot}
                  </span>
                ))}
              </div>

              <div className="flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 px-3 py-2.5 text-xs text-slate-900 dark:text-amber-200">
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span className="font-medium leading-relaxed">
                  {sector.studyRoomInfo.bookingRule}
                </span>
              </div>
            </div>
          )}

          {/* Quick Tip */}
          <div className="rounded-2xl bg-blue-50/60 dark:bg-blue-500/10 border border-blue-200/70 dark:border-blue-500/25 p-4 flex items-start gap-2.5">
            <Lightbulb className="h-4 w-4 text-[#1D4ED8] dark:text-blue-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-900 dark:text-slate-200 leading-relaxed">
              <span className="font-semibold block mb-0.5">Dica rápida</span>
              <span className="text-slate-600 dark:text-slate-300">
                {sector.quickTip}
              </span>
            </div>
          </div>

          {/* Remote Service Channels */}
          {sector.remoteChannels && sector.remoteChannels.length > 0 && (
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/10 p-4 space-y-3">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Canais de Atendimento Remoto
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {sector.remoteChannels.map((channel) => {
                  const digits = channel.value.replace(/\D/g, "");
                  const href =
                    channel.type === "email"
                      ? `mailto:${channel.value}`
                      : channel.type === "whatsapp"
                      ? `https://wa.me/55${digits}`
                      : `tel:${digits}`;
                  const Icon =
                    channel.type === "email"
                      ? Mail
                      : channel.type === "whatsapp"
                      ? MessageCircle
                      : Phone;

                  return (
                    <a
                      key={channel.label}
                      href={href}
                      target={channel.type === "whatsapp" ? "_blank" : undefined}
                      rel={
                        channel.type === "whatsapp"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-center gap-3 rounded-xl bg-white dark:bg-[#0B1120] border border-slate-200/80 dark:border-white/10 hover:border-blue-300 dark:hover:border-blue-500/50 px-3.5 py-2.5 transition-colors"
                    >
                      <span
                        className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                          channel.type === "whatsapp"
                            ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : "bg-blue-50 dark:bg-blue-500/15 text-[#1D4ED8] dark:text-blue-400"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {channel.label}
                        </span>
                        <span className="block text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {channel.value}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Exclusive Events Section for "Posso Ajudar?" */}
          {sector.hasEventsSection && (
            <EventsList onViewRouteToEvent={handleViewRouteToEvent} />
          )}
        </div>
      </div>

      {/* Expanded Facade Photo Lightbox */}
      {photoExpanded && sector.imageUrl && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            e.stopPropagation();
            setPhotoExpanded(false);
          }}
        >
          <div
            className="relative w-full max-w-2xl bg-[#0B1120] rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPhotoExpanded(false)}
              className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full bg-slate-950/75 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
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
            <div className="px-5 py-3 text-xs text-slate-300 flex items-center justify-between">
              <span className="font-semibold">{sector.name}</span>
              <span className="text-slate-400">Fachada no campus</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
