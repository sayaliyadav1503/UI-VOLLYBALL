import React from "react";
import { Text } from "react-native";

import MatchCard from "./MatchCard";
import { useTheme } from "@/theme/themeContext";

type Props = {
  player: {
    name: string;
    team: string;
    avg: string;
    hr: number;
    rbi: number;
    obp: string;
  };
};

export default function CurrentBatterCard({
  player,
}: Props) {
  const theme = useTheme();

  return (
    <MatchCard>
      <Text
        style={{
          color: theme.colors.accent,
          fontSize: theme.typography.small,
          fontWeight: theme.typography.weightMedium,
          marginBottom: theme.spacing.sm,
          fontFamily: theme.typography.fontFamily,
        }}
      >
        CURRENT BATTER
      </Text>

      <Text
        style={{
          color: theme.colors.textPrimary,
          fontSize: theme.typography.body,
          fontWeight: theme.typography.weightBold,
          fontFamily: theme.typography.fontFamily,
        }}
      >
        {player.name}
      </Text>
    </MatchCard>
  );
}