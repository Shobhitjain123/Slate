import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { useTheme } from "@/theme/ThemeContext";

export function ThemeToggle() {
  const { isDark, toggle, colors } = useTheme();

  return (
    <Pressable
      onPress={toggle}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
      accessibilityLabel={isDark ? "Switch to light mode" : "Switch to dark mode"}
      accessibilityRole="button"
      hitSlop={8}
    >
      <Ionicons
        name={isDark ? "sunny" : "moon"}
        size={20}
        color={isDark ? "#F5C842" : "#6B8AFA"}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.93 }],
  },
});
