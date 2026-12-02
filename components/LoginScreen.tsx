"use client";

import React, { useState } from "react";
import {
  Navigation,
  ArrowUpRight,
  UserCheck,
  AlertCircle,
  User,
} from "lucide-react";
import {
  Student,
  STUDENTS_DB,
  VISITOR_STUDENT,
} from "@/data/campusData";
import ThemeToggle from "./ThemeToggle";

interface LoginScreenProps {
  onLogin: (student: Student) => void;
}

const QUICK_USERS = [
  { ra: "2026001", label: "2026001 • Yuri" },
  { ra: "2026002", label: "2026002 • Mayra" },
  { ra: "2026003", label: "2026003 • Ilan" },
] as const;

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [ra, setRa] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = ra.trim();

    if (!cleaned) {
      setError("Digite seu número de RA para continuar.");
      return;
    }

    const found = STUDENTS_DB[cleaned];
    if (!found) {
      setError(
        'RA não encontrado. Use "2026001", "2026002", "2026003" ou entre como Visitante.'
      );
      return;
    }

    setError(null);
    setIsSubmitting(true);
    setTimeout(() => {
      onLogin(found);
    }, 180);
  };

  const handleQuickRa = (sampleRa: string) => {
    setRa(sampleRa);
    setError(null);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden px-4 py-5 sm:px-6">
      {/* Fullscreen Background Image: Fachada CEUMA */}
      <div className="fixed inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/fachada-ceuma.jpg"
          alt="Fachada da Universidade CEUMA"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061844]/90 via-[#0A2E7A]/80 to-[#061844]/95 backdrop-blur-[2px]" />
        {/* Subtle atmospheric radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 50% 25%, rgba(96, 165, 250, 0.22), transparent 70%)",
          }}
        />
      </div>

      {/* Centered Floating Pill Navbar */}
      <header className="relative z-10 flex justify-center pt-1">
        <div className="inline-flex items-center gap-2.5 sm:gap-4 rounded-full backdrop-blur-md bg-white/15 dark:bg-slate-900/75 border border-white/20 dark:border-slate-700/80 pl-3.5 pr-1.5 py-1.5 shadow-lg shadow-slate-950/20">
          <div className="flex items-center gap-2">
            <span className="h-7 w-7 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center">
              <Navigation className="h-3.5 w-3.5 stroke-[2.3]" />
            </span>
            <span className="text-sm font-bold tracking-tight text-white">
              BoraAli
            </span>
          </div>

          <span className="hidden xs:inline-block h-3.5 w-px bg-white/25" />

          <span className="hidden sm:inline-block text-[11px] font-medium text-blue-100/90">
            CEUMA • Campus Renascença
          </span>

          <ThemeToggle />
        </div>
      </header>

      {/* Center Atmospheric Hero + Integrated Pill RA Bar */}
      <main className="relative z-10 w-full max-w-xl mx-auto my-auto py-8 text-center">
        <div className="space-y-4 mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 py-1 text-xs font-medium text-blue-100">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15] animate-pulse" />
            Guia Inteligente do Campus
          </span>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
            Chegue onde precisa no{" "}
            <span className="text-[#93C5FD]">CEUMA</span>.{" "}
            <span className="block sm:inline text-white/95">
              Sem complicação.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-blue-100/80 max-w-md mx-auto">
            Digite seu Registro Acadêmico para acessar setores, horários e rotas
            em tempo real.
          </p>
        </div>

        {/* Integrated Floating Pill RA Bar */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="rounded-3xl sm:rounded-full bg-white/15 dark:bg-slate-900/70 backdrop-blur-xl border border-white/25 dark:border-slate-700/70 p-2 shadow-2xl shadow-slate-950/35">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative flex-1">
                <input
                  id="ra-input"
                  type="text"
                  inputMode="numeric"
                  value={ra}
                  onChange={(e) => {
                    setRa(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Digite seu RA (ex: 2026001)"
                  aria-label="Registro Acadêmico (RA)"
                  className="w-full rounded-2xl sm:rounded-full bg-white dark:bg-slate-950/90 text-[#0A2463] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-5 py-3.5 text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#FACC15] transition-all"
                />
                {ra && !error && STUDENTS_DB[ra.trim()] && (
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <UserCheck className="h-3 w-3" />
                    Válido
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl sm:rounded-full bg-[#FACC15] hover:bg-[#fde047] active:scale-[0.98] text-[#050811] font-bold text-sm sm:text-base pl-6 pr-2.5 py-2.5 shadow-md transition-all duration-200 cursor-pointer disabled:opacity-70 shrink-0"
              >
                <span>Acessar</span>
                <span className="h-8 w-8 rounded-full bg-[#0A2463] text-white flex items-center justify-center">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </button>
            </div>
          </div>

          {error && (
            <div className="inline-flex items-center gap-2 rounded-2xl bg-rose-950/85 border border-rose-400/40 px-4 py-2.5 text-xs text-rose-100 backdrop-blur-md">
              <AlertCircle className="h-4 w-4 text-rose-300 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </form>

        {/* Discrete Quick-Access Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {QUICK_USERS.map((u) => {
            const selected = ra.trim() === u.ra;
            return (
              <button
                key={u.ra}
                type="button"
                onClick={() => handleQuickRa(u.ra)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium border backdrop-blur-md transition-all duration-200 active:scale-95 cursor-pointer ${
                  selected
                    ? "bg-[#FACC15] text-[#050811] border-[#FACC15] font-bold"
                    : "bg-white/12 hover:bg-white/20 text-white border-white/20"
                }`}
              >
                {u.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onLogin(VISITOR_STUDENT)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/12 hover:bg-white/20 active:scale-95 text-white border border-white/20 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer"
          >
            <User className="h-3 w-3 text-[#FACC15]" />
            Visitante
          </button>
        </div>
      </main>

      <footer className="relative z-10 text-center text-[11px] text-blue-100/60">
        BoraAli • Universidade CEUMA — Campus Renascença
      </footer>
    </div>
  );
}
