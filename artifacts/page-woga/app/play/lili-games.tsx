import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

interface LiliGame {
  title: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
  href: "/play/typing-battle";
}

const liliGames: LiliGame[] = [
  {
    title: "Typing Battle",
    description: "Race to type the fastest.",
    icon: "type",
    href: "/play/typing-battle",
  },
];

export default function LiliGamesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const handleGamePress = (href: LiliGame["href"]) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(href);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ headerShown: false }} />
      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + 20 + webTopInset,
            paddingBottom: insets.bottom + 40,
          },
        ]}
      >
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => router.back()}
            testID="lili-games-back-button"
            style={({ pressed }) => [
              styles.backButton,
              { backgroundColor: colors.secondary, opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Feather name="arrow-left" size={20} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.title, { color: colors.foreground }]}>
            Lili Games
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.optionList}>
          {liliGames.map((game) => (
            <Pressable
              key={game.title}
              onPress={() => handleGamePress(game.href)}
              testID={`lili-game-${game.title.toLowerCase().replace(/\s+/g, "-")}`}
              style={({ pressed }) => [
                styles.optionCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <LinearGradient
                colors={[colors.gradientBlueStart, colors.gradientBlueEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.optionIcon}
              >
                <Feather name={game.icon} size={22} color="#FFFFFF" />
              </LinearGradient>
              <View style={styles.optionText}>
                <Text style={[styles.optionTitle, { color: colors.foreground }]}>
                  {game.title}
                </Text>
                <Text
                  style={[
                    styles.optionDescription,
                    { color: colors.mutedForeground },
                  ]}
                >
                  {game.description}
                </Text>
              </View>
              <Feather
                name="chevron-right"
                size={20}
                color={colors.mutedForeground}
              />
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 24,
    gap: 28,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
  optionList: {
    gap: 16,
  },
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  optionText: {
    flex: 1,
    gap: 3,
  },
  optionTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  optionDescription: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
});
