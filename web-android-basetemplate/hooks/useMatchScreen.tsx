import { useState } from "react";

export default function useMatch() {

  // =========================
  // COUNT
  // =========================

  const [balls, setBalls] = useState(0);
  const [strikes, setStrikes] = useState(0);
  const [outs, setOuts] = useState(0);

  // =========================
  // SCORE
  // =========================

  const [teamAScore, setTeamAScore] = useState(5);
  const [teamBScore, setTeamBScore] = useState(2);

  // =========================
  // INNING
  // =========================

  const [inning, setInning] = useState(3);

  const [inningHalf, setInningHalf] =
    useState<"TOP" | "BOTTOM">("TOP");

  // =========================
  // BATTER
  // =========================

  const [currentBatter, setCurrentBatter] = useState(0);

  // =========================
  // NEXT BATTER
  // =========================

  const nextBatter = () => {

    if (currentBatter >= 8) {
      setCurrentBatter(0);
    } else {
      setCurrentBatter(currentBatter + 1);
    }
  };

  // =========================
  // STRIKE
  // =========================

  const handleStrike = () => {

    if (strikes < 2) {

      setStrikes(strikes + 1);

    } else {

      const updatedOuts = outs + 1;

      setStrikes(0);
      setBalls(0);

      nextBatter();

      if (updatedOuts >= 3) {

        setOuts(0);

        if (inningHalf === "TOP") {

          setInningHalf("BOTTOM");

        } else {

          setInningHalf("TOP");
          setInning((prev) => prev + 1);
        }

      } else {

        setOuts(updatedOuts);
      }
    }
  };

  // =========================
  // BALL
  // =========================

  const handleBall = () => {

    if (balls < 3) {

      setBalls(balls + 1);

    } else {

      setBalls(0);
      setStrikes(0);

      nextBatter();
    }
  };

  // =========================
  // FOUL
  // =========================

  const handleFoul = () => {

    if (strikes < 2) {
      setStrikes(strikes + 1);
    }
  };

  // =========================
  // HIT
  // =========================

  const handleHit = () => {

    setBalls(0);
    setStrikes(0);

    nextBatter();

    if (inningHalf === "TOP") {

      setTeamAScore((prev) => prev + 1);

    } else {

      setTeamBScore((prev) => prev + 1);
    }
  };

  // =========================
  // OUT
  // =========================

  const handleOut = () => {

    const updatedOuts = outs + 1;

    setBalls(0);
    setStrikes(0);

    nextBatter();

    if (updatedOuts >= 3) {

      setOuts(0);

      if (inningHalf === "TOP") {

        setInningHalf("BOTTOM");

      } else {

        setInningHalf("TOP");
        setInning((prev) => prev + 1);
      }

    } else {

      setOuts(updatedOuts);
    }
  };

  return {

    balls,
    strikes,
    outs,

    teamAScore,
    teamBScore,

    inning,
    inningHalf,

    currentBatter,

    handleStrike,
    handleBall,
    handleFoul,
    handleHit,
    handleOut,
  };
}