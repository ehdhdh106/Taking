/**
 * Screen 2 of 3 — Match Found
 * Shows opponent info, a 15-second countdown placeholder, and a Start button.
 * No countdown logic yet — placeholder only.
 */
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BrandButton } from "@/components/BrandButton";
import { useColors } from "@/hooks/useColors";

export default function MatchFoundScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* App bar */}
      <Animated.View
        entering={FadeIn.duration(300)}
        style={[
          styles.appBar,
          { paddingTop: insets.top + 12 + webTopInset },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          testID="match-found-back"
          style={({ pressed }) => [
            styles.backBtn,
            { backgroundColor: colors.secondary, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Feather name="arrow-left" size={20} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.appBarTitle, { color: colors.foreground }]}>
          Typing Battle
        </Text>
        <View style={styles.backBtn} />
      </Animated.View>

      <View style={styles.body}>
        {/* Match found banner */}
        <Animated.View
          entering={FadeInDown.duration(400).delay(80)}
          style={[
            styles.banner,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <LinearGradient
            colors={["#22C55E", "#16A34A"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.bannerIcon}
          >
            <Feather name="check" size={20} color="#FFFFFF" />
          </LinearGradient>
          <View style={styles.bannerText}>
            <Text style={[styles.bannerTitle, { color: colors.foreground }]}>
              Opponent Found!
            </Text>
            <Text style={[styles.bannerSub, { color: colors.mutedForeground }]}>
              Get ready to type
            </Text>
          </View>
        </Animated.View>

        {/* Players row */}
        <Animated.View
          entering={FadeInDown.duration(400).delay(160)}
          style={styles.playersRow}
        >
          {/* You */}
          <View style={styles.playerSlot}>
            <LinearGradient
              colors={[colors.gradientBlueStart, colors.gradientBlueEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatar}
            >
              <Feather name="user" size={24} color="#FFFFFF" />
            </LinearGradient>
            <Text style={[styles.playerName, { color: colors.foreground }]}>
              You
            </Text>
            <View
              style={[
                styles.playerBadge,
                { backgroundColor: colors.primary + "18" },
              ]}
            >
              <Text style={[styles.playerBadgeText, { color: colors.primary }]}>
                Ready
              </Text>
            </View>
          </View>

          {/* VS */}
          <View style={styles.vsBlock}>
            <LinearGradient
              colors={[colors.gradientWarmStart, colors.gradientWarmEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.vsCircle}
            >
              <Text style={styles.vsText}>VS</Text>
            </LinearGradient>
          </View>

          {/* Opponent */}
          <View style={styles.playerSlot}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: colors.muted },
              ]}
            >
              <Feather name="user" size={24} color={colors.mutedForeground} />
            </View>
            <Text style={[styles.playerName, { color: colors.foreground }]}>
              Opponent
            </Text>
            <View
              style={[
                styles.playerBadge,
                { backgroundColor: colors.muted },
              ]}
            >
              <Text
                style={[
                  styles.playerBadgeText,
                  { color: colors.mutedForeground },
                ]}
              >
                Waiting
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Countdown placeholder */}
        <Animated.View
          entering={FadeInDown.duration(400).delay(240)}
          style={styles.countdownBlock}
        >
          <Text
            style={[styles.countdownCaption, { color: colors.mutedForeground }]}
          >
            Battle starts in
          </Text>
          <View
            style={[
              styles.countdownCircle,
              { borderColor: colors.primary + "40", backgroundColor: colors.card },
            ]}
          >
            <LinearGradient
              colors={[colors.gradientBlueStart, colors.gradientBlueEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.countdownInner}
            >
              <Text style={styles.countdownNumber}>15</Text>
              <Text style={styles.countdownUnit}>sec</Text>
            </LinearGradient>
          </View>
          <Text
            style={[
              styles.countdownNote,
              { color: colors.mutedForeground },
            ]}
          >
            Battle will auto-start when countdown ends
          </Text>
        </Animated.View>
      </View>

      {/* Footer — Start button */}
      <Animated.View
        entering={FadeInUp.duration(400).delay(320)}
        style={[
          styles.footer,
          { paddingBottom: insets.bottom + 24 },
        ]}
      >
        <BrandButton
          title="Start Battle"
          onPress={() => router.push("/play/typing-battle-game")}
          testID="match-found-start"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },

  appBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  appBarTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },

  body: {
    flex: 1,
    paddingHorizontal: 24,
    gap: 28,
    justifyContent: "center",
  },

  /* Banner */
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
  },
  bannerIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  bannerText: { flex: 1, gap: 2 },
  bannerTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  bannerSub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },

  /* Players */
  playersRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  playerSlot: {
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  playerName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  playerBadge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  playerBadgeText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  vsBlock: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  vsCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  vsText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },

  /* Countdown */
  countdownBlock: {
    alignItems: "center",
    gap: 12,
  },
  countdownCaption: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  countdownCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#1C6DF2",
        shadowOpacity: 0.2,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 8 },
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  countdownInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  countdownNumber: {
    fontSize: 48,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    lineHeight: 54,
  },
  countdownUnit: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.75)",
    letterSpacing: 1,
  },
  countdownNote: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },

  footer: {
    paddingHorizontal: 24,
    gap: 12,
  },
});
