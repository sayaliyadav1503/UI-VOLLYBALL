import React from "react";
import {
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { HitType } from "@/hooks/useMatchScreen";
import { useTheme } from "@/theme/themeContext";

type Props = {
  onSelect: (hitType: HitType) => void;
  onCancel: () => void;
};

const options: { title: string; value: HitType }[] = [
  { title: "Single (1B)", value: "SINGLE" },
  { title: "Double (2B)", value: "DOUBLE" },
  { title: "Triple (3B)", value: "TRIPLE" },
  { title: "Home Run ⭐", value: "HOME_RUN" },
];

export default function HitSlidePanel({
  onSelect,
  onCancel,
}: Props) {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();

  const hit = theme.colors.matchActions.hit;
  const panel = theme.layout.slidePanel;

  const scaleBase = Math.min(width, height);

  const optionWidth = width * panel.hitOptionWidthRatio;
  const optionHeight = scaleBase * panel.hitOptionHeightRatio;

  const cancelWidth = width * panel.hitCancelWidthRatio;
  const cancelHeight = scaleBase * panel.hitCancelHeightRatio;

  return (
    <View>
      <Text
        style={{
          color: hit.background,
          fontSize: theme.typography.h3,
          fontFamily: theme.typography.fontFamily,
          fontWeight: theme.typography.weightBlack,
          marginBottom: theme.spacing.md,
          textAlign: panel.alignCenter,
        }}
      >
        ⚡ HIT
      </Text>

      <View
        style={{
          flexDirection: panel.directionRow,
          flexWrap: panel.wrap,
          gap: theme.spacing.sm,
        }}
      >
        {options.map((item) => (
          <Pressable
            key={item.value}
            onPress={() => onSelect(item.value)}
            style={{
              width: optionWidth,
              height: optionHeight,
              backgroundColor: hit.background,
              borderRadius: theme.radius.md,
              alignItems: panel.alignCenter,
              justifyContent: panel.justifyCenter,
            }}
          >
            <Text
              style={{
                color: hit.text,
                fontSize: theme.typography.small,
                fontFamily: theme.typography.fontFamily,
                fontWeight: theme.typography.weightBlack,
              }}
            >
              {item.title}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={onCancel}
        style={{
          width: cancelWidth,
          height: cancelHeight,
          backgroundColor: theme.colors.error,
          borderRadius: theme.radius.md,
          marginTop: theme.spacing.md,
          alignItems: panel.alignCenter,
          justifyContent: panel.justifyCenter,
        }}
      >
        <Text
          style={{
            color: theme.colors.secondary,
            fontSize: theme.typography.body,
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weightExtraBold,
          }}
        >
          Cancel
        </Text>
      </Pressable>
    </View>
  );
}