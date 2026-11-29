export const REWARD_LEDGER_VERSION = 1;
export const NUMBER_FOUNDATIONS_REWARD = 10;

export function createEmptyLedger() {
  return { version: REWARD_LEDGER_VERSION, transactions: [] };
}

export function normalizeLedger(value) {
  if (!value || value.version !== REWARD_LEDGER_VERSION || !Array.isArray(value.transactions)) {
    return createEmptyLedger();
  }

  const seen = new Set();
  const transactions = value.transactions.filter((entry) => {
    if (
      !entry ||
      typeof entry.id !== "string" ||
      typeof entry.sourceId !== "string" ||
      !Number.isInteger(entry.amount) ||
      entry.amount <= 0 ||
      seen.has(entry.id)
    ) {
      return false;
    }

    seen.add(entry.id);
    return true;
  });

  return { version: REWARD_LEDGER_VERSION, transactions };
}

export function getCoinBalance(ledger) {
  return normalizeLedger(ledger).transactions.reduce((total, entry) => total + entry.amount, 0);
}

export function grantChallengeReward(
  ledger,
  { challengeId, amount = NUMBER_FOUNDATIONS_REWARD }
) {
  if (typeof challengeId !== "string" || !challengeId.trim()) {
    throw new TypeError("A stable challenge ID is required for a reward.");
  }
  if (!Number.isInteger(amount) || amount <= 0) {
    throw new RangeError("Reward amount must be a positive integer.");
  }

  const current = normalizeLedger(ledger);
  const transactionId = `challenge-completion:${challengeId}`;
  if (current.transactions.some((entry) => entry.id === transactionId)) {
    return { ledger: current, granted: false, balance: getCoinBalance(current) };
  }

  const next = {
    ...current,
    transactions: [
      ...current.transactions,
      {
        id: transactionId,
        sourceId: challengeId,
        amount,
        type: "challenge-completion"
      }
    ]
  };

  return { ledger: next, granted: true, balance: getCoinBalance(next) };
}
