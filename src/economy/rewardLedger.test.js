import { describe, expect, it } from "vitest";
import {
  createEmptyLedger,
  getCoinBalance,
  grantChallengeReward,
  normalizeLedger
} from "./rewardLedger.js";

describe("Knowledge Coin reward ledger", () => {
  it("grants a challenge reward once only", () => {
    const first = grantChallengeReward(createEmptyLedger(), { challengeId: "math-l1-c1" });
    const retry = grantChallengeReward(first.ledger, { challengeId: "math-l1-c1" });
    expect(first.granted).toBe(true);
    expect(first.balance).toBe(10);
    expect(retry.granted).toBe(false);
    expect(retry.balance).toBe(10);
    expect(retry.ledger.transactions).toHaveLength(1);
  });

  it("derives balance from valid ledger entries", () => {
    const ledger = normalizeLedger({
      version: 1,
      transactions: [
        { id: "a", sourceId: "c1", amount: 10 },
        { id: "b", sourceId: "c2", amount: 5 },
        { id: "bad", sourceId: "c3", amount: -2 }
      ]
    });
    expect(getCoinBalance(ledger)).toBe(15);
  });

  it("resets unsupported ledger schemas safely", () => {
    expect(normalizeLedger({ version: 99, transactions: [] }).transactions).toEqual([]);
  });
});
