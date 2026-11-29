# Math Level 1 — Challenge 1: Number Foundations

- Issue: [#12](https://github.com/dhruvkpujara/Knowledge-Quest/issues/12)
- Branch: `feature/12-number-foundations`
- Base: `staging`
- Scope: first Mathematics Level 1 challenge only; hub validation remains independent.

## Objective
Deliver a playable Grade 6–7 integer and number-line learning slice. Challenge 1 is one of five successful challenges required by Mathematics Level 1; it must not unlock the level exit by itself.

## Module boundaries
- `src/learning/mathematics/numberFoundations.js`: declarative question bank and pure question/difficulty logic.
- `src/progression/challengeProgress.js`: challenge completion records and level readiness (five distinct challenge IDs).
- `src/economy/rewardLedger.js`: append-only, idempotent Knowledge Coin ledger.
- `src/ui/MathematicsChallenge.jsx`: React interaction only; calls domain modules and displays feedback.
- `src/ui/mathematics-challenge.css`: responsive challenge presentation.
- `src/App.jsx`: opens the challenge from the Mathematics portal; does not own rewards.

## Learning flow
- Begin at Grade 6 difficulty.
- Questions cover ordering integers, locating values on a number line, and integer addition/subtraction.
- Consecutive correct answers move the selector up one tier; an incorrect answer moves it down one tier and shows a hint/explanation.
- Difficulty stays within Grade 6 and Grade 7.
- A session requires five correct question responses to complete this first challenge. Incorrect responses never increment the success count.
- Completion is recorded once with a stable challenge ID and grants one configured first-time reward transaction.

## Progression and reward invariants
- Challenge 1 completion cannot activate the Level 1 exit.
- Level readiness requires five distinct successful challenge IDs.
- Reward transaction IDs are deterministic and idempotent.
- Balance is derived from ledger entries; invalid saved data is ignored.
- Local save schema is versioned. This is a single-player local prototype, not server-authoritative multiplayer state.

## Failure cases
- Repeated submission is disabled while feedback is displayed.
- Refresh after completion restores completed state and does not grant coins again.
- Malformed local storage falls back to a clean save.
- A duplicate challenge completion cannot create a second reward.
- No path from this challenge marks Challenges 2–5 complete.

## Verification
Run `npm run lint`, `npm run format:check`, `npm test`, `npm run build`, and `npm run test:e2e`. Report automated Chromium, manual Safari, and live staging checks separately.
