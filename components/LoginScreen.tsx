"use client";

import React, { useState } from "react";
import {
  Navigation,
  ArrowRight,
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
  { ra: "2026001", shortName: "Yuri" },
  { ra: "2026002", shortName: "Mayra" },
  { ra: "2026003", shortName: "Ilan" },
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
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden px-4 py-6 sm:px-6">
      {/* Fullscreen Background Image: Fachada CEUMA */}
      <div className="fixed inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/fachada-ceuma.jpg"
          alt="Fachada da Universidade CEUMA"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070D19]/80 via-[#0A2463]/75 to-[#070D19]/90 backdrop-blur-[2px]" />
      </div>

      {/* Top Bar */}
      <header className="relative z-10 w-full max-w-md mx-auto flex items-center justify-center gap-2.5">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-white uppercase text-center">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />
          Universidade CEUMA • Campus Renascença
        </span>
        <ThemeToggle />
      </header>

      {/* Center Content */}
      <main className="relative z-10 w-full max-w-md mx-auto my-auto py-8">
        {/* Brand Logo & Subtitle */}
        <div className="text-center mb-6">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1D4ED8] text-white shadow-lg shadow-blue-900/40 border border-blue-400/30 mb-3">
            <Navigation className="h-7 w-7 stroke-[2.2]" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            BoraAli
          </h1>
          <p className="mt-1 text-sm text-blue-100/90 font-medium">
            Seu ponto de partida no CEUMA
          </p>
        </div>

        {/* Soft Glassmorphism Login Card */}
        <div className="rounded-3xl bg-white/92 dark:bg-[#0F172A]/88 backdrop-blur-xl border border-white/50 dark:border-slate-700/60 shadow-2xl shadow-slate-950/40 p-6 sm:p-7 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="ra-input"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
              >
                Registro Acadêmico (RA)
              </label>
              <div className="relative">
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
                  className={`w-full rounded-xl border px-4 py-3.5 text-base font-medium text-[#0A2463] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-white/90 dark:bg-slate-900/80 focus:outline-none transition-all duration-200 ${
                    error
                      ? "border-rose-400 dark:border-rose-500/70 ring-2 ring-rose-500/20"
                      : "border-slate-200 dark:border-slate-700 focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  }`}
                />
                {ra && !error && STUDENTS_DB[ra.trim()] && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    <UserCheck className="h-3.5 w-3.5" />
                    Válido
                  </span>
                )}
              </div>

              {error && (
                <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 p-3 text-xs text-rose-700 dark:text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] active:scale-[0.98] text-white font-semibold py-3.5 px-5 shadow-md shadow-blue-600/25 transition-all duration-200 cursor-pointer disabled:opacity-70"
            >
              <span>Entrar</span>
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </button>
          </form>

          {/* Compact Quick Test Buttons */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              {QUICK_USERS.map((u) => {
                const selected = ra.trim() === u.ra;
                return (
                  <button
                    key={u.ra}
                    type="button"
                    onClick={() => handleQuickRa(u.ra)}
                    className={`rounded-xl border px-2 py-2 text-center transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                      selected
                        ? "border-[#1D4ED8] bg-blue-50 dark:bg-blue-500/20 text-[#0A2463] dark:text-blue-300"
                        : "border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/60 hover:border-blue-300 dark:hover:border-blue-500/50 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="block text-[11px] font-bold leading-tight">
                      {u.ra}
                    </span>
                    <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                      {u.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onLogin(VISITOR_STUDENT)}
              className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-transparent hover:bg-slate-100/70 dark:hover:bg-slate-800/60 active:scale-[0.98] text-slate-700 dark:text-slate-300 text-xs font-semibold py-2.5 px-4 transition-all duration-200 cursor-pointer"
            >
              <User className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
              <span>Visitante</span>
            </button>
          </div>
        </div>
      </main>

      <div className="relative z-10 h-4" />
    </div>
  );
}
