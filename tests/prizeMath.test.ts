import { describe, expect, it } from "vitest";
import { previewSplit, treasuryCutWei, winnerTakeWei, bpsToPct } from "../src/prizeMath.js";

describe("treasuryCutWei", () => {
  it("returns 5% of the pool at 500 bps", () => {
    expect(treasuryCutWei(10_000n, 500)).toBe(500n);
  });
  it("returns zero for empty pool", () => {
    expect(treasuryCutWei(0n, 500)).toBe(0n);
  });
});

describe("winnerTakeWei", () => {
  it("returns pool minus cut", () => {
    expect(winnerTakeWei(10_000n, 500)).toBe(9_500n);
  });
});

describe("previewSplit", () => {
  it("returns winner/treasury/pct triple", () => {
    expect(previewSplit(10_000n, 500)).toEqual({
      winnerWei: 9_500n,
      treasuryWei: 500n,
      treasuryPct: 5,
    });
  });
});

describe("bpsToPct", () => {
  it("converts to a 2-decimal percent", () => {
    expect(bpsToPct(250)).toBe(2.5);
    expect(bpsToPct(10_000)).toBe(100);
  });
});
