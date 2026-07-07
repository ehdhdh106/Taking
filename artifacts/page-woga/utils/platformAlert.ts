import { Alert, Platform } from "react-native";

interface AlertButton {
  text: string;
  style?: "default" | "cancel" | "destructive";
  onPress?: () => void;
}

/**
 * Cross-platform alert dialog.
 *
 * `react-native-web` does not implement `Alert.alert` with interactive
 * buttons (it silently no-ops), so on web this falls back to
 * `window.confirm` / `window.alert`. Native platforms use the real
 * `Alert.alert`.
 */
export function showAlert(
  title: string,
  message?: string,
  buttons?: AlertButton[],
): void {
  if (Platform.OS !== "web") {
    Alert.alert(title, message, buttons);
    return;
  }

  const text = message ? `${title}\n\n${message}` : title;

  if (!buttons || buttons.length === 0) {
    window.alert(text);
    return;
  }

  if (buttons.length === 1) {
    window.alert(text);
    buttons[0]?.onPress?.();
    return;
  }

  const confirmButton =
    buttons.find((b) => b.style !== "cancel") ?? buttons[buttons.length - 1];
  const cancelButton = buttons.find((b) => b.style === "cancel");

  const confirmed = window.confirm(text);
  if (confirmed) {
    confirmButton?.onPress?.();
  } else {
    cancelButton?.onPress?.();
  }
}
