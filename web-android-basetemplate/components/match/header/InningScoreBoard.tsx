import React from "react";
import { ScrollView, Text, View, useWindowDimensions } from "react-native";

import { useTheme } from "@/theme/themeContext";

type InningScore = {
  inning: number;
  teamA: number;
  teamB: number;
};

type Props = {
  scores: InningScore[];
  teamATotal: number;
  teamBTotal: number;
};

export default function InningScoreBoard({
  scores,
  teamATotal,
  teamBTotal,
}: Props) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const board = theme.layout.scoreboard;

  const titleLetterSpacing = width * board.titleLetterSpacingRatio;
  const titleMarginBottom = width * board.titleMarginBottomRatio;

  const rowMinHeight = width * board.rowMinHeightRatio;

  const labelCellWidth = width * board.labelCellWidthRatio;
  const labelCellPadding = width * board.labelCellPaddingRatio;

  const cellWidth = width * board.cellWidthRatio;
  const totalCellWidth = width * board.totalCellWidthRatio;

  const tableWidth =
    labelCellWidth + scores.length * cellWidth + totalCellWidth;

  return (
    <View
      style={{
        width: tableWidth,
      }}
    >
      <Text
        style={{
          color: theme.colors.textSecondary,
          fontSize: theme.typography.small,
          fontFamily: theme.typography.fontFamily,
          fontWeight: theme.typography.weightBlack,
          letterSpacing: titleLetterSpacing,
          marginBottom: titleMarginBottom,
        }}
      >
        SCOREBOARD
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View
          style={{
            width: tableWidth,
            borderColor: theme.colors.primary,
            borderRadius: theme.radius.sm,
            borderWidth: board.tableBorderWidth,
            overflow: board.tableOverflow,
          }}
        >
          <View
            style={{
              minHeight: rowMinHeight,
              flexDirection: board.rowDirection,
              alignItems: board.rowAlignCenter,
              borderBottomWidth: board.rowBorderBottomWidth,
              borderBottomColor: theme.colors.border,
            }}
          >
            <Text
              style={{
                width: labelCellWidth,
                paddingHorizontal: labelCellPadding,
                color: theme.colors.textSecondary,
                fontSize: theme.typography.small,
                fontFamily: theme.typography.fontFamily,
                fontWeight: theme.typography.weightBlack,
              }}
            >
              Quarter
            </Text>

            {scores.map((item) => (
              <Text
                key={`in-${item.inning}`}
                style={{
                  width: cellWidth,
                  textAlign: board.textAlignCenter,
                  color: theme.colors.secondary,
                  fontSize: theme.typography.small,
                  fontFamily: theme.typography.fontFamily,
                  fontWeight: theme.typography.weightBlack,
                }}
              >
                {item.inning}
              </Text>
            ))}

            <Text
              style={{
                width: totalCellWidth,
                textAlign: board.textAlignCenter,
                color: theme.colors.secondary,
                fontSize: theme.typography.small,
                fontFamily: theme.typography.fontFamily,
                fontWeight: theme.typography.weightBlack,
              }}
            >
              total
            </Text>
          </View>

          <ScoreRow
            label="Team A"
            labelColor={theme.colors.success}
            values={scores.map((item) => item.teamA)}
            total={teamATotal}
            rowMinHeight={rowMinHeight}
            labelCellWidth={labelCellWidth}
            labelCellPadding={labelCellPadding}
            cellWidth={cellWidth}
            totalCellWidth={totalCellWidth}
          />

          <ScoreRow
            label="Team B"
            labelColor={theme.colors.primary}
            values={scores.map((item) => item.teamB)}
            total={teamBTotal}
            rowMinHeight={rowMinHeight}
            labelCellWidth={labelCellWidth}
            labelCellPadding={labelCellPadding}
            cellWidth={cellWidth}
            totalCellWidth={totalCellWidth}
          />
        </View>
      </ScrollView>
    </View>
  );
}

function ScoreRow({
  label,
  labelColor,
  values,
  total,
  rowMinHeight,
  labelCellWidth,
  labelCellPadding,
  cellWidth,
  totalCellWidth,
}: {
  label: string;
  labelColor: string;
  values: number[];
  total: number;
  rowMinHeight: number;
  labelCellWidth: number;
  labelCellPadding: number;
  cellWidth: number;
  totalCellWidth: number;
}) {
  const theme = useTheme();
  const board = theme.layout.scoreboard;

  return (
    <View
      style={{
        minHeight: rowMinHeight,
        flexDirection: board.rowDirection,
        alignItems: board.rowAlignCenter,
      }}
    >
      <Text
        style={{
          width: labelCellWidth,
          paddingHorizontal: labelCellPadding,
          color: labelColor,
          fontSize: theme.typography.small,
          fontFamily: theme.typography.fontFamily,
          fontWeight: theme.typography.weightBlack,
        }}
      >
        {label}
      </Text>

      {values.map((value, index) => (
        <Text
          key={`${label}-${index}`}
          style={{
            width: cellWidth,
            textAlign: board.textAlignCenter,
            color: theme.colors.secondary,
            fontSize: theme.typography.small,
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weightBlack,
          }}
        >
          {value}
        </Text>
      ))}

      <Text
        style={{
          width: totalCellWidth,
          textAlign: board.textAlignCenter,
          color: theme.colors.secondary,
          fontSize: theme.typography.small,
          fontFamily: theme.typography.fontFamily,
          fontWeight: theme.typography.weightBlack,
        }}
      >
        {total}
      </Text>
    </View>
  );
}