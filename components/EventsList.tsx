"use client";

import React from "react";
import { Calendar, MapPin, Navigation, Sparkles } from "lucide-react";
import { CAMPUS_EVENTS, CampusEvent } from "@/data/campusData";

interface EventsListProps {
  onViewRouteToEvent: (event: CampusEvent) => void;
  activeEventNodeId?: string;
}

export default function EventsList({
  onViewRouteToEvent,
  activeEventNodeId,
}: EventsListProps) {
  return (
    <section className="mt-6 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm p-6 sm:p-7 transition-colors duration-200">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-amber-500/15 dark:bg-amber-400/15 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#0F2C59] dark:text-slate-100">
              Eventos no Campus
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Programação atual e próximos encontros na CEUMA
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
          {CAMPUS_EVENTS.length} eventos
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CAMPUS_EVENTS.map((evt, index) => {
          const isRouted = activeEventNodeId === evt.mapNodeId;
          return (
            <article
              key={evt.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between bg-slate-50/50 dark:bg-slate-900/50 ${
                isRouted
                  ? "border-amber-400 dark:border-amber-400/80 ring-1 ring-amber-400/40"
                  : "border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/50"
              }`}
            >
              <div>
                {/* Minimalist Banner */}
                <div
                  className={`relative h-24 bg-gradient-to-br ${evt.accentColor} p-4 flex flex-col justify-between text-white overflow-hidden`}
                >
                  <div className="relative flex items-center justify-between">
                    <span className="inline-flex rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-medium">
                      {evt.category}
                    </span>
                    <span className="text-[11px] font-medium text-white/75">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="relative text-xs font-medium text-amber-200 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 shrink-0" />
                    {evt.dateTime}
                  </p>
                </div>

                {/* Card Content */}
                <div className="p-4 space-y-2.5">
                  <h4 className="font-bold text-sm text-[#0F2C59] dark:text-slate-100 leading-snug">
                    {evt.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {evt.description}
                  </p>
                  <p className="text-xs font-medium text-[#1D4ED8] dark:text-blue-400 flex items-center gap-1.5 pt-1">
                    <MapPin className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
                    {evt.location}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4">
                <button
                  type="button"
                  onClick={() => onViewRouteToEvent(evt)}
                  className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isRouted
                      ? "bg-amber-500 text-[#0F2C59]"
                      : "bg-[#0F2C59] hover:bg-[#1D4ED8] dark:bg-blue-600 dark:hover:bg-blue-500 text-white"
                  }`}
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>
                    {isRouted ? "Rota exibida no mapa" : "Ver rota até o evento"}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
