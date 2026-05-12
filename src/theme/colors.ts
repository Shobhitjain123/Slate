export type Palette = {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  accent: string;
  accentText: string;
  danger: string;
  border: string;
  searchBg: string;
  placeholder: string;
  headerOverlay: string;
  shadow: string;
};

export const lightPalette: Palette = {
  background: "#F5F5F7",
  surface: "#FFFFFF",
  surfaceAlt: "#F0F0F5",
  text: "#1A1A2E",
  textMuted: "#6B6B80",
  accent: "#4A6CF7",
  accentText: "#FFFFFF",
  danger: "#E53935",
  border: "#E2E2EA",
  searchBg: "#FFFFFF",
  placeholder: "#A0A0B0",
  headerOverlay: "rgba(0,0,0,0.35)",
  shadow: "#000000",
};

export const darkPalette: Palette = {
  background: "#0E0F12",
  surface: "#16181D",
  surfaceAlt: "#1E2028",
  text: "#F0F0F5",
  textMuted: "#8A8A9E",
  accent: "#6B8AFA",
  accentText: "#FFFFFF",
  danger: "#EF5350",
  border: "#2A2C35",
  searchBg: "#1E2028",
  placeholder: "#5A5A6E",
  headerOverlay: "rgba(0,0,0,0.55)",
  shadow: "#000000",
};
