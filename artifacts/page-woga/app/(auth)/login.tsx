import { Link, router } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, View, useWindowDimensions } from "react-native";

import { BrandButton, ButtonSpacer } from "@/components/BrandButton";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { TextField } from "@/components/TextField";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { normalizePhone, validatePassword, validatePhone } from "@/utils/validation";

export default function LoginScreen() {
  const colors = useColors();
  const { width } = useWindowDimensions();
  const { login } = useAuth();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    const pErr = validatePhone(phone);
    const pwErr = validatePassword(password);
    setPhoneError(pErr);
    setPasswordError(pwErr);
    if (pErr || pwErr) return;

    setIsSubmitting(true);
    try {
      const result = await login(normalizePhone(phone), password);
      if (result.success) {
        router.replace("/(tabs)");
        return;
      }
      if (result.error === "NOT_FOUND") {
        Alert.alert(
          "No account found",
          "We couldn't find an account with that phone number. Would you like to sign up?",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Sign Up",
              onPress: () =>
                router.push({
                  pathname: "/(auth)/signup",
                  params: { phone: normalizePhone(phone) },
                }),
            },
          ],
        );
      } else {
        setPasswordError("Incorrect password. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingTop: 40, paddingBottom: 40 }]}
      bottomOffset={40}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Welcome back
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Log in to continue to Page Woga
        </Text>
      </View>

      <View style={[styles.form, { maxWidth: Math.min(width - 40, 420) }]}>
        <TextField
          label="Phone number"
          placeholder="e.g. +1 555 123 4567"
          keyboardType="phone-pad"
          autoComplete="tel"
          value={phone}
          onChangeText={(value) => {
            setPhone(value);
            if (phoneError) setPhoneError(null);
          }}
          error={phoneError}
          testID="login-phone-input"
        />
        <TextField
          label="Password"
          placeholder="Enter your password"
          secureTextEntry
          autoComplete="password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            if (passwordError) setPasswordError(null);
          }}
          error={passwordError}
          testID="login-password-input"
        />
        <View style={{ height: 8 }} />
        <BrandButton
          title="Log In"
          onPress={handleLogin}
          loading={isSubmitting}
          testID="login-submit-button"
        />
        <ButtonSpacer />
        <View style={styles.footerRow}>
          <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
            Don&apos;t have an account?
          </Text>
          <Link
            href="/(auth)/signup"
            replace
            style={[styles.footerLink, { color: colors.primary }]}
          >
            {" "}Sign Up
          </Link>
        </View>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 36,
  },
  header: {
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    marginTop: 6,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  form: {
    width: "100%",
    gap: 16,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  footerText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  footerLink: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
