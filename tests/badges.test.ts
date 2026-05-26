import { describe, expect, it } from "vitest";
import { badgeTier, podiumRank } from "../src/badges.js";

describe("badgeTier", () => {
  it("walks the ladder", () => {
    expect(badgeTier(5)).toBe("Bronze");
    expect(badgeTier(10)).toBe("Silver");
    expect(badgeTier(20)).toBe("Gold");
    expect(badgeTier(50)).toBe("Diamond");
    expect(badgeTier(100)).toBe("Diamond");
  });
});

describe("podiumRank", () => {
  it("only matches 1/2/3", () => {
    expect(podiumRank(1)).toBe("1st");
    expect(podiumRank(2)).toBe("2nd");
    expect(podiumRank(3)).toBe("3rd");
    expect(podiumRank(4)).toBeNull();
    expect(podiumRank(0)).toBeNull();
  });
});
