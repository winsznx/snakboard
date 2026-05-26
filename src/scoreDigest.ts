import { keccak256, toHex } from "viem";
import type { Hex } from "viem";

/**
 * Replay-safe digest the scorer signs before submitting on chain. Bound to
 * matchId, player, and score so a single signature can't be reused for a
 * different score on the same match.
 */
export function buildScoreDigest(input: {
  matchId: bigint | number;
  player: `0x${string}`;
  score: bigint | number;
}): Hex {
  const payload = `${input.matchId.toString()}|${input.player.toLowerCase()}|${input.score.toString()}`;
  return keccak256(toHex(payload));
}
