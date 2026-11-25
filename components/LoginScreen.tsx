"use client";

import React, { useState } from "react";
import {
  GraduationCap,
  ArrowRight,
  Sparkles,
  UserCheck,
  AlertCircle,
  MapPin,
  ShieldCheck,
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

const SAMPLE_RAS = ["2026001", "2026002", "2026003"] as const;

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
        'RA não encontrado. Utilize "2026001", "2026002", "2026003" ou entre como Visitante.'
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
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090E1A] flex flex-col justify-between px-4 py-6 sm:px-6 transition-colors duration-200">
      {/* Top Bar with Institutional Badge & Theme Toggle */}
      <header className="w-full max-w-md mx-auto flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 px-3.5 py-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          <span className="text-[11px] font-semibold tracking-wide text-[#0F2C59] dark:text-slate-200 uppercase">
            Universidade CEUMA
          </span>
        </div>

        <ThemeToggle />
      </header>

      {/* Main Centered Card */}
      <main className="w-full max-w-md mx-auto my-8">
        <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden transition-colors duration-200">
          {/* Minimalist Header */}
          <div className="px-7 pt-8 pb-6 border-b border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="h-11 w-11 rounded-xl bg-[#0F2C59] dark:bg-blue-500/15 text-amber-400 border border-transparent dark:border-blue-500/30 flex items-center justify-center shrink-0">
                <GraduationCap className="h-6 w-6 stroke-[2]" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#1D4ED8] dark:text-blue-400 uppercase tracking-wider">
                  Guia do Calouro
                </p>
                <h1 className="text-xl font-bold text-[#0F2C59] dark:text-slate-100 leading-snug tracking-tight">
                  Manual de Sobrevivência
                </h1>
              </div>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Localize setores, confira horários de atendimento e trace rotas em
              tempo real pelo campus.
            </p>
          </div>

          {/* Form Body */}
          <div className="p-7 space-y-6">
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
                    placeholder="Ex: 2026001"
                    className={`w-full rounded-xl border px-4 py-3 text-base font-medium text-[#0F2C59] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 bg-slate-50/70 dark:bg-slate-900/70 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all duration-200 ${
                      error
                        ? "border-rose-400 dark:border-rose-500/70 ring-2 ring-rose-500/15"
                        : "border-slate-200 dark:border-slate-700 focus:border-[#1D4ED8] dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/15"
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

              {/* Primary CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-[#0F2C59] hover:bg-[#1D4ED8] dark:bg-blue-600 dark:hover:bg-blue-500 active:scale-[0.99] text-white font-semibold py-3.5 px-5 transition-all duration-200 cursor-pointer disabled:opacity-70"
              >
                <span>Acessar Guia do Campus</span>
                <ArrowRight className="h-4 w-4 text-amber-400 stroke-[2.5]" />
              </button>
            </form>

            {/* Quick Test RAs + Visitor Button */}
            <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-3.5">
              <div className="space-y-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                  Testar com RA de exemplo:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {SAMPLE_RAS.map((sample) => {
                    const student = STUDENTS_DB[sample];
                    const selected = ra.trim() === sample;
                    return (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => handleQuickRa(sample)}
                        title={`${student.name} • ${student.course}`}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          selected
                            ? "border-amber-400 bg-amber-50 dark:bg-amber-500/15 text-[#0F2C59] dark:text-amber-300"
                            : "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 hover:border-blue-300 dark:hover:border-blue-500/50 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {sample}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onLogin(VISITOR_STUDENT)}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300 text-sm font-medium py-2.5 px-4 transition-all duration-200 cursor-pointer"
              >
                <MapPin className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                Entrar como Visitante / Calouro Teste
              </button>
            </div>
          </div>
        </div>

        {/* Minimalist Feature Summary */}
        <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 px-2.5 py-3">
            <p className="text-xs font-bold text-[#0F2C59] dark:text-slate-100">
              9 Setores
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Guia completo
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 px-2.5 py-3">
            <p className="text-xs font-bold text-[#0F2C59] dark:text-slate-100">
              Mapa Vivo
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Rotas no campus
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 px-2.5 py-3">
            <p className="text-xs font-bold text-[#0F2C59] dark:text-slate-100">
              Mobile-first
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Acesso rápido
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
        <ShieldCheck className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400" />
        <span>Manual de Sobrevivência do Estudante • Universidade CEUMA</span>
      </footer>
    </div>
  );
}
