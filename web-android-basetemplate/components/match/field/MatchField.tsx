import { View, useWindowDimensions } from "react-native";

import { useTheme } from "@/theme/themeContext";

import BaseballDiamond from "./BaseballDiamond";
import { FieldRunner } from "./BaseballFieldTypes";

type Props = {
  runnerOnFirst: FieldRunner;
  runnerOnSecond: FieldRunner;
  runnerOnThird: FieldRunner;

  onMoveRunnerFromFirst?: () => void;
  onMoveRunnerFromSecond?: () => void;
  onMoveRunnerFromThird?: () => void;
};

export default function MatchField({
  runnerOnFirst,
  runnerOnSecond,
  runnerOnThird,
  onMoveRunnerFromFirst,
  onMoveRunnerFromSecond,
  onMoveRunnerFromThird,
}: Props) {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();

  const fieldColors = theme.colors.matchScreen.field;
  const fieldLayout = theme.layout.field;

  const sidePanelsWidth =
    width >= fieldLayout.fullscreenBreakpoint
      ? width * fieldLayout.fullscreenSidePanelRatio
      : width * fieldLayout.normalSidePanelRatio;

  const fieldWidth = width - sidePanelsWidth;
  const fieldHeight = height * fieldLayout.heightRatio;

  return (
    <View
      style={{
        width: fieldWidth,
        height: fieldHeight,
        backgroundColor: fieldColors.background,
        borderRadius: theme.radius.sm,
        overflow: fieldLayout.overflowHidden,
      }}
    >
      <BaseballDiamond
        colors={fieldColors}
        themeColors={theme.colors}
        runnerOnFirst={runnerOnFirst}
        runnerOnSecond={runnerOnSecond}
        runnerOnThird={runnerOnThird}
        onMoveRunnerFromFirst={onMoveRunnerFromFirst}
        onMoveRunnerFromSecond={onMoveRunnerFromSecond}
        onMoveRunnerFromThird={onMoveRunnerFromThird}
      />
    </View>
  );
}