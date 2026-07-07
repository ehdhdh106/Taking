/**
 * Screen 1 of 3 — Matchmaking
 * Shows a pulsing "searching" animation while waiting for an opponent.
 * No Firebase / matchmaking logic yet — placeholder only.
 */
import { Feather } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React, { useEffect } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BrandButton } from "@/components/BrandButton";
import { useColors } from "@/hooks/useColors";

const RING_COUNT = 3;
const RING_DURATION = 2000;

function PulsingRings() {
  const colors = useColors();
  const scales = Array.from({ length: RING_COUNT }, () =>
    useSharedValue(0.4),
  );
  const opacities = Array.from({ length: RING_COUNT }, () =>
    useSharedValue(0.7),
  );

  useEffect(() => {
    scales.forEach((sv, i) => {
      sv.value = withDelay(
        (i * RING_DURATION) / RING_COUNT,
        withRepeat(
          withTiming(1.8, { duration: RING_DURATION, easing: Easing.out(Easing.quad) }),
          -1,
          false,
        ),
      );
    });
    opacities.forEach((sv, i) => {
      sv.value = withDelay(
        (i * RING_DURATION) / RING_COUNT,
        withRepeat(
          withTiming(0, { duration: RING_DURATION, easing: Easing.out(Easing.quad) }),
          -1,
          false,
        ),
      );
    });
  }, []);

  return (
    <View style={styles.ringContainer}>
      {scales.map((scaleSv, i) => {
        const animatedStyle = useAnimatedStyle(() => ({
          transform: [{ scale: scaleSv.value }],
          opacity: opacities[i].value,
        }));
        return (
          <Animated.View
            key={i}
            style={[
              styles.ring,
              { borderColor: colors.primary },
              animatedStyle,
            ]}
          />
        );
      })}
      {/* Centre icon */}
      <View style={[styles.ringCore, { backgroundColor: colors.primary }]}>
        <Feather name="search" size={28} color="#FFFFFF" />
      </View>
    </View>
  );
}

export default function MatchmakingScreen() {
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
          testID="matchmaking-back"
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

      {/* Body */}
      <View style={styles.body}>
        <Animated.View
          entering={FadeInDown.duration(400).delay(100)}
          style={styles.animationBlock}
        >
          <PulsingRings />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.duration(400).delay(200)}
          style={styles.textBlock}
        >
          <Text style={[styles.searchingTitle, { color: colors.foreground }]}>
            Searching for an opponent...
          </Text>
          <Text style={[styles.searchingSubtitle, { color: colors.mutedForeground }]}>
            This may take a few moments
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.duration(400).delay(320)}
          style={[
            styles.statusPill,
            { backgroundColor: colors.muted, borderColor: colors.border },
          ]}
        >
          <View style={[styles.statusDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
            Looking for players nearby
          </Text>
        </Animated.View>
      </View>

      {/* Footer */}
      <Animated.View
        entering={FadeInDown.duration(400).delay(400)}
        style={[
          styles.footer,
          { paddingBottom: insets.bottom + 24 },
        ]}
      >
        {/* Dev shortcut — remove once real matchmaking is wired */}
        <Pressable
          onPress={() => router.push("/play/typing-battle-found")}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
          testID="matchmaking-simulate"
        >
          <Text style={[styles.simulateLink, { color: colors.mutedForeground }]}>
            Simulate match found →
          </Text>
        </Pressable>

        <BrandButton
          title="Cancel"
          onPress={() => router.back()}
          variant="outline"
          testID="matchmaking-cancel"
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
    alignItems: "center",
    justifyContent: "center",
    gap: 32,
    paddingHorizontal: 32,
  },

  /* Pulsing rings */
  animationBlock: {
    alignItems: "center",
    justifyContent: "center",
  },
  ringContainer: {
    width: 200,
    height: 200,
    alignItems: "center",
    justifyContent: "center",
  },
  ring: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
  },
  ringCore: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  textBlock: {
    alignItems: "center",
    gap: 8,
  },
  searchingTitle: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  searchingSubtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },

  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 999,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },

  footer: {
    paddingHorizontal: 24,
    gap: 16,
    alignItems: "center",
  },
  simulateLink: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
});
