import React from "react";
import { Pressable, Text, View, useWindowDimensions } from "react-native";

import { useTheme } from "@/theme/themeContext";

type Props = {
  onEndInning: () => void;
  onEndMatch: () => void;
};

export default function MatchHeaderActions({
  onEndInning,
  onEndMatch,
}: Props) {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();

  const actions = theme.layout.headerActions;
  const scaleBase = Math.min(width, height);

  const buttonMinWidth = scaleBase * actions.buttonMinWidthRatio;

  const buttons = [
    {
      title: "End Inning",
      onPress: onEndInning,
    },
    {
      title: "End Match",
      onPress: onEndMatch,
    },
  ];

  return (
    <View
      style={{
        flexDirection: actions.directionRow,
        alignItems: actions.alignCenter,
        gap: theme.spacing.md,
      }}
    >
      {buttons.map((button) => (
        <Pressable
          key={button.title}
          onPress={button.onPress}
          style={({ pressed }) => ({
            minWidth: buttonMinWidth,

            backgroundColor: theme.colors.error,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
            borderWidth: actions.buttonBorderWidth,

            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,

            alignItems: actions.alignCenter,
            justifyContent: actions.justifyCenter,

            opacity: pressed
              ? actions.pressedOpacity
              : actions.defaultOpacity,
          })}
        >
          <Text
            style={{
              color: theme.colors.secondary,
              fontSize: theme.typography.body,
              fontFamily: theme.typography.fontFamily,
              fontWeight: theme.typography.weightBold,
            }}
          >
            {button.title}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}