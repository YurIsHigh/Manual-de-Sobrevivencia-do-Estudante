"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      title={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-amber-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#0F2C59] dark:hover:text-amber-300 transition-all duration-200 cursor-pointer shrink-0"
    >
      {isDark ? (
        <Sun className="h-4 w-4 stroke-[2]" />
      ) : (
        <Moon className="h-4 w-4 stroke-[2]" />
      )}
    </button>
  );
}
