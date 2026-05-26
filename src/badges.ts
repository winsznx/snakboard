/**
 * Rank-tier mapping used by `snak-badges.claim-rank-badge`. The contract
 * only stores the rank number; UIs use this to pick a label + visual.
 */
export const BADGE_TIERS = ["Bronze", "Silver", "Gold", "Diamond"] as const;
export type BadgeTier = (typeof BADGE_TIERS)[number];

export function badgeTier(rank: number): BadgeTier {
  if (rank >= 50) return "Diamond";
  if (rank >= 20) return "Gold";
  if (rank >= 10) return "Silver";
  return "Bronze";
}

export function podiumRank(rank: number): "1st" | "2nd" | "3rd" | null {
  if (rank === 1) return "1st";
  if (rank === 2) return "2nd";
  if (rank === 3) return "3rd";
  return null;
}
