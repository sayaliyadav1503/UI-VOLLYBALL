import React from "react";
import { Image, Text, View, useWindowDimensions } from "react-native";

import { useTheme } from "@/theme/themeContext";

import InningScoreBoard from "./InningScoreBoard";
import MatchHeaderActions from "./MatchHeaderActions";

const batterIcon = require("@/assets/images/batter-icon.png");
const throwerIcon = require("@/assets/images/glove-icon.png");

type InningScore = {
  inning: number;
  teamA: number;
  teamB: number;
};

type Props = {
  teamAScore: number;
  teamBScore: number;
  inning: number;
  inningHalf: "TOP" | "BOTTOM";
  balls: number;
  strikes: number;
  outs: number;
  teamAName: string;
  teamBName: string;
  inningScores: InningScore[];
  onEndInning: () => void;
  onEndMatch: () => void;
};

export default function MatchHeader({
  teamAScore,
  teamBScore,
  inning,
  inningHalf,
  balls,
  strikes,
  outs,
  teamAName,
  teamBName,
  inningScores,
  onEndInning,
  onEndMatch,
}: Props) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const header = theme.layout.header;

  const size = (ratio: number) => width * ratio;

  return (
    <View
      style={{
        backgroundColor: theme.colors.matchScreen.headerColor,
      }}
    >
      <View
        style={{
          minHeight: size(header.topRowMinHeightRatio),
          borderBottomWidth: header.borderBottomWidth,
          borderBottomColor: theme.colors.border,
          flexDirection: header.directionRow,
          alignItems: header.alignCenter,
          justifyContent: header.justifySpaceBetween,
          paddingHorizontal: theme.spacing.lg,
        }}
      >
        <InningScoreBoard
          scores={inningScores}
          teamATotal={teamAScore}
          teamBTotal={teamBScore}
        />

        <HeaderIcon source={batterIcon} />

        <TeamBlock
          name={teamAName}
          label="AWAY"
          nameColor={theme.colors.secondary}
          labelColor={theme.colors.textSecondary}
        />

        <HeaderScore value={teamAScore} color={theme.colors.success} />

        <Divider />

        <View
          style={{
            alignItems: header.alignCenter,
            minWidth: size(header.inningBoxMinWidthRatio),
          }}
        >
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: size(header.smallLabelFontRatio),
              fontFamily: theme.typography.fontFamily,
              fontWeight: theme.typography.weightExtraBold,
            }}
          >
            INNING
          </Text>

          <Text
            style={{
              color: theme.colors.secondary,
              fontSize: size(header.inningNumberFontRatio),
              fontFamily: theme.typography.fontFamily,
              fontWeight: theme.typography.weightBlack,
            }}
          >
            {inning}
          </Text>

          <Text
            style={{
              color: theme.colors.success,
              fontSize: size(header.inningHalfFontRatio),
              fontFamily: theme.typography.fontFamily,
              fontWeight: theme.typography.weightBlack,
            }}
          >
            ▼ {inningHalf}
          </Text>
        </View>

        <Divider />

        <HeaderScore value={teamBScore} color={theme.colors.primary} />

        <TeamBlock
          name={teamBName}
          label="HOME"
          nameColor={theme.colors.secondary}
          labelColor={theme.colors.textSecondary}
        />

        <HeaderIcon source={throwerIcon} />

        <MatchHeaderActions
          onEndInning={onEndInning}
          onEndMatch={onEndMatch}
        />
      </View>

      <View
        style={{
          height: size(header.countRowHeightRatio),
          flexDirection: header.directionRow,
          alignItems: header.alignCenter,
          justifyContent: header.justifySpaceAround,
        }}
      >
        <Count
          label="BALLS"
          value={balls}
          max={4}
          color={theme.colors.success}
        />

        <SmallDivider />

        <Count
          label="STRIKES"
          value={strikes}
          max={3}
          color={theme.colors.matchActions.foul.background}
        />

        <SmallDivider />

        <Count label="OUTS" value={outs} max={3} color={theme.colors.error} />
      </View>
    </View>
  );

  function HeaderIcon({ source }: { source: any }) {
    return (
      <View
        style={{
          width: size(header.iconBoxWidthRatio),
          alignItems: header.alignCenter,
          justifyContent: header.alignCenter,
        }}
      >
        <Image
          source={source}
          resizeMode={header.resizeContain}
          style={{
            width: size(header.iconImageSizeRatio),
            height: size(header.iconImageSizeRatio),
          }}
        />
      </View>
    );
  }

  function TeamBlock({
    name,
    label,
    nameColor,
    labelColor,
  }: {
    name: string;
    label: string;
    nameColor: string;
    labelColor: string;
  }) {
    return (
      <View
        style={{
          alignItems: header.alignCenter,
          minWidth: size(header.teamBoxMinWidthRatio),
        }}
      >
        <Text
          style={{
            color: nameColor,
            fontFamily: theme.typography.fontFamily,
            fontSize: size(header.teamNameFontRatio),
            fontWeight: theme.typography.weightBold,
            marginBottom: size(header.teamNameMarginBottomRatio),
          }}
        >
          {name}
        </Text>

        <Text
          style={{
            color: labelColor,
            fontFamily: theme.typography.fontFamily,
            fontSize: size(header.teamTitleFontRatio),
            fontWeight: theme.typography.weightBlack,
          }}
        >
          {label}
        </Text>
      </View>
    );
  }

  function HeaderScore({ value, color }: { value: number; color: string }) {
    return (
      <Text
        style={{
          color,
          fontFamily: theme.typography.fontFamily,
          fontSize: size(header.scoreFontRatio),
          fontWeight: theme.typography.weightBlack,
          minWidth: size(header.scoreMinWidthRatio),
          textAlign: header.alignCenter,
        }}
      >
        {value}
      </Text>
    );
  }

  function Divider() {
    return (
      <View
        style={{
          width: header.dividerWidth,
          height: size(header.dividerHeightRatio),
          backgroundColor: theme.colors.border,
        }}
      />
    );
  }

  function SmallDivider() {
    return (
      <View
        style={{
          width: header.smallDividerWidth,
          height: size(header.smallDividerHeightRatio),
          backgroundColor: theme.colors.border,
        }}
      />
    );
  }
}

function Count({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const header = theme.layout.header;

  const size = (ratio: number) => width * ratio;

  return (
    <View
      style={{
        flexDirection: header.directionRow,
        alignItems: header.alignCenter,
        gap: size(header.countGapRatio),
      }}
    >
      <Text
        style={{
          color: theme.colors.textSecondary,
          fontFamily: theme.typography.fontFamily,
          fontSize: size(header.smallLabelFontRatio),
          fontWeight: theme.typography.weightExtraBold,
        }}
      >
        {label}
      </Text>

      <View
        style={{
          flexDirection: header.directionRow,
          gap: size(header.dotsGapRatio),
        }}
      >
        {Array.from({ length: max }).map((_, index) => (
          <View
            key={index}
            style={{
              width: size(header.dotSizeRatio),
              height: size(header.dotSizeRatio),
              borderRadius: size(header.dotBorderRadiusRatio),
              borderWidth: size(header.dotBorderWidthRatio),
              borderColor: color,
              backgroundColor:
                index < value ? color : header.transparentColor,
            }}
          />
        ))}
      </View>
    </View>
  );
}