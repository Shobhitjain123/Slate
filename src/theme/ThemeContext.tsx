import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { useColorScheme } from "react-native";
import { darkPalette, lightPalette, type Palette } from "./colors";

type Scheme = "light" | "dark";

type ThemeContextValue = {
  colors: Palette;
  scheme: Scheme;
  isDark: boolean;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [override, setOverride] = useState<Scheme | null>(null);

  const scheme: Scheme = override ?? (systemScheme === "dark" ? "dark" : "light");
  const isDark = scheme === "dark";
  const colors = isDark ? darkPalette : lightPalette;

  const toggle = useCallback(() => {
    setOverride((prev) => {
      if (prev !== null) {
        return prev === "dark" ? "light" : "dark";
      }
      return systemScheme === "dark" ? "light" : "dark";
    });
  }, [systemScheme]);

  return (
    <ThemeContext.Provider value={{ colors, scheme, isDark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
