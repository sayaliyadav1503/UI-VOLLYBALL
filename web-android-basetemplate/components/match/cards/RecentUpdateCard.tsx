import React from "react";
import {
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { useTheme } from "@/theme/themeContext";
import { MatchActivity } from "@/components/match/types/matchActivity";

type Props = {
  activities: MatchActivity[];
};

export default function RecentUpdateCard({ activities }: Props) {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();

  const panel = theme.layout.slidePanel;

  const cardWidth = width * panel.recentCardWidthRatio;
  const cardMaxHeight = height * panel.recentCardMaxHeightRatio;
  const scrollMaxHeight = height * panel.recentScrollMaxHeightRatio;

  const recentFirst = activities.slice().reverse();

  const grouped = recentFirst.reduce((acc: any, item) => {
    const inningKey = `Inning ${item.inning}`;
    const teamKey = item.team;
    const batterKey = item.batterName;

    if (!acc[inningKey]) {
      acc[inningKey] = {
        order: item.id,
        teams: {},
      };
    }

    if (!acc[inningKey].teams[teamKey]) {
      acc[inningKey].teams[teamKey] = {
        order: item.id,
        batters: {},
      };
    }

    if (!acc[inningKey].teams[teamKey].batters[batterKey]) {
      acc[inningKey].teams[teamKey].batters[batterKey] = {
        order: item.id,
        items: [],
      };
    }

    acc[inningKey].teams[teamKey].batters[batterKey].items.push(item);

    return acc;
  }, {});

  return (
    <View
      style={{
        width: cardWidth,
        maxHeight: cardMaxHeight,
        overflow: panel.recentCardOverflow,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: theme.spacing.md,
      }}
    >
      <Text
        style={{
          color: theme.colors.primary,
          fontSize: theme.typography.body,
          fontFamily: theme.typography.fontFamily,
          fontWeight: theme.typography.weightBlack,
          marginBottom: theme.spacing.md,
        }}
      >
        RECENT UPDATE
      </Text>

      <ScrollView
        style={{
          maxHeight: scrollMaxHeight,
        }}
        contentContainerStyle={{
          paddingBottom: theme.spacing.md,
        }}
        showsVerticalScrollIndicator
      >
        {activities.length === 0 ? (
          <Text
            style={{
              color: theme.colors.textPrimary,
              fontSize: theme.typography.body,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            No recent plays yet.
          </Text>
        ) : (
          Object.keys(grouped).map((inningKey) => {
            const inningGroup = grouped[inningKey];

            return (
              <View key={inningKey}>
                <Text
                  style={{
                    color: theme.colors.textPrimary,
                    fontSize: theme.typography.body,
                    fontFamily: theme.typography.fontFamily,
                    fontWeight: theme.typography.weightBlack,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  {inningKey}
                </Text>

                {Object.keys(inningGroup.teams).map((teamKey) => {
                  const teamGroup = inningGroup.teams[teamKey];

                  return (
                    <View
                      key={teamKey}
                      style={{
                        marginBottom: theme.spacing.md,
                      }}
                    >
                      <Text
                        style={{
                          color:
                            teamKey === "AWAY"
                              ? theme.colors.success
                              : theme.colors.primary,
                          fontSize: theme.typography.small,
                          fontFamily: theme.typography.fontFamily,
                          fontWeight: theme.typography.weightBlack,
                          marginBottom: theme.spacing.sm,
                        }}
                      >
                        {teamKey}
                      </Text>

                      {Object.keys(teamGroup.batters).map((batterKey) => {
                        const batterGroup = teamGroup.batters[batterKey];

                        return (
                          <View
                            key={batterKey}
                            style={{
                              borderBottomWidth:
                                panel.recentBorderBottomWidth,
                              borderBottomColor: theme.colors.border,
                              paddingBottom: theme.spacing.sm,
                              marginBottom: theme.spacing.sm,
                            }}
                          >
                            <Text
                              style={{
                                color: theme.colors.primary,
                                fontSize: theme.typography.small,
                                fontFamily: theme.typography.fontFamily,
                                fontWeight: theme.typography.weightExtraBold,
                                marginBottom: theme.spacing.xs,
                              }}
                            >
                              {batterKey}
                            </Text>

                            {batterGroup.items.map((item: MatchActivity) => (
                              <Text
                                key={item.id}
                                style={{
                                  color: theme.colors.textSecondary,
                                  fontSize: theme.typography.small,
                                  fontFamily: theme.typography.fontFamily,
                                  marginBottom: theme.spacing.xs,
                                }}
                              >
                                • {item.action}
                              </Text>
                            ))}
                          </View>
                        );
                      })}
                    </View>
                  );
                })}
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}