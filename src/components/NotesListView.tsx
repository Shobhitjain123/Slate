import type { Note } from "@/data/notes";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { useTheme } from "@/theme/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmptyState } from "./EmptyState";
import { NoteCard } from "./NoteCard";
import { SearchBar } from "./SearchBar";
import { ThemeToggle } from "./ThemeToggle";

type NotesListViewProps = {
  notes: Note[];
  onPressNote: (id: string) => void;
  onNewNote: () => void;
  onDeleteNote: (id: string) => void;
};

export function NotesListView({
  notes,
  onPressNote,
  onNewNote,
  onDeleteNote,
}: NotesListViewProps) {
  const { colors } = useTheme();
  const { spacing, columns, cardMaxWidth } = useResponsiveLayout();

  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) => n.title.toLowerCase().includes(q));
  }, [notes, searchQuery]);

  const handleDelete = useCallback(
    (id: string) => {
      Alert.alert(
        "Delete Note",
        "Are you sure you want to delete this note? This action cannot be undone.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => onDeleteNote(id),
          },
        ],
      );
    },
    [onDeleteNote],
  );

  const renderItem = useCallback(
    ({ item }: { item: Note }) => (
      <View style={{ flex: 1, maxWidth: cardMaxWidth, margin: spacing / 2 }}>
        <NoteCard
          note={item}
          onPress={() => onPressNote(item.id)}
          onDelete={() => handleDelete(item.id)}
        />
      </View>
    ),
    [cardMaxWidth, spacing, onPressNote, handleDelete],
  );

  const keyExtractor = useCallback((item: Note) => item.id, []);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      {/* Header */}
      <View style={[styles.header, { paddingHorizontal: spacing }]}>
        <View style={styles.headerLeft}>
          <Text style={[styles.appTitle, { color: colors.text }]}>Slate</Text>
          <Text style={[styles.noteCount, { color: colors.textMuted }]}>
            {notes.length} {notes.length === 1 ? "note" : "notes"}
          </Text>
        </View>
        <ThemeToggle />
      </View>

      {/* Search */}
      <View style={[styles.searchWrapper, { paddingHorizontal: spacing }]}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      </View>

      {/* List */}
      <FlatList
        key={`cols-${columns}`}
        data={filteredNotes}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={columns}
        contentContainerStyle={[
          styles.listContent,
          { paddingHorizontal: spacing / 2, paddingBottom: 100 },
          filteredNotes.length === 0 && styles.listContentEmpty,
        ]}
        columnWrapperStyle={columns > 1 ? styles.columnWrapper : undefined}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState isSearch={searchQuery.trim().length > 0} />
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />

      {/* FAB */}
      <Pressable
        style={({ pressed }) => [
          styles.fab,
          { backgroundColor: colors.accent },
          pressed && styles.fabPressed,
        ]}
        onPress={onNewNote}
        accessibilityLabel="Create new note"
        accessibilityRole="button"
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerLeft: {
    gap: 2,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 0.2,
    lineHeight: 34,
  },
  noteCount: {
    fontSize: 13,
    fontWeight: "400",
  },
  searchWrapper: {
    paddingTop: 4,
    paddingBottom: 16,
  },
  listContent: {
    flexGrow: 1,
  },
  listContentEmpty: {
    flex: 1,
  },
  columnWrapper: {
    gap: 0,
  },
  fab: {
    position: "absolute",
    bottom: 28,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  fabPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.93 }],
  },
});
