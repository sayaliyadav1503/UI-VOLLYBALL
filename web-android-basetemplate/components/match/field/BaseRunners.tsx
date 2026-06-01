import React from "react";

import { useTheme } from "@/theme/themeContext";

import BaseRunnerMarker from "./BaseRunnerMarker";
import { FieldRunner } from "./BaseballFieldTypes";

type Props = {
  colors: any;
  themeColors: any;

  runnerOnFirst: FieldRunner;
  runnerOnSecond: FieldRunner;
  runnerOnThird: FieldRunner;

  onMoveRunnerFromFirst?: () => void;
  onMoveRunnerFromSecond?: () => void;
  onMoveRunnerFromThird?: () => void;
};

function getRunnerColor(
  batterNumber: number,
  themeColors: any,
  cycle: {
    modulo: number;
    first: number;
    second: number;
  }
)
 {
  if (batterNumber % cycle.modulo === cycle.first) {
    return themeColors.success;
  }

  if (batterNumber % cycle.modulo === cycle.second) {
    return themeColors.primary;
  }

  return themeColors.error;
}

export default function BaseRunners({
  colors,
  themeColors,
  runnerOnFirst,
  runnerOnSecond,
  runnerOnThird,
  onMoveRunnerFromFirst,
  onMoveRunnerFromSecond,
  onMoveRunnerFromThird,
}: Props) {
  const theme = useTheme();

  const diamond = theme.layout.baseballDiamond;
  const bases = diamond.runnerBases;

  const width = diamond.viewBoxWidth;
  const height = diamond.viewBoxHeight;

  const toX = (ratio: number) => ratio * width;
  const toY = (ratio: number) => ratio * height;

  const runners = [
    {
      runner: runnerOnFirst,
      base: bases.first,
      onPress: onMoveRunnerFromFirst,
    },
    {
      runner: runnerOnSecond,
      base: bases.second,
      onPress: onMoveRunnerFromSecond,
    },
    {
      runner: runnerOnThird,
      base: bases.third,
      onPress: onMoveRunnerFromThird,
    },
  ];

  return (
    <>
      {runners.map((item, index) => {
        if (!item.runner) return null;

        return (
          <BaseRunnerMarker
            key={item.runner.id || index}
            x={toX(item.base.x)}
            y={toY(item.base.y)}
            label={item.runner.label}
            fill={getRunnerColor(
              item.runner.batterNumber,
              themeColors,
              diamond.runnerColorCycle
            )}
            colors={colors}
            onPress={item.onPress}
          />
        );
      })}
    </>
  );
}