import React from "react";
import {
  Image,
  View,
  useWindowDimensions,
} from "react-native";

import { useTheme } from "@/theme/themeContext";

type Props = {
  image: any;
};

export default function MatchHeaderIcon({
  image,
}: Props) {
  const theme = useTheme();

  const { width, height } =
    useWindowDimensions();

  const scaleBase =
    Math.min(width, height);

  const icon =
    theme.layout.headerIcon;

  const containerMinWidth =
    scaleBase *
    icon.containerMinWidthRatio;

  const imageSize =
    theme.spacing.xl *
    icon.imageSizeMultiplier;

  return (
    <View
      style={{
        minWidth: containerMinWidth,

        alignItems:
          icon.alignCenter,

        justifyContent:
          icon.justifyCenter,
      }}
    >
      <Image
        source={image}
        resizeMode={icon.resizeMode}
        style={{
          width: imageSize,
          height: imageSize,
        }}
      />
    </View>
  );
}