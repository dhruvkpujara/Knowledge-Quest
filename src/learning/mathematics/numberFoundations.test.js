import { describe, expect, it } from "vitest";
import {
  DIFFICULTY_TIERS,
  NUMBER_FOUNDATIONS_QUESTIONS,
  getNextDifficulty,
  selectNextQuestion,
  validateAnswer
} from "./numberFoundations.js";

describe("Number Foundations learning engine", () => {
  it("starts at Grade 6 and adapts upward after a correct streak", () => {
    expect(DIFFICULTY_TIERS[0].id).toBe("grade-6");
    expect(
      getNextDifficulty({ currentTier: "grade-6", correctStreak: 1, isCorrect: true })
    ).toBe("grade-6-plus");
    expect(
      getNextDifficulty({ currentTier: "grade-6-plus", correctStreak: 1, isCorrect: true })
    ).toBe("grade-7");
  });

  it("steps down after an incorrect answer and never goes below Grade 6", () => {
    expect(getNextDifficulty({ currentTier: "grade-7", isCorrect: false })).toBe("grade-6-plus");
    expect(getNextDifficulty({ currentTier: "grade-6", isCorrect: false })).toBe("grade-6");
  });

  it("selects an unanswered question and avoids repeats", () => {
    const first = selectNextQuestion({ tier: "grade-6" });
    const second = selectNextQuestion({ tier: "grade-6", answeredIds: [first.id] });
    expect(second.id).not.toBe(first.id);
  });

  it("contains stable question IDs and valid answer choices", () => {
    const ids = NUMBER_FOUNDATIONS_QUESTIONS.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const question of NUMBER_FOUNDATIONS_QUESTIONS) {
      expect(question.options).toContain(question.answer);
      expect(question.hint.length).toBeGreaterThan(0);
      expect(question.explanation.length).toBeGreaterThan(0);
    }
  });

  it("validates answers exactly", () => {
    const question = NUMBER_FOUNDATIONS_QUESTIONS[0];
    expect(validateAnswer(question, question.answer)).toBe(true);
    expect(validateAnswer(question, "0")).toBe(false);
  });
});
