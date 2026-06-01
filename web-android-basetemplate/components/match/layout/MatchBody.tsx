import React from "react";
import { View, useWindowDimensions } from "react-native";

import { useTheme } from "@/theme/themeContext";

type Props = {
  leftContent?: React.ReactNode;
  centerContent?: React.ReactNode;
  rightContent?: React.ReactNode;
};

export default function MatchBody({
  leftContent,
  centerContent,
  rightContent,
}: Props) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const body = theme.layout.matchBody;

  const panelWidth =
    width >= body.fullscreenBreakpoint
      ? width * body.fullscreenPanelWidthRatio
      : width * body.normalPanelWidthRatio;

  return (
    <View
      style={{
        flex: body.fullFlex,
        flexDirection: body.directionRow,
        backgroundColor: theme.colors.background,
        overflow: body.overflowVisible,
      }}
    >
      <View
        style={{
          width: panelWidth,
          height: body.fullHeight,
          backgroundColor: theme.colors.matchScreen.sidePanel,
          zIndex: body.leftZIndex,
          overflow: body.overflowVisible,
        }}
      >
        {leftContent}
      </View>

      <View
        style={{
          flex: body.fullFlex,
          height: body.fullHeight,
          backgroundColor: theme.colors.matchScreen.field.background,
          alignItems: body.alignCenter,
          justifyContent: body.justifyFlexStart,
          overflow: body.overflowHidden,
          zIndex: body.centerZIndex,
        }}
      >
        {centerContent}
      </View>

      <View
        style={{
          width: panelWidth,
          height: body.fullHeight,
          backgroundColor: theme.colors.matchScreen.sidePanel,
          zIndex: body.rightZIndex,
        }}
      >
        {rightContent}
      </View>
    </View>
  );
}