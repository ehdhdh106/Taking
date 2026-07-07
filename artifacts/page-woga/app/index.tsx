import { router } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

import { LogoLoader } from "@/components/LogoLoader";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const MIN_SPLASH_MS = 1200;

export default function SplashRoute() {
  const colors = useColors();
  const { isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    let isCancelled = false;
    const start = Date.now();

    (async () => {
      if (isLoading) return;
      const elapsed = Date.now() - start;
      const remaining = Math.max(MIN_SPLASH_MS - elapsed, 0);
      await new Promise((resolve) => setTimeout(resolve, remaining));
      if (isCancelled) return;
      if (isAuthenticated) {
        router.replace("/(tabs)");
      } else {
        router.replace("/(auth)/login");
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, [isLoading, isAuthenticated]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LogoLoader size={104} />
      <Text style={[styles.title, { color: colors.foreground }]}>
        Page Woga
      </Text>
      <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
        Getting things ready
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 18,
  },
  title: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    marginTop: 4,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
});
