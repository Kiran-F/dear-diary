import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

export const ACCENT_COLORS = [
  { name: "teal",   color: "#14b8a6" },
  { name: "purple", color: "#8b5cf6" },
  { name: "orange", color: "#f97316" },
  { name: "blue",   color: "#3b82f6" },
  { name: "pink",   color: "#ec4899" },
  { name: "green",  color: "#22c55e" },
];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem("dd-theme") || "dark");
  const [accent, setAccentState] = useState(() => localStorage.getItem("dd-accent") || "teal");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dd-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
    localStorage.setItem("dd-accent", accent);
  }, [accent]);

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  function setAccent(name) {
    setAccentState(name);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, accent, setAccent, ACCENT_COLORS }}>
      {children}
    </ThemeContext.Provider>
  );
}
