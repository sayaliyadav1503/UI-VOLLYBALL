export type InningHalf = "TOP" | "BOTTOM";

export type MatchTeam = "AWAY" | "HOME";

export type MatchActivity = {
  id: string;
  inning: number;
  inningHalf: InningHalf;
  team: MatchTeam;
  batterNumber: number;
  batterName: string;
  action: string;
  time: string;
};