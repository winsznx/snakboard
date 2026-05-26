import type { Address, Hash, PublicClient, WalletClient } from "viem";
import { snakAbi } from "./abi.js";
import { CELO_ADDRESSES } from "../addresses.js";
import type { ArenaData, CreateMatchInput, MatchStatusCode } from "../types.js";

export async function readMatch(
  client: PublicClient,
  matchId: bigint,
  snakAddress: Address = CELO_ADDRESSES.snak as Address,
): Promise<ArenaData> {
  const raw = (await client.readContract({
    address: snakAddress,
    abi: snakAbi,
    functionName: "getMatch",
    args: [matchId],
  })) as {
    creator: Address;
    stake: bigint;
    maxPlayers: number;
    currentPlayers: number;
    deadline: bigint;
    prizePool: bigint;
    status: number;
  };
  return {
    creator: raw.creator,
    stake: raw.stake,
    maxPlayers: raw.maxPlayers,
    currentPlayers: raw.currentPlayers,
    deadline: raw.deadline,
    prizePool: raw.prizePool,
    status: raw.status as MatchStatusCode,
  };
}

export async function writeCreateMatch(
  wallet: WalletClient,
  input: CreateMatchInput,
  snakAddress: Address = CELO_ADDRESSES.snak as Address,
): Promise<Hash> {
  const account = wallet.account;
  if (!account) throw new Error("wallet client has no account");
  return wallet.writeContract({
    chain: wallet.chain,
    account,
    address: snakAddress,
    abi: snakAbi,
    functionName: "createMatch",
    args: [input.stakeWei, input.maxPlayers, BigInt(input.deadlineSec)],
  });
}

export async function writeJoinMatch(
  wallet: WalletClient,
  matchId: bigint,
  snakAddress: Address = CELO_ADDRESSES.snak as Address,
): Promise<Hash> {
  const account = wallet.account;
  if (!account) throw new Error("wallet client has no account");
  return wallet.writeContract({
    chain: wallet.chain,
    account,
    address: snakAddress,
    abi: snakAbi,
    functionName: "joinMatch",
    args: [matchId],
  });
}

export async function writeDailyStrike(
  wallet: WalletClient,
  snakAddress: Address = CELO_ADDRESSES.snak as Address,
): Promise<Hash> {
  const account = wallet.account;
  if (!account) throw new Error("wallet client has no account");
  return wallet.writeContract({
    chain: wallet.chain,
    account,
    address: snakAddress,
    abi: snakAbi,
    functionName: "dailyStrike",
    args: [],
  });
}

export { snakAbi } from "./abi.js";
