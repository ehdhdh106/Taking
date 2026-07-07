import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AccountSecurityNoticeModal } from "@/components/AccountSecurityNoticeModal";
import { BrandButton } from "@/components/BrandButton";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { TextField } from "@/components/TextField";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";
import { validateAge, validateName } from "@/utils/validation";

export default function SignupDetailsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { register } = useAuth();
  const params = useLocalSearchParams<{ phone: string; password: string }>();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [ageError, setAgeError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSecurityNotice, setShowSecurityNotice] = useState(false);
  const [securityNoticeSeen, setSecurityNoticeSeen] = useState(false);

  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 34 : 0;

  const createAccount = async () => {
    if (!params.phone || !params.password) {
      Alert.alert(
        "Something went wrong",
        "We lost track of your sign up details. Please start again.",
      );
      router.replace("/(auth)/signup");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await register({
        phone: params.phone,
        password: params.password,
        name: name.trim(),
        age: Number(age),
      });
      if (result.success) {
        router.replace("/(tabs)");
      } else {
        Alert.alert(
          "Account already exists",
          "An account with this phone number already exists. Please log in instead.",
        );
        router.replace("/(auth)/login");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFinish = async () => {
    const nErr = validateName(name);
    const aErr = validateAge(age);
    setNameError(nErr);
    setAgeError(aErr);
    if (nErr || aErr) return;

    if (!securityNoticeSeen) {
      setShowSecurityNotice(true);
      return;
    }

    await createAccount();
  };

  const handleSecurityNoticeConfirm = async () => {
    setSecurityNoticeSeen(true);
    setShowSecurityNotice(false);
    await createAccount();
  };

  const handleSecurityNoticeCancel = () => {
    setShowSecurityNotice(false);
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
        <Text style={[styles.title, { color: colors.foreground }]}>
          Almost there
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Tell us a little about yourself
        </Text>
      </View>

      <View style={[styles.form, { maxWidth: Math.min(width - 40, 420) }]}>
        <TextField
          label="Student name"
          placeholder="Your full name"
          autoComplete="name"
          value={name}
          onChangeText={(value) => {
            setName(value);
            if (nameError) setNameError(null);
          }}
          error={nameError}
          helperText={
            nameError
              ? undefined
              : "Please enter your real name. This is necessary for tournaments."
          }
          testID="signup-details-name-input"
        />
        <TextField
          label="Age"
          placeholder="Your age"
          keyboardType="number-pad"
          value={age}
          onChangeText={(value) => {
            setAge(value.replace(/[^\d]/g, ""));
            if (ageError) setAgeError(null);
          }}
          error={ageError}
          testID="signup-details-age-input"
        />

        <View style={{ height: 8 }} />
        <BrandButton
          title="Finish"
          onPress={handleFinish}
          loading={isSubmitting}
          testID="signup-details-finish-button"
        />
      </View>

      <AccountSecurityNoticeModal
        visible={showSecurityNotice}
        onConfirm={handleSecurityNoticeConfirm}
        onCancel={handleSecurityNoticeCancel}
        loading={isSubmitting}
      />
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
});
