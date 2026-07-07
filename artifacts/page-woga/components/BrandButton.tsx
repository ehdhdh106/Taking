import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";

interface BrandButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
  loading?: boolean;
  testID?: string;
}

export function BrandButton({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  testID,
}: BrandButtonProps) {
  const colors = useColors();
  const isDisabled = disabled || loading;

  const handlePress = () => {
    if (isDisabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  if (variant === "primary") {
    return (
      <Pressable
        onPress={handlePress}
        disabled={isDisabled}
        testID={testID}
        style={({ pressed }) => [
          styles.wrapper,
          { opacity: isDisabled ? 0.6 : pressed ? 0.9 : 1 },
        ]}
      >
        <LinearGradient
          colors={[colors.gradientBlueStart, colors.gradientBlueEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          {loading ? (
            <ActivityIndicator color={colors.primaryForeground} />
          ) : (
            <Text style={[styles.label, { color: colors.primaryForeground }]}>
              {title}
            </Text>
          )}
        </LinearGradient>
      </Pressable>
    );
  }

  if (variant === "outline") {
    return (
      <Pressable
        onPress={handlePress}
        disabled={isDisabled}
        testID={testID}
        style={({ pressed }) => [
          styles.button,
          styles.wrapper,
          {
            backgroundColor: "transparent",
            borderWidth: 1.5,
            borderColor: colors.border,
            opacity: isDisabled ? 0.6 : pressed ? 0.7 : 1,
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={colors.foreground} />
        ) : (
          <Text style={[styles.label, { color: colors.foreground }]}>
            {title}
          </Text>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      testID={testID}
      style={({ pressed }) => [
        styles.button,
        styles.wrapper,
        {
          backgroundColor: colors.secondary,
          opacity: isDisabled ? 0.6 : pressed ? 0.8 : 1,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.secondaryForeground} />
      ) : (
        <Text style={[styles.label, { color: colors.secondaryForeground }]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    borderRadius: 999,
    overflow: "hidden",
  },
  button: {
    height: 56,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  label: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
});

export function ButtonSpacer() {
  return <View style={{ height: 12 }} />;
}
