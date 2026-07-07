/**
 * CustomKeyboard — tap-only keyboard for Typing Battle.
 *
 * What it contains:
 *   A–Z letter rows, Space, Backspace, 123 (placeholder), Done.
 *
 * What it deliberately omits:
 *   Punctuation, emoji, symbols, suggestions, autocorrect, microphone,
 *   clipboard, language switch, GIFs, settings, prediction bar.
 *
 * The system keyboard NEVER appears — no <TextInput> anywhere in this tree.
 * All key presses route through the `keyboard` TypingEngineActions interface.
 */
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import type { TypingEngineActions } from "@/services/typingEngine";

// ─── Layout constants ──────────────────────────────────────────────────────

const ROW_1 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"] as const;
const ROW_2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L"] as const;
const ROW_3 = ["Z", "X", "C", "V", "B", "N", "M"] as const;

const KEY_HEIGHT = 46;
const KEY_RADIUS = 10;
const ROW_GAP = 7;
const KEY_GAP = 6;

const SPRING = { damping: 18, stiffness: 460, mass: 0.8 };

// ─── Animated key atom ─────────────────────────────────────────────────────

interface KeyProps {
  onPress: () => void;
  children: React.ReactNode;
  style?: object;
  innerStyle?: object;
  testID?: string;
}

function Key({ onPress, children, style, innerStyle, testID }: KeyProps) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.86, SPRING);
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, SPRING);
  }, [scale]);

  return (
    <Animated.View style={[styles.keyOuter, style, animStyle]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        android_disableSound
        testID={testID}
        style={({ pressed }) => [
          styles.keyInner,
          innerStyle,
          pressed && styles.keyPressed,
        ]}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

// ─── Letter key ────────────────────────────────────────────────────────────

interface LetterKeyProps {
  char: string;
  onPress: (c: string) => void;
  keyBg: string;
  labelColor: string;
}

function LetterKey({ char, onPress, keyBg, labelColor }: LetterKeyProps) {
  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress(char);
  }, [char, onPress]);

  return (
    <Key
      onPress={handlePress}
      style={styles.letterKeyOuter}
      innerStyle={[styles.letterKeyInner, { backgroundColor: keyBg }]}
      testID={`key-${char}`}
    >
      <Text style={[styles.letterLabel, { color: labelColor }]}>{char}</Text>
    </Key>
  );
}

// ─── Props ─────────────────────────────────────────────────────────────────

export interface CustomKeyboardProps {
  keyboard: TypingEngineActions;
  onDone?: () => void;
}

// ─── Main component ────────────────────────────────────────────────────────

export function CustomKeyboard({ keyboard, onDone }: CustomKeyboardProps) {
  const colors = useColors();

  const handleChar = useCallback(
    (char: string) => keyboard.insertChar(char.toLowerCase()),
    [keyboard],
  );

  const handleSpace = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    keyboard.insertSpace();
  }, [keyboard]);

  const handleBackspace = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    keyboard.backspace();
  }, [keyboard]);

  const handleDone = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onDone?.();
  }, [onDone]);

  const keyBg = colors.background;
  const specialBg = colors.secondary;
  const labelColor = colors.foreground;
  const specialLabel = colors.secondaryForeground;

  return (
    <View
      style={[styles.keyboard, { backgroundColor: colors.muted }]}
      // Prevent any native focus / keyboard trigger on web
      accessible={false}
    >
      {/* Row 1 — Q … P */}
      <View style={styles.row}>
        {ROW_1.map((c) => (
          <LetterKey
            key={c}
            char={c}
            onPress={handleChar}
            keyBg={keyBg}
            labelColor={labelColor}
          />
        ))}
      </View>

      {/* Row 2 — A … L (indented half-key each side for iOS-style centering) */}
      <View style={[styles.row, styles.rowIndented]}>
        {ROW_2.map((c) => (
          <LetterKey
            key={c}
            char={c}
            onPress={handleChar}
            keyBg={keyBg}
            labelColor={labelColor}
          />
        ))}
      </View>

      {/* Row 3 — Z … M + Backspace */}
      <View style={styles.row}>
        {ROW_3.map((c) => (
          <LetterKey
            key={c}
            char={c}
            onPress={handleChar}
            keyBg={keyBg}
            labelColor={labelColor}
          />
        ))}

        {/* Backspace — same flex width as ~1.5 letter keys */}
        <Key
          onPress={handleBackspace}
          style={styles.backspaceOuter}
          innerStyle={[styles.specialInner, { backgroundColor: specialBg }]}
          testID="key-backspace"
        >
          <Feather name="delete" size={17} color={specialLabel} />
        </Key>
      </View>

      {/* Row 4 — 123 · Space · Done */}
      <View style={styles.row}>
        {/* 123 placeholder */}
        <Key
          onPress={() => {}}
          style={styles.bottomSideOuter}
          innerStyle={[styles.specialInner, { backgroundColor: specialBg }]}
          testID="key-123"
        >
          <Text style={[styles.specialLabel, { color: specialLabel }]}>
            123
          </Text>
        </Key>

        {/* Space */}
        <Key
          onPress={handleSpace}
          style={styles.spaceOuter}
          innerStyle={[styles.specialInner, { backgroundColor: keyBg }]}
          testID="key-space"
        >
          <Text style={[styles.specialLabel, { color: colors.mutedForeground }]}>
            space
          </Text>
        </Key>

        {/* Done */}
        <Key
          onPress={handleDone}
          style={styles.bottomSideOuter}
          innerStyle={styles.doneInner}
          testID="key-done"
        >
          <LinearGradient
            colors={[colors.gradientBlueStart, colors.gradientBlueEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.doneGradient}
          >
            <Text style={[styles.specialLabel, { color: "#FFFFFF" }]}>
              Done
            </Text>
          </LinearGradient>
        </Key>
      </View>
    </View>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────

const KEY_SHADOW = Platform.select({
  ios: {
    shadowColor: "#0B1220",
    shadowOpacity: 0.12,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  android: { elevation: 2 },
  default: {},
});

const styles = StyleSheet.create({
  keyboard: {
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: 22,
    gap: ROW_GAP,
  },

  row: {
    flexDirection: "row",
    gap: KEY_GAP,
    alignItems: "center",
  },
  rowIndented: {
    paddingHorizontal: "4.8%",
  },

  // ── Letter key ──
  keyOuter: {
    ...KEY_SHADOW,
  },
  keyInner: {
    borderRadius: KEY_RADIUS,
    height: KEY_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  keyPressed: {
    opacity: 0.9,
  },

  letterKeyOuter: {
    flex: 1,
    ...KEY_SHADOW,
  },
  letterKeyInner: {
    flex: 1,
    borderRadius: KEY_RADIUS,
    height: KEY_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  letterLabel: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },

  // ── Special keys ──
  specialInner: {
    height: KEY_HEIGHT,
    borderRadius: KEY_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  specialLabel: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },

  backspaceOuter: {
    flex: 1.5,
    ...KEY_SHADOW,
  },

  // ── Bottom row ──
  bottomSideOuter: {
    flex: 1.6,
    ...KEY_SHADOW,
  },
  spaceOuter: {
    flex: 4,
    ...KEY_SHADOW,
  },

  // ── Done gradient ──
  doneInner: {
    height: KEY_HEIGHT,
    borderRadius: KEY_RADIUS,
    overflow: "hidden",
  },
  doneGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
});
