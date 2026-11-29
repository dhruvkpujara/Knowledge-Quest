import { describe, expect, it } from "vitest";
import { GAME_CONFIG } from "./gameConfig.js";

describe("Knowledge Quest product configuration", () => {
  it("defines four independent learning worlds", () => {
    expect(GAME_CONFIG.worlds).toHaveLength(4);
    expect(new Set(GAME_CONFIG.worlds.map((world) => world.id)).size).toBe(4);
  });

  it("defines ten levels and five successful challenges per level", () => {
    expect(GAME_CONFIG.levelCountPerWorld).toBe(10);
    expect(GAME_CONFIG.challengeCountPerLevel).toBe(5);
  });

  it("supports grades 3 through 10 and three non-grade difficulty options", () => {
    expect(GAME_CONFIG.supportedGrades).toEqual([3, 4, 5, 6, 7, 8, 9, 10]);
    expect(GAME_CONFIG.difficultyOptions).toEqual(["beginner", "intermediate", "advanced"]);
  });
});
