import type { Address } from "viem";

export const MATCH_STATUS = ["Open", "Active", "Settled", "Cancelled"] as const;
export type MatchStatus = (typeof MATCH_STATUS)[number];
export type MatchStatusCode = 0 | 1 | 2 | 3;

export type ArenaData = {
  creator: Address;
  stake: bigint;
  maxPlayers: number;
  currentPlayers: number;
  deadline: bigint;
  prizePool: bigint;
  status: MatchStatusCode;
};

export type CreateMatchInput = {
  stakeWei: bigint;
  maxPlayers: number;
  deadlineSec: bigint | number;
};
