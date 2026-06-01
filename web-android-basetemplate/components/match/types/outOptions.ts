export type FielderPosition =
  | "P"
  | "C"
  | "1B"
  | "2B"
  | "3B"
  | "SS"
  | "LF"
  | "CF"
  | "RF";

export type OutType =
  | "FLY_OUT"
  | "GROUND_ASSIST"
  | "CAUGHT_STEALING"
  | "TAG_OUT";

export type RunnerBase = "FIRST" | "SECOND" | "THIRD";

export type OutDetail = {
  type: OutType;
  title: string;
  description: string;
  runnerBase?: RunnerBase;
};