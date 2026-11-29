import { useMemo, useState } from "react";
import {
  DIFFICULTY_TIERS,
  NUMBER_FOUNDATIONS_ID,
  NUMBER_FOUNDATIONS_QUESTIONS,
  getNextDifficulty,
  selectNextQuestion,
  validateAnswer
} from "../learning/mathematics/numberFoundations.js";
import {
  createEmptyProgress,
  normalizeProgress,
  recordChallengeCompletion
} from "../progression/challengeProgress.js";
import {
  createEmptyLedger,
  normalizeLedger,
  grantChallengeReward,
  getCoinBalance
} from "../economy/rewardLedger.js";
import "./mathematics-challenge.css";

const SAVE_KEY = "knowledge-quest.math.number-foundations.v1";
const SESSION_QUESTION_COUNT = 5;

function readSave() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(SAVE_KEY) ?? "null");
    if (!parsed || parsed.version !== 1) {
      return { progress: createEmptyProgress(), ledger: createEmptyLedger() };
    }
    return {
      progress: normalizeProgress(parsed.progress),
      ledger: normalizeLedger(parsed.ledger)
    };
  } catch {
    return { progress: createEmptyProgress(), ledger: createEmptyLedger() };
  }
}

function formatInteger(value) {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

export default function MathematicsChallenge({ onClose }) {
  const [saved, setSaved] = useState(readSave);
  const [difficulty, setDifficulty] = useState("grade-6");
  const [correctStreak, setCorrectStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredIds, setAnsweredIds] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [complete, setComplete] = useState(
    saved.progress.completedChallengeIds.includes(NUMBER_FOUNDATIONS_ID)
  );

  const question = useMemo(
    () =>
      selectNextQuestion({
        tier: difficulty,
        answeredIds,
        questions: NUMBER_FOUNDATIONS_QUESTIONS
      }),
    [difficulty, answeredIds]
  );

  const balance = getCoinBalance(saved.ledger);
  const tierLabel = DIFFICULTY_TIERS.find((tier) => tier.id === difficulty)?.label ?? "Grade 6";

  const persist = (next) => {
    setSaved(next);
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify({ version: 1, ...next }));
    } catch {
      setFeedback({
        kind: "warning",
        message: "Progress is active for this session, but this browser could not save it."
      });
    }
  };

  const finishChallenge = () => {
    const completion = recordChallengeCompletion(saved.progress, NUMBER_FOUNDATIONS_ID);
    const reward = grantChallengeReward(saved.ledger, {
      challengeId: NUMBER_FOUNDATIONS_ID
    });
    persist({ progress: completion.progress, ledger: reward.ledger });
    setComplete(true);
    setFeedback({
      kind: "success",
      message:
        completion.added && reward.granted
          ? "Challenge complete! You earned 10 Knowledge Coins."
          : "Challenge already completed. Your reward was safely preserved."
    });
  };

  const submitAnswer = () => {
    if (!question || !selectedAnswer || feedback) return;
    const correct = validateAnswer(question, selectedAnswer);
    if (!correct) {
      setCorrectStreak(0);
      setDifficulty((current) =>
        getNextDifficulty({
          currentTier: current,
          correctStreak: 0,
          isCorrect: false
        })
      );
      setFeedback({
        kind: "incorrect",
        message: `Not quite. ${question.hint} ${question.explanation}`
      });
      return;
    }

    const nextCount = correctCount + 1;
    setCorrectCount(nextCount);
    setCorrectStreak((streak) => streak + 1);
    setAnsweredIds((ids) => [...ids, question.id]);
    setDifficulty((current) =>
      getNextDifficulty({
        currentTier: current,
        correctStreak,
        isCorrect: true
      })
    );
    setFeedback({ kind: "success", message: `Correct! ${question.explanation}` });
    if (nextCount >= SESSION_QUESTION_COUNT) finishChallenge();
  };

  const continueAfterFeedback = () => {
    if (feedback?.kind === "incorrect") {
      setSelectedAnswer("");
      setFeedback(null);
      return;
    }
    setSelectedAnswer("");
    setFeedback(null);
  };

  const resetPractice = () => {
    setDifficulty("grade-6");
    setCorrectStreak(0);
    setCorrectCount(0);
    setAnsweredIds([]);
    setSelectedAnswer("");
    setFeedback(null);
  };

  return (
    <div className="math-challenge-backdrop">
      <section
        className="math-challenge"
        role="dialog"
        aria-modal="true"
        aria-labelledby="math-challenge-title"
      >
        <header className="math-challenge-header">
          <div>
            <p className="math-eyebrow">THE NUMBER KINGDOM · CHALLENGE 1</p>
            <h2 id="math-challenge-title">Number Foundations</h2>
            <p className="math-subtitle">Integers, number lines and operations</p>
          </div>
          <button
            className="math-close"
            type="button"
            onClick={onClose}
            aria-label="Close challenge"
          >
            ×
          </button>
        </header>

        <div className="math-stats" aria-label="Challenge progress">
          <span>
            <strong>{complete ? 5 : correctCount}</strong> / 5 correct
          </span>
          <span>
            <strong>{tierLabel}</strong> adaptive track
          </span>
          <span>
            <strong>{balance}</strong> KC
          </span>
        </div>

        {complete ? (
          <div className="math-complete" data-testid="math-challenge-complete">
            <div className="math-trophy" aria-hidden="true">
              ✦
            </div>
            <h3>Number Foundations cleared!</h3>
            <p>
              You completed the first Mathematics challenge. Four more successful challenges are
              still needed before the Level 1 exit portal can open.
            </p>
            <p className="math-reward">Knowledge Coins balance: {balance} KC</p>
            <button type="button" className="math-primary" onClick={onClose}>
              Return to the Mathematics portal
            </button>
          </div>
        ) : (
          <>
            <div
              className="math-progress-track"
              aria-label={`${correctCount} of 5 correct answers`}
            >
              <span
                style={{
                  width: `${(correctCount / SESSION_QUESTION_COUNT) * 100}%`
                }}
              />
            </div>
            <div className="math-question-card">
              <div className="math-question-meta">
                <span>
                  QUESTION {correctCount + 1} OF {SESSION_QUESTION_COUNT}
                </span>
                <span>{question?.topic}</span>
              </div>
              <h3>{question?.prompt}</h3>

              {question?.interaction === "number-line" ? (
                <div className="math-number-line-wrap">
                  <p>Choose the point on the number line.</p>
                  <div
                    className="math-number-line"
                    role="group"
                    aria-label="Number line from minus six to six"
                  >
                    {Array.from({ length: 13 }, (_, index) => index - 6).map((value) => {
                      const label = formatInteger(value);
                      return (
                        <button
                          type="button"
                          key={value}
                          className={selectedAnswer === label ? "is-selected" : ""}
                          onClick={() => setSelectedAnswer(label)}
                          aria-pressed={selectedAnswer === label}
                          disabled={Boolean(feedback)}
                        >
                          <span className="math-tick" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="math-answer-grid">
                  {question?.options.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={selectedAnswer === option ? "is-selected" : ""}
                      onClick={() => setSelectedAnswer(option)}
                      aria-pressed={selectedAnswer === option}
                      disabled={Boolean(feedback)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div
                  className={`math-feedback math-feedback-${feedback.kind}`}
                  role="status"
                  data-testid="math-feedback"
                >
                  {feedback.message}
                </div>
              )}

              {!feedback ? (
                <button
                  className="math-primary"
                  type="button"
                  onClick={submitAnswer}
                  disabled={!selectedAnswer}
                >
                  Check answer
                </button>
              ) : (
                <button className="math-primary" type="button" onClick={continueAfterFeedback}>
                  {feedback.kind === "incorrect" ? "Try this question again" : "Continue"}
                </button>
              )}
            </div>
          </>
        )}

        <footer className="math-challenge-footer">
          <span>Five correct responses clear this challenge.</span>
          {!complete && (
            <button type="button" onClick={resetPractice}>
              Restart practice
            </button>
          )}
        </footer>
      </section>
    </div>
  );
}
