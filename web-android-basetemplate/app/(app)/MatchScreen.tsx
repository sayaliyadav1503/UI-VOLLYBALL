import React, { useState } from "react";
import { View } from "react-native";

import RecentUpdateCard from "@/components/match/cards/RecentUpdateCard";
import MatchActionPanel from "@/components/match/controls/MatchActionPanel";
import MatchField from "@/components/match/field/MatchField";
import MatchHeader from "@/components/match/header/MatchHeader";
import MatchBody from "@/components/match/layout/MatchBody";
import MatchSidePanel from "@/components/match/side-panel/MatchSidePanel";

import HitSlidePanel from "@/components/match/cards/HitSlidePanel";
import LineupSlidePanel from "@/components/match/cards/LineupSlidePanel";
import OutSlidePanel from "@/components/match/cards/OutSlidePanel";
import SlideFromButtonsPanel from "@/components/match/side-panel/SlideFromButtonsPanel";

import { LeftPanelMode } from "@/components/match/types/LeftPanelMode";
import useMatch from "@/hooks/useMatchScreen";
import { useTheme } from "@/theme/themeContext";

export default function MatchScreen() {
  const match = useMatch();
  const theme = useTheme();

  const [leftMode, setLeftMode] = useState<LeftPanelMode>("NONE");

  const closeSlidePanel = () => {
    setLeftMode("NONE");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
      }}
    >
      <MatchHeader
        teamAScore={match.teamAScore}
        teamBScore={match.teamBScore}
        inning={match.inning}
        inningHalf={match.inningHalf}
        balls={match.balls}
        strikes={match.strikes}
        outs={match.outs}
        teamAName={match.teamAName}
        teamBName={match.teamBName}
        inningScores={match.inningScores}
        onEndInning={match.startNewInning}
        onEndMatch={match.resetMatch}
      />

      <MatchBody
        leftContent={
          <MatchSidePanel>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                gap: theme.layout.slideGap,
              }}
            >
              <View
                style={{
                width: theme.layout.actionPanelWidth,
                }}
              >
                <MatchActionPanel
                  onStrike={match.handleStrike}
                  onBall={match.handleBall}
                  onFoul={match.handleFoul}
                  onHit={() => setLeftMode("HIT")}
                  onOut={() => setLeftMode("OUT")}
                  onTeamALineup={() => setLeftMode("TEAM_A_LINEUP")}
                  onTeamBLineup={() => setLeftMode("TEAM_B_LINEUP")}
                />
              </View>

              <SlideFromButtonsPanel visible={leftMode === "HIT"}>
                <HitSlidePanel
                  onSelect={(hitType) => {
                    match.handleHit(hitType);
                    closeSlidePanel();
                  }}
                  onCancel={closeSlidePanel}
                />
              </SlideFromButtonsPanel>

              <SlideFromButtonsPanel visible={leftMode === "OUT"}>
                <OutSlidePanel
                  onSelect={(detail) => {
                    match.handleOut(detail);
                    closeSlidePanel();
                  }}
                  onCancel={closeSlidePanel}
                />
              </SlideFromButtonsPanel>

              <SlideFromButtonsPanel visible={leftMode === "TEAM_A_LINEUP"}>
                <LineupSlidePanel
                  title={match.teamAName}
                  players={match.teamALineup}
                  currentBatterIndex={match.teamACurrentBatterIndex}
                  onCancel={closeSlidePanel}
                />
              </SlideFromButtonsPanel>

              <SlideFromButtonsPanel visible={leftMode === "TEAM_B_LINEUP"}>
                <LineupSlidePanel
                  title={match.teamBName}
                  players={match.teamBLineup}
                  currentBatterIndex={match.teamBCurrentBatterIndex}
                  onCancel={closeSlidePanel}
                />
              </SlideFromButtonsPanel>
            </View>
          </MatchSidePanel>
        }
        centerContent={
          <MatchField
            runnerOnFirst={match.runnerOnFirst}
            runnerOnSecond={match.runnerOnSecond}
            runnerOnThird={match.runnerOnThird}
            onMoveRunnerFromFirst={match.moveRunnerFromFirst}
            onMoveRunnerFromSecond={match.moveRunnerFromSecond}
            onMoveRunnerFromThird={match.moveRunnerFromThird}
          />
        }
        rightContent={
          <MatchSidePanel>
            <RecentUpdateCard activities={match.activities} />
          </MatchSidePanel>
        }
      />
    </View>
  );
}