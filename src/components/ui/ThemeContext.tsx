"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { sounds } from "./SoundEffects";

export type ThemePreset = "nebula" | "emerald" | "cyan" | "sunset";

interface ThemeContextType {
  theme: ThemePreset;
  setTheme: (t: ThemePreset) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
  resumeOpen: boolean;
  setResumeOpen: (open: boolean) => void;
  activeProjectModalId: string | null;
  setActiveProjectModalId: (id: string | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreset>("nebula");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [activeProjectModalId, setActiveProjectModalId] = useState<string | null>(null);

  useEffect(() => {
    const savedTheme = (localStorage.getItem("rakesh_portfolio_theme") as ThemePreset) || "nebula";
    setThemeState(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
    document.documentElement.classList.add("dark");

    const savedSound = localStorage.getItem("sound_effects_enabled") === "true";
    setSoundEnabled(savedSound);
    sounds.setEnabled(savedSound);
  }, []);

  const setTheme = (newTheme: ThemePreset) => {
    setThemeState(newTheme);
    localStorage.setItem("rakesh_portfolio_theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    sounds.playClick();
  };

  const toggleSound = () => {
    const next = sounds.toggle();
    setSoundEnabled(next);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        soundEnabled,
        toggleSound,
        terminalOpen,
        setTerminalOpen,
        resumeOpen,
        setResumeOpen,
        activeProjectModalId,
        setActiveProjectModalId,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function usePortfolioTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("usePortfolioTheme must be used within a ThemeProvider");
  }
  return context;
}
