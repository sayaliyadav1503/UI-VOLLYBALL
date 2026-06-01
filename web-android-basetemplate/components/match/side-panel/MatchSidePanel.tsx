import React from "react";
import { View } from "react-native";

import { useTheme } from "@/theme/themeContext";

export default function MatchSidePanel({
  children,
}: any) {
  const theme = useTheme();

  const panel =
    theme.layout.sidePanel;

  return (
    <View
      style={{
        flex: panel.fullFlex,

        overflow:
          panel.overflowVisible,

        backgroundColor:
          theme.colors.matchScreen.sidePanel,

        padding:
          theme.spacing.lg,

        gap:
          theme.spacing.md,
      }}
    >
      {children}
    </View>
  );
}