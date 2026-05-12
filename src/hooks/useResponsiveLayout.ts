import { useWindowDimensions } from "react-native";

export type ResponsiveLayout = {
  width: number;
  height: number;
  isTablet: boolean;
  isLandscape: boolean;
  columns: number;
  spacing: number;
  cardMaxWidth: number;
  fontScale: number;
  headerHeight: number;
  contentMaxWidth: number;
};

export function useResponsiveLayout(): ResponsiveLayout {
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;
  const isTablet = width >= 768;

  const columns = isTablet ? 2 : 1;
  const spacing = isTablet ? 20 : 16;
  const fontScale = isTablet ? 1.1 : 1;
  const cardMaxWidth = isTablet ? (width - spacing * 3) / 2 : width - spacing * 2;
  const contentMaxWidth = isTablet ? Math.min(width - spacing * 4, 720) : width;
  const headerHeight = isTablet ? 180 : 140;

  return {
    width,
    height,
    isTablet,
    isLandscape,
    columns,
    spacing,
    cardMaxWidth,
    fontScale,
    headerHeight,
    contentMaxWidth,
  };
}
