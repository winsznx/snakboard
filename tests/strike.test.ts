import { describe, expect, it } from "vitest";
import { nextRewardRun, strikeReward } from "../src/strike.js";

describe("strikeReward", () => {
  it("returns 1 for a normal day", () => {
    expect(strikeReward(1)).toBe(1);
    expect(strikeReward(6)).toBe(1);
  });
  it("returns 4 every 7", () => {
    expect(strikeReward(7)).toBe(4);
    expect(strikeReward(14)).toBe(4);
  });
  it("returns 12 every 21", () => {
    expect(strikeReward(21)).toBe(12);
    expect(strikeReward(42)).toBe(12);
  });
  it("returns 30 every 60", () => {
    expect(strikeReward(60)).toBe(30);
    expect(strikeReward(120)).toBe(30);
  });
});

describe("nextRewardRun", () => {
  it("counts to the next 7-multiple", () => {
    expect(nextRewardRun(1)).toEqual({ atRun: 7, reward: 4 });
  });
  it("jumps to 21 when between 7-multiples", () => {
    expect(nextRewardRun(15)).toEqual({ atRun: 21, reward: 12 });
  });
  it("jumps to 60 for the high tier", () => {
    expect(nextRewardRun(43)).toEqual({ atRun: 49, reward: 4 });
    expect(nextRewardRun(50)).toEqual({ atRun: 56, reward: 4 });
    expect(nextRewardRun(59)).toEqual({ atRun: 60, reward: 30 });
  });
});
