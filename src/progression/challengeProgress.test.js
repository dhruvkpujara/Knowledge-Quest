import { describe, expect, it } from "vitest";
import {
  createEmptyProgress,
  isLevelReady,
  recordChallengeCompletion
} from "./challengeProgress.js";

describe("challenge progression", () => {
  it("records a challenge only once", () => {
    const first = recordChallengeCompletion(createEmptyProgress(), "math-l1-c1");
    const second = recordChallengeCompletion(first.progress, "math-l1-c1");
    expect(first.added).toBe(true);
    expect(second.added).toBe(false);
    expect(second.progress.completedChallengeIds).toEqual(["math-l1-c1"]);
  });

  it("keeps the level exit locked until five distinct challenges are complete", () => {
    const ids = ["c1", "c2", "c3", "c4", "c5"];
    let progress = createEmptyProgress();
    for (const id of ids.slice(0, 4)) progress = recordChallengeCompletion(progress, id).progress;
    expect(isLevelReady(progress, ids)).toBe(false);
    progress = recordChallengeCompletion(progress, ids[4]).progress;
    expect(isLevelReady(progress, ids)).toBe(true);
  });

  it("rejects a malformed challenge ID", () => {
    expect(() => recordChallengeCompletion(createEmptyProgress(), "")).toThrow();
  });
});
