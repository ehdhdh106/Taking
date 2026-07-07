import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";

interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string | null;
  helperText?: string;
  testID?: string;
}

export function TextField({
  label,
  error,
  helperText,
  style,
  testID,
  secureTextEntry,
  ...rest
}: TextFieldProps) {
  const colors = useColors();
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const borderColor = error
    ? colors.destructive
    : isFocused
      ? colors.primary
      : colors.border;

  const isPasswordField = !!secureTextEntry;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>
        {label}
      </Text>
      <View style={styles.inputWrapper}>
        <TextInput
          {...rest}
          testID={testID}
          secureTextEntry={isPasswordField && !isPasswordVisible}
          placeholderTextColor={colors.mutedForeground}
          onFocus={(e) => {
            setIsFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            rest.onBlur?.(e);
          }}
          style={[
            styles.input,
            {
              color: colors.foreground,
              backgroundColor: colors.card,
              borderColor,
              paddingRight: isPasswordField ? 48 : 18,
            },
            style,
          ]}
        />
        {isPasswordField ? (
          <Pressable
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            hitSlop={10}
            style={styles.eyeButton}
            testID={testID ? `${testID}-toggle-visibility` : undefined}
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? "Hide password" : "Show password"
            }
          >
            <Ionicons
              name={isPasswordVisible ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={colors.mutedForeground}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text style={[styles.error, { color: colors.destructive }]}>
          {error}
        </Text>
      ) : helperText ? (
        <Text style={[styles.helper, { color: colors.mutedForeground }]}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  input: {
    height: 56,
    borderRadius: 18,
    borderWidth: 1.5,
    paddingHorizontal: 18,
    fontSize: 16,
    fontFamily: "Inter_400Regular",
  },
  inputWrapper: {
    width: "100%",
    justifyContent: "center",
  },
  eyeButton: {
    position: "absolute",
    right: 16,
    height: 56,
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  helper: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 16,
  },
});
