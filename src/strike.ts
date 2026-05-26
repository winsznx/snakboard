/**
 * Strike streak math. Matches the EVM Snak contract's dailyStrike rules so
 * UI previews + the contract agree on the reward tier.
 *   default: 1 free entry
 *   every 7:  4
 *   every 21: 12
 *   every 60: 30
 */
export function strikeReward(run: number): number {
  if (run % 60 === 0) return 30;
  if (run % 21 === 0) return 12;
  if (run % 7 === 0) return 4;
  return 1;
}

export function nextRewardRun(run: number): { atRun: number; reward: number } {
  for (let next = run + 1; next <= run + 60; next++) {
    if (next % 60 === 0) return { atRun: next, reward: 30 };
    if (next % 21 === 0) return { atRun: next, reward: 12 };
    if (next % 7 === 0) return { atRun: next, reward: 4 };
  }
  return { atRun: run + 1, reward: 1 };
}
