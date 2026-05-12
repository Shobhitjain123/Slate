import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const HEADER_BG = require("@/assets/images/logo-glow.png");

type EditorHeaderProps = {
  title: string;
  onBack: () => void;
  onSave: () => void;
  height: number;
  isSaving?: boolean;
};

export function EditorHeader({
  title,
  onBack,
  onSave,
  height,
  isSaving = false,
}: EditorHeaderProps) {
  return (
    <ImageBackground
      source={HEADER_BG}
      style={[styles.headerBg, { height }]}
      resizeMode="cover"
      accessibilityIgnoresInvertColors
    >
      <View style={styles.overlay}>
        <View style={styles.row}>
          <Pressable
            onPress={onBack}
            style={({ pressed }) => [styles.iconBtn, pressed && styles.iconBtnPressed]}
            accessibilityLabel="Go back"
            accessibilityRole="button"
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
          </Pressable>

          <Text style={styles.headerTitle} numberOfLines={1}>
            {title || "New Note"}
          </Text>

          <Pressable
            onPress={onSave}
            disabled={isSaving}
            style={({ pressed }) => [
              styles.saveBtn,
              pressed && styles.saveBtnPressed,
              isSaving && styles.saveBtnDisabled,
            ]}
            accessibilityLabel="Save note"
            accessibilityRole="button"
          >
            <Ionicons name="checkmark" size={18} color="#FFFFFF" style={styles.saveIcon} />
            <Text style={styles.saveBtnText}>Save</Text>
          </Pressable>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  headerBg: {
    width: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.48)",
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 18,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  iconBtnPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.93 }],
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(74,108,247,0.85)",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  saveBtnPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
  saveBtnDisabled: {
    opacity: 0.5,
  },
  saveIcon: {
    marginRight: 2,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});
