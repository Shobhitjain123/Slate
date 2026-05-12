import React, { useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Note, NoteInput } from "@/data/notes";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { useTheme } from "@/theme/ThemeContext";
import { EditorHeader } from "./EditorHeader";

type EditorViewProps = {
  existingNote?: Note;
  onAddNote: (input: NoteInput) => void;
  onUpdateNote: (id: string, patch: Partial<NoteInput>) => void;
  onBack: () => void;
};

export function EditorView({ existingNote, onAddNote, onUpdateNote, onBack }: EditorViewProps) {
  const { colors } = useTheme();
  const { spacing, headerHeight, contentMaxWidth, fontScale } = useResponsiveLayout();

  const [title, setTitle] = useState(existingNote?.title ?? "");
  const [body, setBody] = useState(existingNote?.content ?? "");
  const [isSaving, setIsSaving] = useState(false);

  const bodyInputRef = useRef<TextInput>(null);

  const handleBack = () => {
    const isDirty =
      title.trim() !== (existingNote?.title ?? "") ||
      body.trim() !== (existingNote?.content ?? "");

    if (isDirty) {
      Alert.alert(
        "Discard Changes",
        "You have unsaved changes. Are you sure you want to go back?",
        [
          { text: "Keep Editing", style: "cancel" },
          {
            text: "Discard",
            style: "destructive",
            onPress: onBack,
          },
        ]
      );
    } else {
      onBack();
    }
  };

  const handleSave = () => {
    if (!title.trim() && !body.trim()) {
      Alert.alert("Empty Note", "Please add a title or some content before saving.");
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      if (existingNote) {
        onUpdateNote(existingNote.id, {
          title: title.trim() || "Untitled",
          content: body.trim(),
        });
      } else {
        onAddNote({
          title: title.trim() || "Untitled",
          content: body.trim(),
        });
      }
      Alert.alert("Saved!", "Your note has been saved.", [
        { text: "OK", onPress: onBack },
      ]);
    }, 400);
  };

  const bodyInputStyle = StyleSheet.flatten([
    styles.bodyInput,
    {
      color: colors.text,
      fontSize: 16 * fontScale,
      backgroundColor: colors.background,
    },
  ]);

  const titleInputStyle = StyleSheet.flatten([
    styles.titleInput,
    {
      color: colors.text,
      fontSize: 22 * fontScale,
      borderBottomColor: colors.border,
      backgroundColor: colors.background,
    },
  ]);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["bottom"]}
    >
      <EditorHeader
        title={title}
        onBack={handleBack}
        onSave={handleSave}
        height={headerHeight}
        isSaving={isSaving}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: spacing,
              width: contentMaxWidth,
              alignSelf: "center",
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TextInput
            style={titleInputStyle}
            value={title}
            onChangeText={setTitle}
            placeholder="Title"
            placeholderTextColor={colors.placeholder}
            returnKeyType="next"
            onSubmitEditing={() => bodyInputRef.current?.focus()}
            blurOnSubmit={false}
            maxLength={120}
            accessibilityLabel="Note title"
          />

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <TextInput
            ref={bodyInputRef}
            style={bodyInputStyle}
            value={body}
            onChangeText={setBody}
            placeholder="Start writing…"
            placeholderTextColor={colors.placeholder}
            multiline
            textAlignVertical="top"
            autoCorrect
            accessibilityLabel="Note content"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 20,
    paddingBottom: 60,
  },
  titleInput: {
    fontWeight: "700",
    letterSpacing: 0.2,
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 4,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginBottom: 16,
  },
  bodyInput: {
    flex: 1,
    lineHeight: 26,
    paddingVertical: 0,
    paddingHorizontal: 0,
    minHeight: 300,
  },
});
