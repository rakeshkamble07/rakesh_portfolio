"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { sounds } from "./SoundEffects";

export type ThemePreset = "nebula" | "emerald" | "cyan" | "sunset";
export type ThemeMode = "dark" | "light";

interface ThemeContextType {
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  toggleMode: () => void;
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
  const [mode, setModeState] = useState<ThemeMode>("dark");
  const [theme, setThemeState] = useState<ThemePreset>("nebula");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [activeProjectModalId, setActiveProjectModalId] = useState<string | null>(null);

  useEffect(() => {
    // 1. Load saved Mode (dark by default)
    const savedMode = (localStorage.getItem("rakesh_portfolio_mode") as ThemeMode) || "dark";
    setModeState(savedMode);
    applyModeToDom(savedMode);

    // 2. Load saved Theme Preset (nebula by default)
    const savedTheme = (localStorage.getItem("rakesh_portfolio_theme") as ThemePreset) || "nebula";
    setThemeState(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);

    // 3. Load saved Sound setting
    const savedSound = localStorage.getItem("sound_effects_enabled") === "true";
    setSoundEnabled(savedSound);
    sounds.setEnabled(savedSound);
  }, []);

  const applyModeToDom = (newMode: ThemeMode) => {
    if (newMode === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      document.documentElement.style.colorScheme = "dark";
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      document.documentElement.style.colorScheme = "light";
    }
  };

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
    localStorage.setItem("rakesh_portfolio_mode", newMode);
    applyModeToDom(newMode);
    sounds.playClick();
  };

  const toggleMode = () => {
    const nextMode: ThemeMode = mode === "dark" ? "light" : "dark";
    setMode(nextMode);
  };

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
        mode,
        setMode,
        toggleMode,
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
