export type Position =
  | "QB"
  | "RB"
  | "WR"
  | "TE"
  | "OT"
  | "IOL"
  | "EDGE"
  | "DL"
  | "LB"
  | "CB"
  | "S";

export interface Prospect {
  id: string;
  name: string;
  position: Position;
  school: string;
}

export interface DraftSlot {
  pickNumber: number;
  teamName: string;
  teamAbbr: string;
  originalTeam?: string;
}

export interface Pick {
  pickNumber: number;
  prospectId: string;
}

export interface Prediction {
  id: string;
  playerName: string;
  picks: Pick[];
  createdAt: string;
  updatedAt: string;
}

export interface ActualPick {
  pickNumber: number;
  prospectId: string;
  announcedAt: string;
}

export interface ScoredPick {
  pickNumber: number;
  prospectId: string;
  actualPickNumber: number | null;
  points: number;
  result: "exact" | "within1" | "within2_3" | "far" | "undrafted" | "pending";
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  maxPossible: number;
  picksScored: number;
  totalPicks: number;
  submittedAt: string;
  scoredPicks?: ScoredPick[];
}

export const POSITION_COLORS: Record<Position, string> = {
  QB: "bg-red-600",
  RB: "bg-teal-600",
  WR: "bg-orange-500",
  TE: "bg-yellow-600",
  OT: "bg-blue-600",
  IOL: "bg-blue-500",
  EDGE: "bg-purple-600",
  DL: "bg-rose-800",
  LB: "bg-emerald-600",
  CB: "bg-slate-500",
  S: "bg-amber-500",
};

export const POSITION_COLORS_TEXT: Record<Position, string> = {
  QB: "text-red-400",
  RB: "text-teal-400",
  WR: "text-orange-400",
  TE: "text-yellow-400",
  OT: "text-blue-400",
  IOL: "text-blue-300",
  EDGE: "text-purple-400",
  DL: "text-rose-400",
  LB: "text-emerald-400",
  CB: "text-slate-300",
  S: "text-amber-400",
};

export const DRAFT_START_TIME = new Date("2026-04-23T20:00:00-04:00");
