import React from "react";
import { View } from "react-native";

import { useTheme } from "@/theme/themeContext";

export default function MatchContainer({
  children,
}: any) {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: theme.layout.container.fullFlex,
        backgroundColor: theme.colors.background,
      }}
    >
      {children}
    </View>
  );
}