import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
  type ImageStyle,
} from "react-native";
import { useTheme } from "@/theme/ThemeContext";
import type { Note } from "@/data/notes";

type NoteCardProps = {
  note: Note;
  onPress: () => void;
  onDelete: () => void;
};

function formatDate(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date);
  }
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: diffDays > 365 ? "numeric" : undefined,
  }).format(date);
}

export function NoteCard({ note, onPress, onDelete }: NoteCardProps) {
  const { colors } = useTheme();

  const themedOverlay = StyleSheet.create({
    overlay: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
    },
  });

  const cardStyle = StyleSheet.compose(styles.cardBase, themedOverlay.overlay) as StyleProp<
    ViewStyle | TextStyle | ImageStyle
  > as StyleProp<ViewStyle>;

  return (
    <Pressable
      style={({ pressed }) => [cardStyle, pressed && styles.cardPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Note: ${note.title}`}
    >
      <View style={styles.body}>
        <Text
          style={[styles.title, { color: colors.text }]}
          numberOfLines={1}
        >
          {note.title}
        </Text>
        <Text
          style={[styles.preview, { color: colors.textMuted }]}
          numberOfLines={2}
        >
          {note.content}
        </Text>
      </View>
      <View style={styles.footer}>
        <Text style={[styles.date, { color: colors.placeholder }]}>
          {formatDate(note.updatedAt)}
        </Text>
        <Pressable
          onPress={onDelete}
          hitSlop={10}
          style={({ pressed }) => [
            styles.deleteBtn,
            { backgroundColor: colors.surfaceAlt },
            pressed && styles.deleteBtnPressed,
          ]}
          accessibilityLabel="Delete note"
          accessibilityRole="button"
        >
          <Ionicons name="trash-outline" size={15} color={colors.danger} />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardBase: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    flex: 1,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
  body: {
    marginBottom: 12,
    gap: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.1,
    lineHeight: 22,
  },
  preview: {
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  date: {
    fontSize: 12,
    fontWeight: "400",
  },
  deleteBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteBtnPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.9 }],
  },
});
