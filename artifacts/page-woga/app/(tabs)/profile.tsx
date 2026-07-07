import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Card } from "@/components/Card";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { showAlert } from "@/utils/platformAlert";

const logoSource = require("@/assets/images/logo.png");

function SettingsRow({
  icon,
  label,
  description,
  onPress,
  destructive,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  description?: string;
  onPress?: () => void;
  destructive?: boolean;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.row,
        { opacity: pressed && onPress ? 0.6 : 1 },
      ]}
    >
      <View
        style={[
          styles.rowIcon,
          {
            backgroundColor: destructive ? colors.destructive + "1A" : colors.muted,
          },
        ]}
      >
        <Feather
          name={icon}
          size={18}
          color={destructive ? colors.destructive : colors.foreground}
        />
      </View>
      <View style={styles.rowText}>
        <Text
          style={[
            styles.rowLabel,
            { color: destructive ? colors.destructive : colors.foreground },
          ]}
        >
          {label}
        </Text>
        {description ? (
          <Text style={[styles.rowDescription, { color: colors.mutedForeground }]}>
            {description}
          </Text>
        ) : null}
      </View>
      {onPress ? (
        <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
      ) : null}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 34 : 0;

  const handleLogout = () => {
    showAlert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: () => {
          void (async () => {
            if (Platform.OS !== "web") {
              await Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Warning,
              );
            }
            await logout();
            router.replace("/(auth)/login");
          })();
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + 20 + webTopInset,
          paddingBottom: insets.bottom + 100 + webBottomInset,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.profileHeader}>
        <Image
          source={logoSource}
          style={{ width: 72, height: 72, borderRadius: 20 }}
          contentFit="contain"
        />
        <Text style={[styles.name, { color: colors.foreground }]}>
          {user?.name ?? "Player"}
        </Text>
        <Text style={[styles.phone, { color: colors.mutedForeground }]}>
          {user?.phone ?? ""}
        </Text>
        {typeof user?.age === "number" ? (
          <View style={[styles.ageBadge, { backgroundColor: colors.secondary }]}>
            <Text style={[styles.ageBadgeText, { color: colors.secondaryForeground }]}>
              Age {user.age}
            </Text>
          </View>
        ) : null}
      </View>

      <Card style={{ gap: 4 }}>
        <SettingsRow icon="moon" label="Dark mode" description="Coming soon" />
        <SettingsRow icon="bell" label="Notifications" description="Coming soon" />
        <SettingsRow icon="shield" label="Privacy & Security" description="Coming soon" />
      </Card>

      <Card style={{ gap: 4 }}>
        <SettingsRow icon="help-circle" label="Help & Support" description="Coming soon" />
        <SettingsRow icon="info" label="About Page Woga" description="Coming soon" />
      </Card>

      <Card>
        <SettingsRow icon="log-out" label="Log Out" onPress={handleLogout} destructive />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    gap: 20,
  },
  profileHeader: {
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
  },
  name: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    marginTop: 6,
  },
  phone: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  ageBadge: {
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  ageBadgeText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 10,
  },
  rowIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowLabel: {
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
  rowDescription: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
});
