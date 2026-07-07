/**
 * Screen 3 of 3 — Typing Battle Gameplay
 *
 * Architecture:
 *   useTypingEngine()  ──→  typed string  ──→  TypingDisplay (read-only)
 *                      ──→  keyboard API  ──→  KeyboardSlot  (future custom keyboard)
 *
 * The system keyboard NEVER appears on this screen — all <Text>, no <TextInput>.
 * Paragraph checking, timer, scoring, and anti-cheat are NOT wired yet.
 */
import { Feather } from "@expo/vector-icons";
import { Stack } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CustomKeyboard } from "@/components/game/CustomKeyboard";
import { TypingDisplay } from "@/components/game/TypingDisplay";
import { useColors } from "@/hooks/useColors";
import { useTypingEngine } from "@/hooks/useTypingEngine";

/* ── App Bar ─────────────────────────────────────────────── */
function AppBar() {
  const colors = useColors();
  return (
    <Animated.View entering={FadeIn.duration(300)} style={styles.appBar}>
      <View style={styles.appBarLeft}>
        <Text style={[styles.appBarTitle, { color: colors.foreground }]}>
          Typing Battle
        </Text>
      </View>
    </Animated.View>
  );
}

/* ── Paragraph Card ──────────────────────────────────────── */
function ParagraphCard() {
  const colors = useColors();
  return (
    <Animated.View
      entering={FadeInDown.duration(360).delay(80)}
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={styles.cardHeader}>
        <Feather name="file-text" size={13} color={colors.mutedForeground} />
        <Text style={[styles.cardTag, { color: colors.mutedForeground }]}>
          PARAGRAPH
        </Text>
      </View>
      <Text style={[styles.paragraphText, { color: colors.foreground }]}>
        Paragraph will appear here.
      </Text>
    </Animated.View>
  );
}

/* ── Typing Card ─────────────────────────────────────────── */
interface TypingCardProps {
  typed: string;
}

function TypingCard({ typed }: TypingCardProps) {
  const colors = useColors();
  return (
    <Animated.View
      entering={FadeInDown.duration(360).delay(160)}
      style={[
        styles.card,
        styles.typingCard,
        { backgroundColor: colors.muted, borderColor: colors.border },
      ]}
    >
      <View style={styles.cardHeader}>
        <Feather name="edit-2" size={13} color={colors.mutedForeground} />
        <Text style={[styles.cardTag, { color: colors.mutedForeground }]}>
          YOUR INPUT
        </Text>
      </View>

      {/*
        TypingDisplay is intentionally a read-only <Text> tree.
        The system keyboard will NEVER open on this screen.
      */}
      <TypingDisplay typed={typed} />
    </Animated.View>
  );
}

/* ── Root Screen ─────────────────────────────────────────── */
export default function TypingBattleGameScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  // Single source of truth for the typed string.
  // `keyboard` is the action surface — pass it down to KeyboardSlot.
  const { typed, keyboard } = useTypingEngine();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <View
        style={[
          styles.appBarWrapper,
          { paddingTop: insets.top + 12 + webTopInset },
        ]}
      >
        <AppBar />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.body,
          { paddingBottom: insets.bottom + 28 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ParagraphCard />
        <TypingCard typed={typed} />
        <Animated.View entering={FadeInDown.duration(360).delay(240)}>
          <CustomKeyboard keyboard={keyboard} />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const CARD_SHADOW = Platform.select({
  ios: {
    shadowColor: "#0B1220",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  android: { elevation: 2 },
  default: {},
});

const styles = StyleSheet.create({
  root: { flex: 1 },

  appBarWrapper: {
    paddingHorizontal: 24,
    paddingBottom: 4,
  },
  appBar: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 44,
  },
  appBarLeft: { flex: 1, alignItems: "center" },
  appBarTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.2,
  },

  body: {
    paddingHorizontal: 20,
    gap: 14,
    paddingTop: 8,
  },

  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
    gap: 10,
    ...CARD_SHADOW,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  cardTag: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.9,
    flex: 1,
  },

  paragraphText: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    lineHeight: 27,
  },

  typingCard: { minHeight: 88 },
});
