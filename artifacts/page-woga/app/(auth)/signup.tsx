import { Image } from "expo-image";
import { Link, router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BrandButton, ButtonSpacer } from "@/components/BrandButton";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { TextField } from "@/components/TextField";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { showAlert } from "@/utils/platformAlert";
import {
  normalizePhone,
  validateConfirmPassword,
  validatePassword,
  validatePhone,
} from "@/utils/validation";

const logoSource = require("@/assets/images/logo.png");

export default function SignupScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { checkAccountExists } = useAuth();
  const params = useLocalSearchParams<{ phone?: string }>();

  const [phone, setPhone] = useState(params.phone ?? "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (params.phone) setPhone(params.phone);
  }, [params.phone]);

  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 34 : 0;

  const handleContinue = async () => {
    const pErr = validatePhone(phone);
    const pwErr = validatePassword(password);
    const cErr = validateConfirmPassword(password, confirmPassword);
    setPhoneError(pErr);
    setPasswordError(pwErr);
    setConfirmError(cErr);
    if (pErr || pwErr || cErr) return;

    setIsSubmitting(true);
    try {
      const normalized = normalizePhone(phone);
      const exists = await checkAccountExists(normalized);
      if (exists) {
        Alert.alert(
          "Account already exists",
          "An account with this phone number already exists. Please log in instead.",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Log In",
              onPress: () =>
                router.replace({
                  pathname: "/(auth)/login",
                }),
            },
          ],
        );
        return;
      }
      router.push({
        pathname: "/(auth)/signup-details",
        params: { phone: normalized, password },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + 40 + webTopInset,
          paddingBottom: insets.bottom + 40 + webBottomInset,
        },
      ]}
      bottomOffset={40}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Image
          source={logoSource}
          style={{ width: 72, height: 72, borderRadius: 18 }}
          contentFit="contain"
        />
        <Text style={[styles.title, { color: colors.foreground }]}>
          Create your account
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Join Page Woga in just a couple of steps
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
          testID="signup-phone-input"
        />
        <TextField
          label="Password"
          placeholder="At least 6 characters"
          secureTextEntry
          autoComplete="password-new"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            if (passwordError) setPasswordError(null);
          }}
          error={passwordError}
          testID="signup-password-input"
        />
        <TextField
          label="Confirm password"
          placeholder="Re-enter your password"
          secureTextEntry
          autoComplete="password-new"
          value={confirmPassword}
          onChangeText={(value) => {
            setConfirmPassword(value);
            if (confirmError) setConfirmError(null);
          }}
          error={confirmError}
          testID="signup-confirm-password-input"
        />

        <View style={{ height: 8 }} />
        <BrandButton
          title="Continue"
          onPress={handleContinue}
          loading={isSubmitting}
          testID="signup-continue-button"
        />
        <ButtonSpacer />

        <View style={styles.footerRow}>
          <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
            Already have an account?
          </Text>
          <Link
            href="/(auth)/login"
            replace
            style={[styles.footerLink, { color: colors.primary }]}
          >
            {" "}
            Log In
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
