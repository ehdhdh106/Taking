import React, { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BrandButton } from "@/components/BrandButton";
import { useColors } from "@/hooks/useColors";

interface AccountSecurityNoticeModalProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

/**
 * Mandatory notice shown once, immediately before an account is created.
 * The user must check the acknowledgement box before "I Understand &
 * Continue" becomes enabled. Cancelling aborts account creation entirely.
 */
export function AccountSecurityNoticeModal({
  visible,
  onConfirm,
  onCancel,
  loading = false,
}: AccountSecurityNoticeModalProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [acknowledged, setAcknowledged] = useState(false);

  const handleCancel = () => {
    setAcknowledged(false);
    onCancel();
  };

  const handleConfirm = () => {
    if (!acknowledged) return;
    onConfirm();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleCancel}
      testID="account-security-notice-modal"
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.background,
              paddingBottom: insets.bottom + 20,
            },
          ]}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <Text style={[styles.title, { color: colors.foreground }]}>
              Account Security Notice
            </Text>

            <View style={styles.body}>
              <Text style={[styles.paragraph, { color: colors.foreground }]}>
                Please remember your password carefully.
              </Text>
              <Text style={[styles.paragraph, { color: colors.foreground }]}>
                For your security, passwords are not recoverable.
              </Text>
              <Text style={[styles.paragraph, { color: colors.foreground }]}>
                If you forget your password, you cannot retrieve the old
                password.
              </Text>
              <Text style={[styles.paragraph, { color: colors.foreground }]}>
                After successful identity verification with our support team,
                we may manually reset your password and allow you to create a
                new one.
              </Text>
              <Text style={[styles.paragraph, { color: colors.foreground }]}>
                By continuing, you acknowledge that you understand and accept
                these terms.
              </Text>
            </View>

            <Pressable
              onPress={() => setAcknowledged((v) => !v)}
              style={styles.checkboxRow}
              testID="account-security-notice-checkbox"
            >
              <View
                style={[
                  styles.checkbox,
                  {
                    borderColor: acknowledged ? colors.primary : colors.border,
                    backgroundColor: acknowledged
                      ? colors.primary
                      : "transparent",
                  },
                ]}
              >
                {acknowledged && (
                  <Ionicons
                    name="checkmark"
                    size={16}
                    color={colors.primaryForeground}
                  />
                )}
              </View>
              <Text
                style={[styles.checkboxLabel, { color: colors.foreground }]}
              >
                I have read and understood this notice.
              </Text>
            </Pressable>
          </ScrollView>

          <View style={styles.actions}>
            <BrandButton
              title="I Understand & Continue"
              onPress={handleConfirm}
              disabled={!acknowledged}
              loading={loading}
              testID="account-security-notice-continue-button"
            />
            <View style={{ height: 12 }} />
            <BrandButton
              title="Cancel"
              variant="outline"
              onPress={handleCancel}
              disabled={loading}
              testID="account-security-notice-cancel-button"
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "88%",
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  content: {
    paddingBottom: 16,
  },
  title: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    marginBottom: 16,
  },
  body: {
    gap: 12,
    marginBottom: 20,
  },
  paragraph: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 21,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxLabel: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    flex: 1,
  },
  actions: {
    paddingTop: 8,
  },
});
