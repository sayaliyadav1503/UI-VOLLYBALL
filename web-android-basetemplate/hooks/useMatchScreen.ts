import { useState } from "react";

import {
  InningHalf,
  MatchActivity,
  MatchTeam,
} from "@/components/match/types/matchActivity";

import { OutDetail } from "@/components/match/types/outOptions";

export type HitType = "SINGLE" | "DOUBLE" | "TRIPLE" | "HOME_RUN";

export type BaseRunner = {
  id: string;
  label: string;
  batterNumber: number;
  team: MatchTeam;
};

type InningScore = {
  inning: number;
  teamA: number;
  teamB: number;
};

type LineupPlayer = {
  id: string;
  name: string;
  number: number;
};

export default function useMatch() {
  const [teamAScore, setTeamAScore] = useState(0);
  const [teamBScore, setTeamBScore] = useState(0);

  const [teamAName] = useState("Team A");
  const [teamBName] = useState("Team B");

  const [inning, setInning] = useState(1);
  const [inningHalf, setInningHalf] = useState<InningHalf>("TOP");

  const [balls, setBalls] = useState(0);
  const [strikes, setStrikes] = useState(0);
  const [outs, setOuts] = useState(0);

  const [awayBatterNumber, setAwayBatterNumber] = useState(1);
  const [homeBatterNumber, setHomeBatterNumber] = useState(1);

  const [runnerOnFirst, setRunnerOnFirst] = useState<BaseRunner | null>(null);
  const [runnerOnSecond, setRunnerOnSecond] = useState<BaseRunner | null>(null);
  const [runnerOnThird, setRunnerOnThird] = useState<BaseRunner | null>(null);

  const [activities, setActivities] = useState<MatchActivity[]>([]);

  const [inningScores, setInningScores] = useState<InningScore[]>([
    { inning: 1, teamA: 0, teamB: 0 },
  ]);

  const [teamALineup] = useState<LineupPlayer[]>([
    { id: "A1", name: "Player A1", number: 1 },
    { id: "A2", name: "Player A2", number: 2 },
    { id: "A3", name: "Player A3", number: 3 },
    { id: "A4", name: "Player A4", number: 4 },
    { id: "A5", name: "Player A5", number: 5 },
    { id: "A6", name: "Player A6", number: 6 },
    { id: "A7", name: "Player A7", number: 7 },
    { id: "A8", name: "Player A8", number: 8 },
    { id: "A9", name: "Player A9", number: 9 },
  ]);

  const [teamBLineup] = useState<LineupPlayer[]>([
    { id: "B1", name: "Player B1", number: 1 },
    { id: "B2", name: "Player B2", number: 2 },
    { id: "B3", name: "Player B3", number: 3 },
    { id: "B4", name: "Player B4", number: 4 },
    { id: "B5", name: "Player B5", number: 5 },
    { id: "B6", name: "Player B6", number: 6 },
    { id: "B7", name: "Player B7", number: 7 },
    { id: "B8", name: "Player B8", number: 8 },
    { id: "B9", name: "Player B9", number: 9 },
  ]);

  const currentTeam: MatchTeam = inningHalf === "TOP" ? "AWAY" : "HOME";

  const currentBatterNumber =
    inningHalf === "TOP" ? awayBatterNumber : homeBatterNumber;

  const currentTeamLineup = inningHalf === "TOP" ? teamALineup : teamBLineup;

  const currentBatterIndex =
    inningHalf === "TOP"
      ? (awayBatterNumber - 1) % teamALineup.length
      : (homeBatterNumber - 1) % teamBLineup.length;

  const currentBatterPlayer = currentTeamLineup[currentBatterIndex];

  const currentBatter =
    currentBatterPlayer?.name || `Batter ${currentBatterNumber}`;

  const makeRunner = (): BaseRunner => ({
    id: `${currentTeam}-${currentBatterNumber}-${Date.now()}`,
    label: `B${currentBatterNumber}`,
    batterNumber: currentBatterNumber,
    team: currentTeam,
  });

  const addActivity = (action: string) => {
    setActivities((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        inning,
        inningHalf,
        team: currentTeam,
        batterNumber: currentBatterNumber,
        batterName: currentBatter,
        action,
        time: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const nextBatter = () => {
    if (inningHalf === "TOP") {
      setAwayBatterNumber((prev) => prev + 1);
    } else {
      setHomeBatterNumber((prev) => prev + 1);
    }
  };

  const resetCount = () => {
    setBalls(0);
    setStrikes(0);
  };

  const clearBases = () => {
    setRunnerOnFirst(null);
    setRunnerOnSecond(null);
    setRunnerOnThird(null);
  };

  const addRunToCurrentTeam = (runs: number) => {
    if (runs <= 0) return;

    if (inningHalf === "TOP") {
      setTeamAScore((prev) => prev + runs);

      setInningScores((prev) =>
        prev.map((item) =>
          item.inning === inning
            ? { ...item, teamA: item.teamA + runs }
            : item
        )
      );
    } else {
      setTeamBScore((prev) => prev + runs);

      setInningScores((prev) =>
        prev.map((item) =>
          item.inning === inning
            ? { ...item, teamB: item.teamB + runs }
            : item
        )
      );
    }

    addActivity(`${runs} run scored`);
  };

  const handleHit = (hitType: HitType) => {
    resetCount();

    const batter = makeRunner();

    if (hitType === "SINGLE") {
      addActivity(`${batter.label} hit Single`);

      if (runnerOnThird) {
        addRunToCurrentTeam(1);
      }

      setRunnerOnThird(runnerOnSecond);
      setRunnerOnSecond(runnerOnFirst);
      setRunnerOnFirst(batter);

      nextBatter();
    }

    if (hitType === "DOUBLE") {
      addActivity(`${batter.label} hit Double`);

      let runs = 0;

      if (runnerOnThird) runs += 1;
      if (runnerOnSecond) runs += 1;

      addRunToCurrentTeam(runs);

      setRunnerOnThird(runnerOnFirst);
      setRunnerOnSecond(batter);
      setRunnerOnFirst(null);

      nextBatter();
    }

    if (hitType === "TRIPLE") {
      addActivity(`${batter.label} hit Triple`);

      let runs = 0;

      if (runnerOnFirst) runs += 1;
      if (runnerOnSecond) runs += 1;
      if (runnerOnThird) runs += 1;

      addRunToCurrentTeam(runs);

      setRunnerOnThird(batter);
      setRunnerOnSecond(null);
      setRunnerOnFirst(null);

      nextBatter();
    }

    if (hitType === "HOME_RUN") {
      let runs = 1;

      if (runnerOnFirst) runs += 1;
      if (runnerOnSecond) runs += 1;
      if (runnerOnThird) runs += 1;

      addActivity(`${batter.label} Home Run`);
      addRunToCurrentTeam(runs);
      clearBases();

      nextBatter();
    }
  };

  const handleStrike = () => {
    addActivity("Strike");

    setStrikes((prev) => {
      if (prev >= 2) {
        handleOut();
        return 0;
      }

      return prev + 1;
    });
  };

  const handleBall = () => {
    addActivity("Ball");

    setBalls((prev) => {
      if (prev >= 3) {
        const batter = makeRunner();

        if (runnerOnThird && runnerOnSecond && runnerOnFirst) {
          addRunToCurrentTeam(1);
        }

        setRunnerOnThird(runnerOnSecond);
        setRunnerOnSecond(runnerOnFirst);
        setRunnerOnFirst(batter);

        resetCount();
        nextBatter();

        return 0;
      }

      return prev + 1;
    });
  };

  const handleFoul = () => {
    addActivity("Foul");

    setStrikes((prev) => {
      if (prev >= 2) return prev;
      return prev + 1;
    });
  };

  const endHalfInning = () => {
    addActivity("End inning");

    resetCount();
    setOuts(0);
    clearBases();

    if (inningHalf === "TOP") {
      setInningHalf("BOTTOM");
      return;
    }

    const nextInning = inning + 1;

    setInning(nextInning);
    setInningHalf("TOP");

    setInningScores((prev) => [
      ...prev,
      { inning: nextInning, teamA: 0, teamB: 0 },
    ]);
  };

  const clearRunnerByBase = (runnerBase?: "FIRST" | "SECOND" | "THIRD") => {
    if (runnerBase === "FIRST") {
      setRunnerOnFirst(null);
    }

    if (runnerBase === "SECOND") {
      setRunnerOnSecond(null);
    }

    if (runnerBase === "THIRD") {
      setRunnerOnThird(null);
    }
  };

  const handleOut = (detail?: OutDetail) => {
    addActivity(detail ? detail.description : "Out");

    if (detail?.type === "CAUGHT_STEALING") {
      clearRunnerByBase(detail.runnerBase);
    }

    setOuts((prev) => {
      resetCount();

      if (prev >= 2) {
        endHalfInning();
        return 0;
      }

      if (detail?.type !== "CAUGHT_STEALING") {
        nextBatter();
      }

      return prev + 1;
    });
  };

  const moveRunnerFromFirst = () => {
    if (!runnerOnFirst) return;
    if (runnerOnSecond) return;

    addActivity(`${runnerOnFirst.label} advanced from 1st to 2nd`);

    setRunnerOnSecond(runnerOnFirst);
    setRunnerOnFirst(null);
  };

  const moveRunnerFromSecond = () => {
    if (!runnerOnSecond) return;
    if (runnerOnThird) return;

    addActivity(`${runnerOnSecond.label} advanced from 2nd to 3rd`);

    setRunnerOnThird(runnerOnSecond);
    setRunnerOnSecond(null);
  };

  const moveRunnerFromThird = () => {
    if (!runnerOnThird) return;

    addActivity(`${runnerOnThird.label} scored from 3rd`);

    addRunToCurrentTeam(1);
    setRunnerOnThird(null);
  };

  const resetMatch = () => {
    setTeamAScore(0);
    setTeamBScore(0);

    setInning(1);
    setInningHalf("TOP");

    setBalls(0);
    setStrikes(0);
    setOuts(0);

    setAwayBatterNumber(1);
    setHomeBatterNumber(1);

    clearBases();
    setActivities([]);

    setInningScores([{ inning: 1, teamA: 0, teamB: 0 }]);
  };

  return {
    teamAScore,
    teamBScore,
    teamAName,
    teamBName,

    inning,
    inningHalf,
    inningScores,

    balls,
    strikes,
    outs,

    activities,
    currentBatter,

    runnerOnFirst,
    runnerOnSecond,
    runnerOnThird,

    teamALineup,
    teamBLineup,
    teamACurrentBatterIndex:
      (awayBatterNumber - 1) % teamALineup.length,
    teamBCurrentBatterIndex:
      (homeBatterNumber - 1) % teamBLineup.length,

    handleStrike,
    handleBall,
    handleFoul,
    handleHit,
    handleOut,

    startNewInning: endHalfInning,
    resetMatch,

    moveRunnerFromFirst,
    moveRunnerFromSecond,
    moveRunnerFromThird,
  };
}