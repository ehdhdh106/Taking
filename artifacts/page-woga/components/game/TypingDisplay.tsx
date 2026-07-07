/**
 * TypingDisplay — read-only display for typed text.
 *
 * Rules:
 *   - Always a <Text>, never a <TextInput>. System keyboard NEVER opens.
 *   - Receives `typed` from useTypingEngine and renders it verbatim.
 *   - Shows a blinking cursor at the end of the typed string.
 *   - Shows a dimmed placeholder when nothing has been typed yet.
 *   - No paragraph comparison logic here (that belongs in the scoring layer).
 */
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

interface TypingDisplayProps {
  typed: string;
}

const CURSOR_BLINK_MS = 530;
const PLACEHOLDER = "Start typing with the keyboard below…";

export function TypingDisplay({ typed }: TypingDisplayProps) {
  const colors = useColors();
  const cursorOpacity = useSharedValue(1);

  useEffect(() => {
    cursorOpacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: CURSOR_BLINK_MS }),
        withTiming(1, { duration: CURSOR_BLINK_MS }),
      ),
      -1,
      false,
    );
    return () => {
      cancelAnimation(cursorOpacity);
    };
  }, [cursorOpacity]);

  const cursorStyle = useAnimatedStyle(() => ({
    opacity: cursorOpacity.value,
  }));

  const isEmpty = typed.length === 0;

  return (
    <View style={styles.row} accessible={false} importantForAccessibility="no">
      {isEmpty ? (
        <Text
          style={[styles.text, { color: colors.mutedForeground }]}
          testID="typing-display-placeholder"
        >
          {PLACEHOLDER}
        </Text>
      ) : (
        <Text
          style={[styles.text, { color: colors.foreground }]}
          testID="typing-display-text"
        >
          {typed}
        </Text>
      )}
      <Animated.View
        style={[
          styles.cursor,
          { backgroundColor: colors.primary },
          cursorStyle,
        ]}
        testID="typing-display-cursor"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    flexWrap: "wrap",
  },
  text: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    lineHeight: 24,
  },
  cursor: {
    width: 2,
    height: 18,
    borderRadius: 1,
    marginLeft: 1,
    marginBottom: 2,
  },
});
