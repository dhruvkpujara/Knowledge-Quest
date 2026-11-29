export const NUMBER_FOUNDATIONS_ID = "math-l1-number-foundations";

export const DIFFICULTY_TIERS = Object.freeze([
  Object.freeze({ id: "grade-6", label: "Grade 6", grade: 6 }),
  Object.freeze({ id: "grade-6-plus", label: "Grade 6 · Stretch", grade: 6 }),
  Object.freeze({ id: "grade-7", label: "Grade 7", grade: 7 })
]);

export const NUMBER_FOUNDATIONS_QUESTIONS = Object.freeze([
  Object.freeze({
    id: "nf-g6-order-01",
    tier: "grade-6",
    topic: "Ordering integers",
    prompt: "Which integer is the smallest?",
    options: ["−3", "0", "−8", "5"],
    answer: "−8",
    hint: "On a number line, values farther left are smaller.",
    explanation: "−8 is left of −3 and 0, so it is the smallest value."
  }),
  Object.freeze({
    id: "nf-g6-line-01",
    tier: "grade-6",
    topic: "Number line",
    interaction: "number-line",
    prompt: "Which number is 4 steps to the left of 1?",
    options: ["5", "−3", "−4", "3"],
    answer: "−3",
    hint: "Moving left means subtracting.",
    explanation: "Start at 1 and move left four steps: 1 − 4 = −3."
  }),
  Object.freeze({
    id: "nf-g6-add-01",
    tier: "grade-6",
    topic: "Integer addition",
    prompt: "What is (−6) + 9?",
    options: ["−15", "−3", "3", "15"],
    answer: "3",
    hint: "Begin at −6 and move 9 places to the right.",
    explanation: "Nine steps right from −6 lands on 3."
  }),
  Object.freeze({
    id: "nf-g6-sub-01",
    tier: "grade-6",
    topic: "Integer subtraction",
    prompt: "Calculate 7 − 12.",
    options: ["5", "−5", "19", "−19"],
    answer: "−5",
    hint: "Subtracting 12 means moving 12 places left from 7.",
    explanation: "7 − 12 = −5."
  }),
  Object.freeze({
    id: "nf-g6-compare-01",
    tier: "grade-6",
    topic: "Comparing integers",
    prompt: "Choose the correct statement.",
    options: ["−2 > 1", "−7 > −4", "0 > −5", "−1 < −6"],
    answer: "0 > −5",
    hint: "Zero is to the right of every negative integer.",
    explanation: "On the number line, 0 lies to the right of −5, so 0 is greater."
  }),
  Object.freeze({
    id: "nf-g6plus-temp-01",
    tier: "grade-6-plus",
    topic: "Integer context",
    prompt: "The temperature is −4°C and rises by 9°C. What is it now?",
    options: ["−13°C", "−5°C", "5°C", "13°C"],
    answer: "5°C",
    hint: "A rise is an addition: −4 + 9.",
    explanation: "−4 + 9 = 5, so the new temperature is 5°C."
  }),
  Object.freeze({
    id: "nf-g6plus-missing-01",
    tier: "grade-6-plus",
    topic: "Missing integer",
    prompt: "Which number makes □ + (−7) = 2 true?",
    options: ["−9", "−5", "5", "9"],
    answer: "9",
    hint: "Undo adding −7 by adding 7 to both sides.",
    explanation: "The missing number is 2 + 7 = 9."
  }),
  Object.freeze({
    id: "nf-g7-multiply-01",
    tier: "grade-7",
    topic: "Integer multiplication",
    prompt: "What is (−6) × (−4)?",
    options: ["−24", "−10", "10", "24"],
    answer: "24",
    hint: "The product of two negative integers is positive.",
    explanation: "6 × 4 = 24, and a negative times a negative is positive."
  }),
  Object.freeze({
    id: "nf-g7-divide-01",
    tier: "grade-7",
    topic: "Integer division",
    prompt: "Evaluate 56 ÷ (−8).",
    options: ["−7", "7", "−8", "8"],
    answer: "−7",
    hint: "A positive divided by a negative gives a negative result.",
    explanation: "56 ÷ 8 = 7, so 56 ÷ (−8) = −7."
  }),
  Object.freeze({
    id: "nf-g7-order-01",
    tier: "grade-7",
    topic: "Order of operations",
    prompt: "Evaluate 5 + (−3) × 4.",
    options: ["8", "−7", "−32", "−8"],
    answer: "−7",
    hint: "Multiply before adding.",
    explanation: "(−3) × 4 = −12, then 5 + (−12) = −7."
  })
]);

const tierIndex = (tier) => DIFFICULTY_TIERS.findIndex((item) => item.id === tier);

export function getNextDifficulty({ currentTier = "grade-6", correctStreak = 0, isCorrect }) {
  const current = Math.max(0, tierIndex(currentTier));
  if (!isCorrect) return DIFFICULTY_TIERS[Math.max(0, current - 1)].id;
  if (correctStreak >= 1) {
    return DIFFICULTY_TIERS[Math.min(DIFFICULTY_TIERS.length - 1, current + 1)].id;
  }
  return DIFFICULTY_TIERS[current].id;
}

export function selectNextQuestion({
  questions = NUMBER_FOUNDATIONS_QUESTIONS,
  tier = "grade-6",
  answeredIds = []
}) {
  const answered = new Set(answeredIds);
  const matching = questions.find(
    (question) => question.tier === tier && !answered.has(question.id)
  );
  if (matching) return matching;
  return questions.find((question) => !answered.has(question.id)) ?? null;
}

export function validateAnswer(question, answer) {
  return Boolean(question && typeof answer === "string" && answer === question.answer);
}
