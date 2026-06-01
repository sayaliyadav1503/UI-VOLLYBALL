import React from "react";
import { View } from "react-native";

import { useTheme } from "@/theme/themeContext";

export default function MatchCard({
  children,
}: any) {
  const theme = useTheme();

  return (
    <View
      style={{
        width: theme.layout.card.fullWidth,

        backgroundColor: theme.colors.surface,

        borderRadius: theme.radius.lg,

        padding: theme.spacing.md,
      }}
    >
      {children}
    </View>
  );
}