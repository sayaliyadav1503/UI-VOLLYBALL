import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "@/theme/themeContext";

export default function RecentUpdateCard() {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.lg,
          padding: theme.spacing.md,
        },
      ]}
    >
      <Text
        style={{
          color: theme.colors.primary,
          fontSize: theme.typography.small,
          fontWeight: theme.typography.weightExtraBold,
          fontFamily: theme.typography.fontFamily,
          marginBottom: theme.spacing.sm,
        }}
      >
        RECENT UPDATE
      </Text>

      <Text
        style={{
          color: theme.colors.textPrimary,
          fontSize: theme.typography.body,
          fontFamily: theme.typography.fontFamily,
        }}
      >
        No recent plays yet.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {},
});