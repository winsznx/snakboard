import { STACKS_CONTRACTS } from "../addresses.js";
import type { StacksNetwork } from "./network.js";

export type ContractCallShape = {
  contract: `${string}.${string}`;
  functionName: string;
  functionArgs: unknown[];
  network: StacksNetwork;
};

export function createMatchCall(
  args: { stake: bigint; maxPlayers: number; deadline: bigint },
  network: StacksNetwork = "mainnet",
): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.snak,
    functionName: "create-match",
    functionArgs: [args.stake, args.maxPlayers, args.deadline],
    network,
  };
}

export function joinMatchCall(
  matchId: bigint,
  network: StacksNetwork = "mainnet",
): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.snak,
    functionName: "join-match",
    functionArgs: [matchId],
    network,
  };
}

export function dailyStrikeCall(network: StacksNetwork = "mainnet"): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.snakStrike,
    functionName: "daily-strike",
    functionArgs: [],
    network,
  };
}

export function claimRankBadgeCall(
  args: { season: bigint; rank: bigint },
  network: StacksNetwork = "mainnet",
): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.snakBadges,
    functionName: "claim-rank-badge",
    functionArgs: [args.season, args.rank],
    network,
  };
}

export function claimStxCall(network: StacksNetwork = "mainnet"): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.stxFaucet,
    functionName: "claim",
    functionArgs: [],
    network,
  };
}
