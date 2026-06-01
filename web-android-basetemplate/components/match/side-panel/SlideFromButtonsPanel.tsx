import React, { useEffect, useRef } from "react";
import { Animated, useWindowDimensions } from "react-native";

import { useTheme } from "@/theme/themeContext";

type Props = {
  visible: boolean;
  children: React.ReactNode;
};

export default function SlideFromButtonsPanel({
  visible,
  children,
}: Props) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const slide = theme.layout.slideAnimation;

  const panelWidth = width * slide.panelWidthRatio;
  const hiddenPosition = -panelWidth;

  const translateX = useRef(new Animated.Value(hiddenPosition)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: visible ? slide.visiblePosition : hiddenPosition,
      duration: slide.duration,
      useNativeDriver: true,
    }).start();
  }, [
    visible,
    hiddenPosition,
    translateX,
    slide.visiblePosition,
    slide.duration,
  ]);

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      style={{
        width: panelWidth,
        transform: [{ translateX }],
      }}
    >
      {children}
    </Animated.View>
  );
}