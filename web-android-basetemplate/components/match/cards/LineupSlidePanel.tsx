import React from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { useTheme } from "@/theme/themeContext";

type LineupPlayer = {
  id: string;
  name: string;
  number: number;
};

type Props = {
  title: string;
  players: LineupPlayer[];
  currentBatterIndex: number;
  onCancel: () => void;
};

export default function LineupSlidePanel({
  title,
  players,
  currentBatterIndex,
  onCancel,
}: Props) {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();

  const panel = theme.layout.slidePanel;
  const scaleBase = Math.min(width, height);

  const cardWidth = width * panel.lineupCardWidthRatio;
  const cardMaxHeight = height * panel.lineupCardMaxHeightRatio;
  const cancelHeight = scaleBase * panel.lineupCancelHeightRatio;
  const currentBatterFontSize =
    scaleBase * panel.currentBatterFontSizeRatio;
  const currentBatterMarginTop =
    scaleBase * panel.currentBatterMarginTopRatio;
  const rowPaddingVertical =
    scaleBase * panel.lineupRowPaddingVerticalRatio;
  const rowPaddingHorizontal =
    scaleBase * panel.lineupRowPaddingHorizontalRatio;

  return (
    <View
      style={{
        width: cardWidth,
        maxHeight: cardMaxHeight,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.sm,
      }}
    >
      <Text
        style={{
          color: theme.colors.primary,
          fontSize: theme.typography.body,
          fontFamily: theme.typography.fontFamily,
          fontWeight: theme.typography.weightBlack,
          textAlign: panel.alignCenter,
          marginBottom: theme.spacing.sm,
        }}
      >
        {title}
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: theme.spacing.sm,
        }}
      >
        {players.map((player, index) => {
          const isCurrent = index === currentBatterIndex;

          return (
            <View
              key={player.id}
              style={{
                backgroundColor: isCurrent
                  ? theme.colors.primary
                  : theme.colors.background,
                borderColor: isCurrent
                  ? theme.colors.primary
                  : theme.colors.border,
                borderRadius: theme.radius.md,
                marginBottom: theme.spacing.xs,
                borderWidth: panel.lineupRowBorderWidth,
                paddingVertical: rowPaddingVertical,
                paddingHorizontal: rowPaddingHorizontal,
              }}
            >
              <Text
                style={{
                  color: isCurrent
                    ? theme.colors.secondary
                    : theme.colors.textPrimary,
                  fontSize: theme.typography.small,
                  fontFamily: theme.typography.fontFamily,
                  fontWeight: theme.typography.weightBlack,
                }}
              >
                {index + 1}. #{player.number} {player.name}
              </Text>

              {isCurrent ? (
                <Text
                  style={{
                    color: theme.colors.secondary,
                    fontSize: currentBatterFontSize,
                    fontFamily: theme.typography.fontFamily,
                    fontWeight: theme.typography.weightBlack,
                    marginTop: currentBatterMarginTop,
                  }}
                >
                  Current Batter
                </Text>
              ) : null}
            </View>
          );
        })}

        <Pressable
          onPress={onCancel}
          style={{
            height: cancelHeight,
            backgroundColor: theme.colors.error,
            borderRadius: theme.radius.md,
            marginTop: theme.spacing.xs,
            alignItems: panel.alignCenter,
            justifyContent: panel.justifyCenter,
          }}
        >
          <Text
            style={{
              color: theme.colors.secondary,
              fontSize: theme.typography.small,
              fontFamily: theme.typography.fontFamily,
              fontWeight: theme.typography.weightBlack,
            }}
          >
            Close
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}