import React from "react";
import {
  View,
  useWindowDimensions,
} from "react-native";

import Button from "@/components/ui/Button";
import { useTheme } from "@/theme/themeContext";

type Props = {
  onStrike: () => void;
  onBall: () => void;
  onFoul: () => void;
  onHit: () => void;
  onOut: () => void;
  onTeamALineup: () => void;
  onTeamBLineup: () => void;
};

export default function MatchActionPanel({
  onStrike,
  onBall,
  onFoul,
  onHit,
  onOut,
  onTeamALineup,
  onTeamBLineup,
}: Props) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const actions = theme.colors.matchActions;
  const layout = theme.layout;

  const buttonWidth =
    width * layout.actionButtonWidthRatio;

  const actionButtons = [
    {
      title: "TEAM A LINEUP",
      onPress: onTeamALineup,
      icon: "people",
      backgroundColor: theme.colors.primary,
      textColor: theme.colors.secondary,
    },
    {
      title: "TEAM B LINEUP",
      onPress: onTeamBLineup,
      icon: "people",
      backgroundColor: theme.colors.primary,
      textColor: theme.colors.secondary,
    },
    {
      title: "STRIKE",
      onPress: onStrike,
      icon: "baseball",
      backgroundColor: actions.strike.background,
      textColor: actions.strike.text,
    },
    {
      title: "BALL",
      onPress: onBall,
      icon: "radio-button-on",
      backgroundColor: actions.ball.background,
      textColor: actions.ball.text,
    },
    {
      title: "FOUL",
      onPress: onFoul,
      icon: "warning",
      backgroundColor: actions.foul.background,
      textColor: actions.foul.text,
    },
    {
      title: "HIT",
      onPress: onHit,
      icon: "flash",
      backgroundColor: actions.hit.background,
      textColor: actions.hit.text,
    },
    {
      title: "OUT",
      onPress: onOut,
      icon: "flash",
      backgroundColor: actions.out.background,
      textColor: actions.out.text,
      borderColor: actions.out.border,
    },
  ];

  return (
    <View
      style={{
        gap: theme.spacing.sm,
        alignItems: layout.alignCenter,
      }}
    >
      {actionButtons.map((item) => (
        <View
          key={item.title}
          style={{
            width: buttonWidth,
          }}
        >
          <Button {...item} />
        </View>
      ))}
    </View>
  );
}