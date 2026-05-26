const BPS = 10_000n;

export function treasuryCutWei(poolWei: bigint, bps: number): bigint {
  return (poolWei * BigInt(bps)) / BPS;
}

export function winnerTakeWei(poolWei: bigint, bps: number): bigint {
  return poolWei - treasuryCutWei(poolWei, bps);
}

export function bpsToPct(bps: number): number {
  return bps / 100;
}

export function previewSplit(poolWei: bigint, bps: number) {
  return {
    winnerWei: winnerTakeWei(poolWei, bps),
    treasuryWei: treasuryCutWei(poolWei, bps),
    treasuryPct: bpsToPct(bps),
  };
}
