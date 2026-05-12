import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
  type ImageStyle,
} from "react-native";
import { useTheme } from "@/theme/ThemeContext";

type Variant = "primary" | "ghost" | "danger";

type AppButtonProps = PressableProps & {
  label?: string;
  variant?: Variant;
  icon?: React.ReactNode;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  label,
  variant = "primary",
  icon,
  loading = false,
  style,
  disabled,
  ...rest
}: AppButtonProps) {
  const { colors } = useTheme();

  const variantStyle: ViewStyle = (() => {
    switch (variant) {
      case "primary":
        return { backgroundColor: colors.accent, borderColor: colors.accent };
      case "ghost":
        return {
          backgroundColor: "transparent",
          borderColor: "transparent",
        };
      case "danger":
        return { backgroundColor: colors.danger, borderColor: colors.danger };
    }
  })();

  const textColor = variant === "ghost" ? colors.text : colors.accentText;

  const composedStyle = StyleSheet.compose(styles.base, variantStyle) as StyleProp<
    ViewStyle | TextStyle | ImageStyle
  > as StyleProp<ViewStyle>;

  return (
    <Pressable
      style={({ pressed }) => [
        composedStyle,
        style,
        pressed && styles.pressed,
        (disabled || loading) && styles.disabled,
      ]}
      disabled={disabled || loading}
      accessibilityRole="button"
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <>
          {icon}
          {label ? (
            <Text style={[styles.label, { color: textColor }]}>{label}</Text>
          ) : null}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 6,
    minHeight: 42,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
  disabled: {
    opacity: 0.45,
  },
});
