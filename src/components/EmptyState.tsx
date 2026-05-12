import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme/ThemeContext";

type EmptyStateProps = {
  isSearch?: boolean;
};

export function EmptyState({ isSearch = false }: EmptyStateProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[styles.iconCircle, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}
      >
        <Ionicons
          name={isSearch ? "search-outline" : "document-text-outline"}
          size={36}
          color={colors.placeholder}
        />
      </View>
      <Text style={[styles.heading, { color: colors.text }]}>
        {isSearch ? "No results found" : "No notes yet"}
      </Text>
      <Text style={[styles.subtext, { color: colors.textMuted }]}>
        {isSearch
          ? "Try searching with a different keyword"
          : "Tap the + button to create your first note"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingVertical: 60,
    gap: 14,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  subtext: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
  },
});
