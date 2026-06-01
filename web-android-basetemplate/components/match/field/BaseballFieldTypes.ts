import { BaseRunner } from "@/hooks/useMatchScreen";

export type BaseballPosition =
  | "CF"
  | "LF"
  | "RF"
  | "SS"
  | "2B"
  | "3B"
  | "1B"
  | "P"
  | "C";

export type FieldRunner = BaseRunner | null;