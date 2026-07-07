import { Image } from "expo-image";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

const logoSource = require("@/assets/images/logo.png");

interface LogoLoaderProps {
  size?: number;
}

/**
 * Logo-inspired loading animation used in place of a generic spinner.
 * A soft brand-colored ring pulses and rotates around the app mark.
 */
export function LogoLoader({ size = 96 }: LogoLoaderProps) {
  const colors = useColors();
  const pulse = useSharedValue(0);
  const rotate = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 900, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 900, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
    rotate.value = withRepeat(
      withTiming(1, { duration: 2400, easing: Easing.linear }),
      -1,
      false,
    );
  }, [pulse, rotate]);

  const innerRingSize = size * 1.7;
  const outerRingSize = size * 1.4;

  const innerRingStyle = useAnimatedStyle(() => ({
    width: innerRingSize,
    height: innerRingSize,
    borderRadius: innerRingSize / 2,
    borderColor: colors.gradientBlueEnd,
    opacity: 0.35 + pulse.value * 0.35,
    transform: [
      { scale: 1 + pulse.value * 0.14 },
      { rotate: `${rotate.value * 360}deg` },
    ],
  }));

  const outerRingStyle = useAnimatedStyle(() => ({
    width: outerRingSize,
    height: outerRingSize,
    borderRadius: outerRingSize / 2,
    borderColor: colors.gradientWarmStart,
    opacity: 0.35 + pulse.value * 0.35,
    transform: [
      { scale: 1 + pulse.value * 0.14 },
      { rotate: `${rotate.value * 360}deg` },
    ],
  }));

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pulse.value * 0.04 }],
  }));

  return (
    <View style={[styles.container, { width: size * 1.7, height: size * 1.7 }]}>
      <Animated.View style={[styles.ring, innerRingStyle]} />
      <Animated.View style={[styles.ring, outerRingStyle]} />
      <Animated.View style={logoStyle}>
        <Image
          source={logoSource}
          style={{ width: size, height: size, borderRadius: size * 0.24 }}
          contentFit="contain"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  ring: {
    position: "absolute",
    borderWidth: 3,
  },
});
