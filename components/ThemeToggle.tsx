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
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 dark:border-white/15 bg-white/15 dark:bg-slate-800/80 text-white dark:text-[#FACC15] hover:bg-white/25 dark:hover:bg-slate-700 active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5 stroke-[2.2]" />
      ) : (
        <Moon className="h-3.5 w-3.5 stroke-[2.2]" />
      )}
    </button>
  );
}
