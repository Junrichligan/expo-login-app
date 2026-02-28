import React, { createContext, useState, useContext, ReactNode } from "react";

export type Theme = "light" | "dark";

interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  primaryLight: string;
  border: string;
  card: string;
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: ThemeColors;
}

const LIGHT_COLORS: ThemeColors = {
  background: "#f8f9fa",
  surface: "#ffffff",
  text: "#1a1a1a",
  textSecondary: "#666666",
  primary: "#0066cc",
  primaryLight: "#e3f2fd",
  border: "#e0e0e0",
  card: "#ffffff",
};

const DARK_COLORS: ThemeColors = {
  background: "#121212",
  surface: "#1e1e1e",
  text: "#ffffff",
  textSecondary: "#b0b0b0",
  primary: "#66b3ff",
  primaryLight: "#1a3a52",
  border: "#333333",
  card: "#2a2a2a",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const colors = theme === "light" ? LIGHT_COLORS : DARK_COLORS;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
