import React from "react";
import { Circle, Text as SvgText } from "react-native-svg";

import { useTheme } from "@/theme/themeContext";
import { BaseballPosition } from "./BaseballFieldTypes";

type Props = {
  x: number;
  y: number;
  position: BaseballPosition;
  colors: any;
  fieldSize: number;
};

export default function PlayerMarker({
  x,
  y,
  position,
  colors,
  fieldSize,
}: Props) {
  const theme = useTheme();
  const marker = theme.layout.playerMarker;

  const radius = fieldSize * marker.radiusRatio;
  const textYOffset = fieldSize * marker.textYOffsetRatio;
  const fontSize = fieldSize * marker.fontSizeRatio;

  return (
    <>
      <Circle cx={x} cy={y} r={radius} fill={colors.playerCircle} />

      <SvgText
        x={x}
        y={y + textYOffset}
        fill={colors.playerText}
        fontSize={fontSize}
        fontWeight={marker.fontWeight}
        textAnchor={marker.textAnchor}
      >
        {position}
      </SvgText>
    </>
  );
}