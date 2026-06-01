import React from "react";
import { useWindowDimensions } from "react-native";
import { Circle, G, Text as SvgText } from "react-native-svg";

import { useTheme } from "@/theme/themeContext";

type Props = {
  x: number;
  y: number;
  label: string;
  fill: string;
  colors: any;
  onPress?: () => void;
};

export default function BaseRunnerMarker({
  x,
  y,
  label,
  fill,
  colors,
  onPress,
}: Props) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const marker = theme.layout.baseRunnerMarker;

  const radius = width * marker.radiusRatio;
  const strokeWidth = width * marker.strokeWidthRatio;
  const textYOffset = width * marker.textYOffsetRatio;
  const fontSize = width * marker.fontSizeRatio;

  return (
    <G onPress={onPress}>
      <Circle
        cx={x}
        cy={y}
        r={radius}
        fill={fill}
        stroke={colors.base}
        strokeWidth={strokeWidth}
      />

      <SvgText
        x={x}
        y={y + textYOffset}
        fill={colors.playerText}
        fontSize={fontSize}
        fontWeight={marker.fontWeight}
        textAnchor={marker.textAnchor}
      >
        {label}
      </SvgText>
    </G>
  );
}